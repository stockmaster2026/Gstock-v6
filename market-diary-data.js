/* 投資日記資料檔 —— 每天收盤後更新這一個檔（同檔名覆蓋），diary.html 不用動 */
window.DIARY_DATA_VERSION = "2026-12-10";
window.DIARY = {
  entries: [
    {
      date: "2026-12-10",
      market: {
        state: "拉回",
        stateNote: "邊緣：距 12/3 高點約 -4.9%、VIX 26.23、單日 -2.9%",
        headline: "全面下跌，沒有買進訊號",
        fromHigh: -4.9,
        highDate: "12/3",
        spx: { c: 7046.57, p: -2.91 },
        ndx: { c: 23334, p: -3.03 },
        dow: { c: 49153.92, p: -3.13 },
        vix: { c: 26.23, prev: 23.26, prevDate: "12/7" },
        spx5d: -4.85
      },
      lead: "今天看不到資金輪動：15 個板塊沒有一個水位過 50、多數還在下降，三個指數全部收在最低附近。只有一天資料，先記為「今天沒有輪動」，還不能叫趨勢。",
      plain: {
        thermo: { lvl: "alert", t: "大盤距高點約 -4.9%、VIX 升到 26，市場進入緊張的「拉回」，還沒到「修正」。" },
        index: { lvl: "alert", t: "道瓊、QQQ、SOX 都在長均線下方、今天又收在最低附近，沒有一個撐住；半導體最弱、離長均線最遠。" },
        water: { lvl: "alert", t: "15 個板塊水位全都沒過 50，多數還在下降，看不到資金流向哪裡：今天沒有輪動。" },
        quad: { lvl: "watch", t: "領先象限 5 個板塊裡 4 個水位低於 25：價格還走在前面，但資金沒有跟上。這是今天看到的現象，一天資料不能當走弱的證據。" },
        abn: { lvl: "watch", t: "量 ≥ 2 倍的 11 檔多是消息／財報型或偏出貨，沒有成群搶進的跡象。" }
      },
      /* 指數 K 線（TradingView 日線截圖，12/10 23:31 PT）：pos＝收在當天區間的位置%；stage＝她的 Pine 面板；extLong＝離 150 日線% */
      indices: [
        { n: "DJI 道瓊", o: 50316.03, h: 50485.05, l: 49110.91, c: 49153.92, p: -3.13, pos: 3, stage: 1, extLong: -5 },
        { n: "QQQ", o: 646.71, h: 657.43, l: 631.66, c: 632.6, p: -3.23, pos: 4, stage: 1, extLong: -11 },
        { n: "SOX 半導體", o: 9089.87, h: 9344.28, l: 8784.38, c: 8794.95, p: -4.69, pos: 2, stage: 1, extLong: -25 }
      ],
      /* rrg: lead 領先 / improve 改善中 / lag 落後 / weak 走弱 ；w＝水位，wp＝前一天水位（沒拍到就 null）；p＝當天板塊漲跌% */
      sectors: [
        { n: "資安", w: 46, wp: 56, rrg: "lead", p: -3.5, radar: "偏後段 10/18", note: "水位 74→56→46 連降，RRG 領先已第 15 天" },
        { n: "記憶體與儲存", w: 37, wp: 52, rrg: "weak", p: -5.7, radar: "轉弱中" },
        { n: "AI電力散熱", w: 34, wp: null, rrg: "lag", p: -6.0, radar: "轉弱中" },
        { n: "光通訊", w: 33, wp: 45, rrg: "lag", p: -5.4, radar: "" },
        { n: "AI電力設備", w: 26, wp: 28, rrg: "weak", p: -6.2, radar: "轉弱中" },
        { n: "AI晶片", w: 24, wp: 40, rrg: "lag", p: -4.8, radar: "" },
        { n: "半導體設備", w: 23, wp: 39, rrg: "lag", p: -6.3, radar: "" },
        { n: "太空與國防", w: 20, wp: 26, rrg: "lead", p: -1.0, radar: "沒動靜 2/9", note: "今天跌最少" },
        { n: "軟體 SaaS", w: 13, wp: 20, rrg: "improve", p: -3.7, radar: "進行中 2/19" },
        { n: "防禦型個股", w: 12, wp: null, rrg: "lead", p: -1.5, radar: "進行中 9/15" },
        { n: "七巨頭", w: 12, wp: null, rrg: "lag", p: -2.8, radar: "轉弱中" },
        { n: "其他成長股", w: 11, wp: 20, rrg: "lead", p: -3.8, radar: "" },
        { n: "生技與醫材", w: 9, wp: 16, rrg: "lead", p: -3.8, radar: "剛起步 6/25" },
        { n: "量子運算", w: 5, wp: 8, rrg: "weak", p: -3.3, radar: "沒動靜 0/6", note: "dwell 寫領先第 6 天，但 RRG 圖在走弱象限" },
        { n: "金融", w: 0, wp: 3, rrg: "improve", p: -3.5, radar: "剛起步 3/20" }
      ],
      /* g: out 偏出貨 / news 跳空消息型 / unsure 看不出來 ；vol＝量是 50 日平均的幾倍；pos＝收在當天區間的位置 % */
      abnormal: [
        { t: "MOD", sec: "AI基礎設施", p: 1, vol: 3.1, pos: 99, g: "out", read: "離 50 日線 +71% 還爆量，像漲多後的高潮量" },
        { t: "VRNS", sec: "資安", p: -1, vol: 2.2, pos: 8, g: "out", read: "收在當天最低檔，賣壓重；資安續弱" },
        { t: "COF", sec: "金融", p: -2, vol: 2.0, pos: 22, g: "out", read: "近 3 個月最大量卻收低，賣壓重" },
        { t: "VKTX", sec: "生技", p: 16, vol: 3.8, pos: 87, g: "news", read: "消息跳漲；生技板塊今天 -3.8%，是單檔事件" },
        { t: "EH", sec: "無人機國防", p: 14, vol: 2.9, pos: 69, g: "news", read: "消息跳漲；股價 $2.74 的低價股" },
        { t: "ADBE", sec: "AI軟體", p: -2, vol: 3.7, pos: 71, g: "news", read: "近 3 個月最大量；軟體續弱" },
        { t: "SYM", sec: "機器人", p: -10, vol: 3.8, pos: 11, g: "news", read: "近 3 個月最大量下跌" },
        { t: "SERV", sec: "機器人", p: -9, vol: 2.3, pos: 45, g: "news", read: "機器人兩檔都爆量重跌" },
        { t: "CIEN", sec: "光通信", p: -12, vol: 2.1, pos: 20, g: "news", read: "近 3 個月最大量；光通訊水位同日降 12" },
        { t: "PL", sec: "太空衛星", p: 5, vol: 4.2, pos: 44, g: "unsure", read: "近 3 個月最大量，收在中間；今天量最大的一檔" },
        { t: "AVGO", sec: "AI巨頭", p: 2, vol: 2.1, pos: 3, g: "unsure", read: "收紅但收在當天最低 3%，盤中被賣回（我的讀法）" }
      ],
      abnormalMeta: "全部 210 檔；量 ≥ 2 倍共 11 檔；「放量偏準備＋板塊順風」0 檔、「放量偏準備但板塊不順」0 檔；11 檔裡 10 檔被工具標板塊逆風、1 檔（EH）標板塊小心",
      inference: [
        { lvl: "alert", t: "指數日線：道瓊、QQQ、SOX 都在 Stage 1（藍底），全部收在 150 日線下方，離線 -5%、-11%、-25%；半導體離長均線最遠、道瓊最近。背景顏色是綠→紫→藍，也就是從 2A 走到 2B 再掉到 Stage 1，不是已經打好底的意思。", src: ["TradingView"] },
        { lvl: "info", t: "今天三根都是長黑、收在當天最低附近（道瓊 3%、QQQ 4%、SOX 2% 的位置）。QQQ 與 SOX 先低開、盤中衝過前一天收盤（QQQ 高 657.43、SOX 高 9,344.28），之後一路賣到收盤；道瓊低開後始終沒回到前一天收盤。12 月初的反彈在短均線附近被壓回，今天三個都跌回短均線下方。", src: ["TradingView"] },
        { lvl: "watch", t: "SOX 收 8,794.95（-4.69%），已低於 11/24 的收盤 8,832.5，回到 11 月下旬的低點區；明天要看這一區守不守得住。11/24 的收盤取自新聞，圖上的最低價我讀不出精確數字。", src: ["TradingView", "網路"], tag: "初判" },
        { lvl: "act", t: "今天不是找買點的日子：chain 買進 0、試單 0，成交量雷達候選 0。", src: ["chain", "量雷"] },
        { lvl: "alert", t: "弱勢集中在 AI 硬體鏈：AI晶片、半導體設備水位各降 16、記憶體降 15、光通訊降 12；CIEN -11.6% 爆量；AI電力散熱 -6.0%、設備 -6.2%。", src: ["chain", "量雷", "RRG"] },
        { lvl: "info", t: "機器人與軟體有爆量下跌：SYM、SERV 各跌 9–10%，ADBE 近 3 個月最大量，Radar 也標機器人轉弱中。", src: ["量雷", "Radar"] },
        { lvl: "alert", t: "資安在高檔退潮：水位 74→56→46、VRNS 偏出貨、今天跌幅 -3.5% 大於大盤；RRG 領先已第 15 天。", src: ["chain", "量雷", "RRG", "dwell"], tag: "初判" },
        { lvl: "watch", t: "太空與國防是值得追蹤的抗跌點，但還不是訊號：板塊 -1.0% 跌最少、PL 放 4.2 倍量收紅、EH +14%；可是水位 20 往下，成交量雷達又標板塊逆風。", src: ["RRG", "量雷", "chain"] },
        { lvl: "info", t: "沒看到普遍的恐慌量：大盤 -2.9%，量 ≥ 2 倍的只有 11/210；賣壓很廣，但不像一次洗盤到底。2 倍門檻是工具訂的，沒驗證。", src: ["量雷", "網路"], tag: "初判" }
      ],
      conflicts: [
        { t: "量子：dwell「領先第 6 天」，但 RRG 圖在「走弱」象限，兩邊定義可能不同。", src: ["dwell", "RRG"] },
        { t: "太空與國防、生技：RRG 領先，成交量雷達的個股卻標「板塊逆風」。", src: ["RRG", "量雷"] },
        { t: "資安：RRG 說強，Radar 說偏後段，水位在降。", src: ["RRG", "Radar", "chain"] }
      ],
      dataNote: "S&P、Nasdaq 收盤價與 VIX 取自追蹤日誌（網路），我沒能逐一重驗；道瓊、QQQ、SOX 來自你的 TradingView 截圖；水位 12/9 數字有 3 個板塊沒拍到（顯示為 —）。這份只有價量推論，不是買賣建議。"
    }
  ],

  /* 判斷紀錄：每條都有「之後怎麼檢查」，App 會在資料夠了自動打 ✔／✘。門檻是我訂的，沒驗證過。after＝之後第幾個「有紀錄的日子」 */
  claims: [
    { id: "c1", date: "2026-12-10", sector: "資安", metric: "water", dir: "down", base: 46, after: 5, text: "資安高檔退潮：再記 5 個交易日後檢查：水位有沒有低於 46" },
    { id: "c2", date: "2026-12-10", sector: "太空與國防", metric: "water", dir: "up", base: 20, after: 5, text: "太空與國防抗跌有後勁：再記 5 個交易日後檢查：水位有沒有高於 20" },
    { id: "c3", date: "2026-12-10", sector: "生技與醫材", metric: "rrg", dir: "leaveLead", after: 5, text: "生技「價強水低」：再記 5 個交易日後檢查：RRG 有沒有離開領先" },
    { id: "c4", date: "2026-12-10", sector: "防禦型個股", metric: "rrg", dir: "leaveLead", after: 5, text: "防禦型「價強水低」：再記 5 個交易日後檢查：RRG 有沒有離開領先" }
  ],

  /* 週故事：每週五收盤後由 Claude 寫進來。key＝該週星期一的日期 */
  weeks: {}
};
