/**
 * Om Fruits order log for Google Sheets.
 *
 * Paste this whole file into Extensions → Apps Script of your Google Sheet,
 * run `setup` once, then deploy it as a Web app (see SETUP.md).
 *
 * What you get:
 *  - "Orders" tab: every website order as a new row at the top, with a Status
 *    dropdown (New → Confirmed → Packed → Out for delivery → Delivered) and a
 *    Paid dropdown, colour coded so you can see what needs attention.
 *  - "Summary" tab: today's orders and sales, orders waiting for you, what to
 *    deliver today, money still to collect, and the last 7 days.
 *  - "Om Fruits" menu in the sheet: set up / repair the sheet, and mark the
 *    selected orders as delivered and paid in one click.
 */

/**
 * The ID of your orders Google Sheet. Copy it from the sheet's address bar:
 * https://docs.google.com/spreadsheets/d/THIS_PART_IS_THE_ID/edit
 * Needed only if this script was not opened with Extensions → Apps Script
 * from inside the sheet. Leave it as "" otherwise.
 */
var SHEET_ID = "";

var ORDERS = "Orders";
var SUMMARY = "Summary";
var TIMEZONE = "Asia/Kolkata";

var HEADERS = [
  "Received at", "Order ID", "Status", "Paid", "Name", "Phone", "Address",
  "Pincode", "Map location", "Delivery date", "Slot", "Payment", "Items",
  "Subtotal", "Delivery", "Total", "Note",
];
// Column numbers (1-based) so the code reads clearly.
var COL = { RECEIVED: 1, ID: 2, STATUS: 3, PAID: 4, DELIVERY_DATE: 10, TOTAL: 16 };

var STATUSES = ["New", "Confirmed", "Packed", "Out for delivery", "Delivered", "Cancelled"];
var STATUS_COLORS = {
  "New": "#fde68a",
  "Confirmed": "#bfdbfe",
  "Packed": "#ddd6fe",
  "Out for delivery": "#fed7aa",
  "Delivered": "#bbf7d0",
  "Cancelled": "#e5e7eb",
};

// Spam limits.
var PER_PHONE_SECONDS = 60; // one order per phone per minute
var MAX_PER_MINUTE = 30; // all customers together

/* ------------------------------------------------------------------ *
 * Website → sheet
 * ------------------------------------------------------------------ */

/** Opening the Web app URL in a browser shows this, so you can check it works. */
function doGet() {
  return reply("ok", "Om Fruits order log is running.");
}

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Honeypot: real customers never see or fill this field.
    if (data.website) return reply("ignored");
    if (!isValid(data)) return reply("invalid");

    var cache = CacheService.getScriptCache();
    var phoneKey = "phone:" + String(data.phone).replace(/\D/g, "");
    if (cache.get(phoneKey)) return reply("rate-limited");

    var minuteKey = "minute:" + Math.floor(Date.now() / 60000);
    var count = Number(cache.get(minuteKey) || 0);
    if (count >= MAX_PER_MINUTE) return reply("rate-limited");

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getOrdersSheet();

      // Ignore a duplicate of an order that was already logged.
      var last = sheet.getLastRow();
      if (last > 1) {
        var ids = sheet.getRange(2, COL.ID, Math.min(200, last - 1), 1).getValues();
        for (var i = 0; i < ids.length; i++) {
          if (ids[i][0] === data.id) return reply("duplicate");
        }
      }

      var row = [
        new Date(),
        clean(data.id, 20),
        "New",
        "No",
        clean(data.name, 80),
        String(data.phone),
        clean(data.address, 300),
        clean(data.pincode, 6),
        clean(data.location, 120),
        parseDay(data.deliveryDate),
        clean(data.slot, 40),
        clean(data.payment, 30),
        clean(data.items, 1000),
        Number(data.subtotal) || 0,
        Number(data.delivery) || 0,
        Number(data.total) || 0,
        clean(data.note, 300),
      ];
      sheet.appendRow(row);
      // Newest order on top, right under the header.
      sheet
        .getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length)
        .sort({ column: COL.RECEIVED, ascending: false });
    } finally {
      lock.releaseLock();
    }

    cache.put(phoneKey, "1", PER_PHONE_SECONDS);
    cache.put(minuteKey, String(count + 1), 120);
    return reply("ok");
  } catch (err) {
    return reply("error");
  }
}

function isValid(d) {
  return (
    /^OM-\d{4}-[A-Z0-9]{4}$/.test(d.id || "") &&
    String(d.name || "").trim().length >= 2 &&
    /^\+91 [6-9]\d{9}$/.test(d.phone || "") &&
    (!d.pincode || /^\d{6}$/.test(d.pincode)) &&
    Number(d.total) > 0 &&
    Number(d.total) < 100000
  );
}

/**
 * Trims and caps length. Text that starts with = + - or @ gets a leading space,
 * so a customer can never plant a spreadsheet formula. (The text columns are
 * also formatted as plain text, see formatOrders.)
 */
function clean(value, max) {
  var s = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? " " + s : s;
}

/** "2026-12-10" → a real date, so the sheet can sort and filter by it. */
function parseDay(value) {
  var s = String(value || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return clean(s, 10);
  return Utilities.parseDate(s, TIMEZONE, "yyyy-MM-dd");
}

function reply(status, message) {
  var body = { status: status };
  if (message) body.message = message;
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/* ------------------------------------------------------------------ *
 * Sheet layout (safe to run again at any time)
 * ------------------------------------------------------------------ */

/** Creates or repairs the Orders and Summary tabs. Run this once after pasting. */
function setup() {
  var book = getBook();
  book.setSpreadsheetTimeZone(TIMEZONE);
  var orders = getOrdersSheet(true);
  buildSummary(book, orders);
  book.setActiveSheet(book.getSheetByName(SUMMARY));
  return "Om Fruits sheet is ready.";
}

/** The orders spreadsheet: the one this script is attached to, or SHEET_ID. */
function getBook() {
  var id = String(SHEET_ID || "").trim();
  var book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  if (!book) {
    throw new Error(
      "No sheet found. Put your sheet's ID in SHEET_ID at the top of this file, " +
        "or open this script with Extensions → Apps Script from inside the sheet."
    );
  }
  return book;
}
function getOrdersSheet(forceFormat) {
  var book = getBook();
  var sheet = book.getSheetByName(ORDERS);
  var created = !sheet;
  if (created) sheet = book.insertSheet(ORDERS, 0);
  if (created || forceFormat) formatOrders(sheet);
  return sheet;
}

function formatOrders(sheet) {
  var head = sheet.getRange(1, 1, 1, HEADERS.length);
  head.setValues([HEADERS]);
  head.setFontWeight("bold").setBackground("#1a2a1d").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);

  // Dropdowns for the two columns you edit by hand.
  var statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  var paidRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["No", "Yes"], true).setAllowInvalid(false).build();
  sheet.getRange("C2:C").setDataValidation(statusRule);
  sheet.getRange("D2:D").setDataValidation(paidRule);

  // Colour the whole row by status, and flag unpaid delivered orders.
  var rows = sheet.getRange("A2:Q");
  var rules = STATUSES.map(function (status) {
    return SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$C2="' + status + '"')
      .setBackground(STATUS_COLORS[status])
      .setRanges([rows])
      .build();
  });
  rules.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=AND($C2="Delivered",$D2="No")')
      .setFontColor("#b91c1c").setBold(true)
      .setRanges([sheet.getRange("D2:D")])
      .build()
  );
  sheet.setConditionalFormatRules(rules);

  // Plain text, so the sheet never turns a name, phone or note into a number,
  // date or formula.
  var textColumns = ["B", "E", "F", "G", "H", "I", "K", "L", "M", "Q"];
  for (var t = 0; t < textColumns.length; t++) {
    sheet.getRange(textColumns[t] + "2:" + textColumns[t]).setNumberFormat("@");
  }

  // Readable formats.
  sheet.getRange("A2:A").setNumberFormat("dd mmm yyyy, hh:mm AM/PM");
  sheet.getRange("J2:J").setNumberFormat("ddd, dd mmm yyyy");
  sheet.getRange("N2:P").setNumberFormat("[$₹]#,##0");
  sheet.getRange("G2:G").setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
  sheet.getRange("M2:M").setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
  sheet.getRange("Q2:Q").setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);

  var widths = [150, 120, 130, 70, 140, 130, 260, 80, 200, 150, 120, 130, 320, 90, 80, 90, 220];
  for (var i = 0; i < widths.length; i++) sheet.setColumnWidth(i + 1, widths[i]);
}

/** The Summary tab is all formulas, so it updates by itself as orders arrive. */
function buildSummary(book, orders) {
  var sheet = book.getSheetByName(SUMMARY);
  if (!sheet) sheet = book.insertSheet(SUMMARY, 1);
  sheet.clear();

  var O = ORDERS + "!";
  var received = O + "$A$2:$A";
  var status = O + "$C$2:$C";
  var paid = O + "$D$2:$D";
  var delivery = O + "$J$2:$J";
  var total = O + "$P$2:$P";
  var live = status + ',"<>Cancelled"';

  sheet.getRange("A1").setValue("Om Fruits · Today").setFontSize(18).setFontWeight("bold");
  sheet.getRange("A2").setFormula('=TEXT(TODAY(),"dddd, dd mmmm yyyy")').setFontColor("#55635a");

  var rows = [
    ["Orders received today",
      '=COUNTIFS(' + received + ',">="&TODAY(),' + received + ',"<"&TODAY()+1,' + live + ')', "0"],
    ["Sales today",
      '=SUMIFS(' + total + ',' + received + ',">="&TODAY(),' + received + ',"<"&TODAY()+1,' + live + ')', "[$₹]#,##0"],
    ["New orders waiting for you",
      '=COUNTIF(' + status + ',"New")', "0"],
    ["To deliver today",
      '=COUNTIFS(' + delivery + ',TODAY(),' + status + ',"<>Delivered",' + status + ',"<>Cancelled")', "0"],
    ["Delivered but not paid yet",
      '=COUNTIFS(' + status + ',"Delivered",' + paid + ',"No")', "0"],
    ["Money still to collect",
      '=SUMIFS(' + total + ',' + status + ',"Delivered",' + paid + ',"No")', "[$₹]#,##0"],
    ["All-time orders",
      '=COUNTIFS(' + status + ',"<>",' + live + ')', "0"],
    ["All-time sales (not cancelled)",
      '=SUMIFS(' + total + ',' + live + ')', "[$₹]#,##0"],
  ];
  for (var i = 0; i < rows.length; i++) {
    var r = 4 + i;
    sheet.getRange(r, 1).setValue(rows[i][0]);
    sheet.getRange(r, 2).setFormula(rows[i][1]).setNumberFormat(rows[i][2]).setFontWeight("bold").setFontSize(13);
  }

  // Orders by status
  sheet.getRange("D3").setValue("Orders by status").setFontWeight("bold");
  for (var s = 0; s < STATUSES.length; s++) {
    sheet.getRange(4 + s, 4).setValue(STATUSES[s]).setBackground(STATUS_COLORS[STATUSES[s]]);
    sheet.getRange(4 + s, 5).setFormula('=COUNTIF(' + status + ',D' + (4 + s) + ')').setFontWeight("bold");
  }

  // Last 7 days
  sheet.getRange("A14").setValue("Last 7 days").setFontWeight("bold");
  sheet.getRange("A15:C15").setValues([["Day", "Orders", "Sales"]]).setFontWeight("bold").setBackground("#ebe2d2");
  for (var d = 0; d < 7; d++) {
    var row = 16 + d;
    sheet.getRange(row, 1).setFormula("=TODAY()-" + d).setNumberFormat("ddd, dd mmm");
    sheet.getRange(row, 2).setFormula(
      '=COUNTIFS(' + received + ',">="&A' + row + ',' + received + ',"<"&A' + row + '+1,' + live + ')');
    sheet.getRange(row, 3).setFormula(
      '=SUMIFS(' + total + ',' + received + ',">="&A' + row + ',' + received + ',"<"&A' + row + '+1,' + live + ')'
    ).setNumberFormat("[$₹]#,##0");
  }

  sheet.setColumnWidth(1, 230);
  sheet.setColumnWidth(2, 120);
  sheet.setColumnWidth(3, 110);
  sheet.setColumnWidth(4, 160);
  sheet.setColumnWidth(5, 70);
  sheet.setHiddenGridlines(true);
}

/* ------------------------------------------------------------------ *
 * Menu inside the sheet
 * ------------------------------------------------------------------ */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Om Fruits")
    .addItem("Set up or repair this sheet", "setup")
    .addItem("Mark selected orders Delivered + Paid", "markDeliveredAndPaid")
    .addItem("Mark selected orders Out for delivery", "markOutForDelivery")
    .addToUi();
}

function markDeliveredAndPaid() {
  updateSelectedOrders({ status: "Delivered", paid: "Yes" });
}

function markOutForDelivery() {
  updateSelectedOrders({ status: "Out for delivery" });
}

function updateSelectedOrders(change) {
  var sheet = SpreadsheetApp.getActiveSheet();
  var ui = SpreadsheetApp.getUi();
  if (sheet.getName() !== ORDERS) {
    ui.alert("Open the Orders tab and select the orders first.");
    return;
  }
  var range = sheet.getActiveRange();
  var first = Math.max(2, range.getRow());
  var last = range.getLastRow();
  if (last < 2) {
    ui.alert("Select one or more order rows first.");
    return;
  }
  for (var r = first; r <= last; r++) {
    if (change.status) sheet.getRange(r, COL.STATUS).setValue(change.status);
    if (change.paid) sheet.getRange(r, COL.PAID).setValue(change.paid);
  }
}
