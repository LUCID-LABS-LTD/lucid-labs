/**
 * LUCID LABS LTD — waitlist receiver.
 * Paste into a Google Apps Script project bound to the waitlist Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Each signup becomes one row: time (Lagos), email, source, referrer.
 */
var SHEET_NAME = 'Waitlist';

function doPost(e) {
  var p = (e && e.parameter) || {};
  // Bots fill the hidden "company" field; pretend it worked and save nothing.
  if (p.company) return reply({ ok: true });

  var email = String(p.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return reply({ ok: false, error: 'invalid_email' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet();
    var last = sheet.getLastRow();
    if (last > 1) {
      var found = sheet.getRange(2, 2, last - 1, 1)
        .createTextFinder(email).matchEntireCell(true).findNext();
      if (found) return reply({ ok: true, duplicate: true });
    }
    sheet.appendRow([
      Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss'),
      email,
      String(p.source || '').slice(0, 100),
      String(p.referrer || '').slice(0, 300)
    ]);
    return reply({ ok: true, duplicate: false });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return reply({ ok: true, service: 'lucid-labs-waitlist' });
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Joined (WAT)', 'Email', 'Source', 'Referrer']);
    sheet.setFrozenRows(1);
    sheet.getRange('B:B').setNumberFormat('@');
  }
  return sheet;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
