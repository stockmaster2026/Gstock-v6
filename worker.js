// gstock-proxy — Jasmine 專屬 CORS 代理
// 用法: https://gstock-proxy.cykjas.workers.dev/?url=<encodeURIComponent 過的目標網址>
// 設計重點: 錯誤絕不吞掉, 每種失敗都回不同的 error 代碼, 方便診斷
// 12/23（三）新增「Yahoo 日線空白補洞」: 日線某一天整列是空的(收盤價 null)時,
//   用同一檔的 30 分鐘 K（只算正常盤）組出那天的開高低收量補上, 並在回應裡標記。
//   任何一步失敗就原樣回傳, 不會讓代理比以前更壞。
const FILL_VERSION = "fill-v1 (12/23)";

const ALLOWED_HOSTS = [
  "query1.finance.yahoo.com",
  "query2.finance.yahoo.com",
  // 10/18 新增: 溫度計測試用 (Cboe 選擇權延遲報價、FINRA 賣空資料)
  "cdn.cboe.com",
  "cdn.finra.org",
  "api.finra.org",
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Access-Control-Expose-Headers": "X-Gstock-Fill, X-Upstream-Status, X-Upstream-Host",
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}


const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

// 只處理: Yahoo 的 /v8/finance/chart/<代號> 且 interval=1d
function isDailyChart(u) {
  if (u.hostname !== "query1.finance.yahoo.com" && u.hostname !== "query2.finance.yahoo.com") return false;
  if (!u.pathname.startsWith("/v8/finance/chart/")) return false;
  return (u.searchParams.get("interval") || "") === "1d";
}

function localDate(ts, gmtoffset) {
  return new Date((ts + (gmtoffset || 0)) * 1000).toISOString().slice(0, 10);
}

// 回傳 { body, note }。note 會放進 X-Gstock-Fill: none / filled:<日期,...> / skip:<原因> / failed:<原因>
async function fillDailyHoles(bodyText, targetUrl) {
  let j;
  try { j = JSON.parse(bodyText); } catch (e) { return { body: bodyText, note: "skip:not_json" }; }
  const r = j && j.chart && j.chart.result && j.chart.result[0];
  if (!r || !r.timestamp || !r.indicators || !r.indicators.quote || !r.indicators.quote[0]) {
    return { body: bodyText, note: "skip:no_series" };
  }
  const q = r.indicators.quote[0];
  const ts = r.timestamp;
  const off = (r.meta && r.meta.gmtoffset) || 0;
  const now = Math.floor(Date.now() / 1000);

  // 找洞: 這一列有時間、但收盤價是 null（開高低也一起檢查）
  const holes = [];
  for (let i = 0; i < ts.length; i++) {
    if (q.close[i] == null) holes.push(i);
  }
  if (holes.length === 0) return { body: bodyText, note: "none" };

  // 只補最近的洞（最近 7 個日曆天內）, 更舊的不碰
  const recent = holes.filter(i => now - ts[i] <= 7 * 86400);
  if (recent.length === 0) return { body: bodyText, note: "skip:holes_too_old" };

  // 抓 30 分鐘 K（只含正常盤, 不含盤前盤後）
  const sym = decodeURIComponent(targetUrl.pathname.split("/v8/finance/chart/")[1] || "");
  if (!sym) return { body: bodyText, note: "skip:no_symbol" };
  const iu = new URL(targetUrl.origin + "/v8/finance/chart/" + encodeURIComponent(sym));
  iu.searchParams.set("interval", "30m");
  iu.searchParams.set("range", "5d");
  iu.searchParams.set("includePrePost", "false");
  const ires = await fetch(iu.toString(), {
    headers: { "User-Agent": UA, "Accept": "application/json,text/plain,*/*" },
    cf: { cacheTtl: 300, cacheEverything: true },
  });
  if (!ires.ok) return { body: bodyText, note: "failed:intraday_http_" + ires.status };
  const ij = await ires.json();
  const ir = ij && ij.chart && ij.chart.result && ij.chart.result[0];
  if (!ir || !ir.timestamp || !ir.indicators || !ir.indicators.quote || !ir.indicators.quote[0]) {
    return { body: bodyText, note: "failed:intraday_empty" };
  }
  const iq = ir.indicators.quote[0];
  const ioff = (ir.meta && ir.meta.gmtoffset) || off;
  const regEnd = ir.meta && ir.meta.currentTradingPeriod && ir.meta.currentTradingPeriod.regular
    ? ir.meta.currentTradingPeriod.regular.end : null;

  // 依日期把 30 分鐘 K 分組
  const byDay = {};
  for (let k = 0; k < ir.timestamp.length; k++) {
    if (iq.close[k] == null || iq.open[k] == null) continue;
    const d = localDate(ir.timestamp[k], ioff);
    (byDay[d] = byDay[d] || []).push(k);
  }

  const lastDailyDate = localDate(ts[ts.length - 1], off);
  const filled = [];
  for (const i of recent) {
    const d = localDate(ts[i], off);
    const ks = byDay[d];
    if (!ks || ks.length < 3) continue;              // 資料太少, 不補
    // 如果洞就是「最後一天」, 要確認那天正常盤已經收了, 否則是今天還在盤中, 不補
    if (d === lastDailyDate) {
      if (regEnd == null || now < regEnd || localDate(regEnd - 1, ioff) !== d) continue;
    }
    let hi = -Infinity, lo = Infinity, vol = 0;
    for (const k of ks) {
      if (iq.high[k] != null && iq.high[k] > hi) hi = iq.high[k];
      if (iq.low[k] != null && iq.low[k] < lo) lo = iq.low[k];
      if (iq.volume[k] != null) vol += iq.volume[k];
    }
    if (!isFinite(hi) || !isFinite(lo)) continue;
    q.open[i] = iq.open[ks[0]];
    q.close[i] = iq.close[ks[ks.length - 1]];
    q.high[i] = hi;
    q.low[i] = lo;
    q.volume[i] = vol;
    if (r.indicators.adjclose && r.indicators.adjclose[0] && r.indicators.adjclose[0].adjclose) {
      // 補洞日的調整收盤價先用收盤價（近幾天內沒有除息時等同）
      if (r.indicators.adjclose[0].adjclose[i] == null) r.indicators.adjclose[0].adjclose[i] = q.close[i];
    }
    filled.push(d);
  }
  if (filled.length === 0) return { body: bodyText, note: "skip:cannot_fill" };

  r.meta = r.meta || {};
  r.meta.gstockFilled = { dates: filled, source: "30m regular-session bars", version: FILL_VERSION, volumeIsIntradaySum: true };
  return { body: JSON.stringify(j), note: "filled:" + filled.join(",") };
}

export default {
  async fetch(request) {
    // 瀏覽器 preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== "GET") {
      return json({ error: "only_get_allowed", method: request.method }, 405);
    }

    const requestUrl = new URL(request.url);

    // 健康檢查: 直接開 /health 看代理活著沒
    if (requestUrl.pathname === "/health") {
      return json({ ok: true, worker: "gstock-proxy", fill: FILL_VERSION, allowed: ALLOWED_HOSTS }, 200);
    }

    const target = requestUrl.searchParams.get("url");
    if (!target) {
      return json({
        error: "missing_url_param",
        hint: "網址後面要加 ?url= 加上編碼過的目標網址",
      }, 400);
    }

    let targetUrl;
    try {
      targetUrl = new URL(target);
    } catch (e) {
      return json({ error: "invalid_url", got: target }, 400);
    }

    if (!ALLOWED_HOSTS.includes(targetUrl.hostname)) {
      return json({
        error: "host_not_allowed",
        host: targetUrl.hostname,
        allowed: ALLOWED_HOSTS,
      }, 403);
    }

    try {
      const upstream = await fetch(targetUrl.toString(), {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
          "Accept": "application/json,text/plain,*/*",
        },
        cf: { cacheTtl: 300, cacheEverything: true },
      });

      let body = await upstream.text();
      let fillNote = null;

      // 日線補洞: 失敗就原樣回傳, 絕不影響原本功能
      if (upstream.status === 200 && isDailyChart(targetUrl)) {
        try {
          const f = await fillDailyHoles(body, targetUrl);
          body = f.body;
          fillNote = f.note;
        } catch (e) {
          fillNote = "failed:" + String(e).slice(0, 80);
        }
      }

      // 上游非 200 也照樣把內容送回去, 但標記出來
      const outHeaders = {
        "Content-Type": upstream.headers.get("Content-Type") || "application/json",
        "X-Upstream-Status": String(upstream.status),
        "X-Upstream-Host": targetUrl.hostname,
        ...CORS_HEADERS,
      };
      if (fillNote) outHeaders["X-Gstock-Fill"] = fillNote;
      return new Response(body, { status: upstream.status, headers: outHeaders });
    } catch (err) {
      return json({
        error: "upstream_fetch_failed",
        host: targetUrl.hostname,
        detail: String(err),
      }, 502);
    }
  },
};
