/* ETF 資金流資料檔 —— 每週五你抓一次 TradingView 的 Fund flows（單位：百萬美元，正＝淨流入），把新的一天加在 rows 最後面，同檔名覆蓋上傳。cross-dates.html 不用動。 */
window.ETF_FLOWS = {
  ver: "2026-12-18",
  note: "資料取自你 12/20 給的 TradingView 日線截圖（最後一根柱子）；TradingView 的資金流可能慢一天；12/18 是四巫日（選擇權／期貨到期），ETF 申購／贖回常被墊高。LAZR、LUMA 我不確定對應哪個板塊，所以沒對應。",
  /* ETF 對應到哪個板塊（我配的，不對你可以改這裡；方向：ETF 持股跟板塊重疊多不多我沒逐一驗證） */
  map: { CIBR: "資安", IGV: "軟體 SaaS", QTUM: "量子運算", UFO: "太空與國防", DRAM: "記憶體與儲存", XBI: "生技與醫材", MAGS: "七巨頭", SMH: "AI 晶片" },
  rows: [
    { d: "2026-12-18", etf: "CIBR", flow: 691.94, px: 116.36, chg: 4.27 },
    { d: "2026-12-18", etf: "IGV",  flow: 45.51,  px: 104.43, chg: 3.19 },
    { d: "2026-12-18", etf: "MAGS", flow: 3.88,   px: 66.39,  chg: 2.52 },
    { d: "2026-12-18", etf: "QTUM", flow: 6.54,   px: 134.00, chg: 1.95 },
    { d: "2026-12-18", etf: "UFO",  flow: 0,      px: 41.10,  chg: 3.09 },
    { d: "2026-12-18", etf: "LAZR", flow: 0,      px: 33.41,  chg: 3.45 },
    { d: "2026-12-18", etf: "LUMA", flow: 0,      px: 18.15,  chg: -0.26 },
    { d: "2026-12-18", etf: "XBI",  flow: -32.1,  px: 158.43, chg: -1.30 },
    { d: "2026-12-18", etf: "DRAM", flow: -12.85, px: 41.96,  chg: -5.50 },
    { d: "2026-12-18", etf: "SMH",  flow: -70.2,  px: 469.37, chg: -0.26 }
  ]
};
