function flagOpenOrderIssues() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0]; // Uses the first tab
  const data = sheet.getDataRange().getValues();
  
  if (data.length < 2) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Add headers in columns J through N
  const newHeaders = ["Past Due", "Unconfirmed", "Qty Mismatch", "Price Mismatch", "Issue Summary"];
  sheet.getRange(1, 10, 1, 5).setValues([newHeaders]).setFontWeight("bold");

  const vendorStats = {};
  const outputFlags = [];
  const rowColors = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const vendor = String(row[1]).trim();
    const ordQty = row[3];
    const confQty = row[4];
    const poPrice = row[5];
    const confPrice = row[6];
    const expDate = row[7] ? new Date(row[7]) : null;
    const shipDate = row[8];

    const isUnconf = (confQty === "" || confQty === null || confPrice === "" || confPrice === null);
    const isQtyMis = (confQty !== "" && confQty !== null && Number(ordQty) !== Number(confQty));
    const isPriceMis = (confPrice !== "" && confPrice !== null && Number(poPrice) !== Number(confPrice));
    const isPastDue = ((!shipDate || shipDate === "") && expDate && expDate < today);

    const flags = [];
    if (isPastDue) flags.push("Past Due");
    if (isUnconf) flags.push("Unconfirmed");
    if (isQtyMis) flags.push("Qty Mismatch");
    if (isPriceMis) flags.push("Price Mismatch");

    const summary = flags.length > 0 ? flags.join(", ") : "OK";
    outputFlags.push([
      isPastDue ? 1 : 0,
      isUnconf ? 1 : 0,
      isQtyMis ? 1 : 0,
      isPriceMis ? 1 : 0,
      summary
    ]);

    // Light red highlight for rows with issues
    rowColors.push(flags.length > 0 ? Array(14).fill("#ffe0e0") : Array(14).fill("#ffffff"));

    if (!vendorStats[vendor]) {
      vendorStats[vendor] = { pastDue: 0, unconf: 0, qtyMis: 0, priceMis: 0, totalPOs: 0 };
    }
    if (isPastDue) vendorStats[vendor].pastDue++;
    if (isUnconf) vendorStats[vendor].unconf++;
    if (isQtyMis) vendorStats[vendor].qtyMis++;
    if (isPriceMis) vendorStats[vendor].priceMis++;
    vendorStats[vendor].totalPOs++;
  }

  // Write flags and apply highlighting
  sheet.getRange(2, 10, outputFlags.length, 5).setValues(outputFlags);
  sheet.getRange(2, 1, rowColors.length, 14).setBackgrounds(rowColors);

  // Create or refresh the Vendor Summary tab
  let summarySheet = ss.getSheetByName("Vendor Summary");
  if (summarySheet) {
    summarySheet.clear();
  } else {
    summarySheet = ss.insertSheet("Vendor Summary");
  }

  const summaryRows = [["Vendor", "Past Due", "Unconfirmed", "Qty Mismatch", "Price Mismatch", "Total Issues", "Total POs"]];
  Object.keys(vendorStats).sort().forEach(vendor => {
    const s = vendorStats[vendor];
    const totalIssues = s.pastDue + s.unconf + s.qtyMis + s.priceMis;
    summaryRows.push([vendor, s.pastDue, s.unconf, s.qtyMis, s.priceMis, totalIssues, s.totalPOs]);
  });

  summarySheet.getRange(1, 1, summaryRows.length, 7).setValues(summaryRows);
  summarySheet.getRange(1, 1, 1, 7).setFontWeight("bold");
  summarySheet.autoResizeColumns(1, 7);
}
