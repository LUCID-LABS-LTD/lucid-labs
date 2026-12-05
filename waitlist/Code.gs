// LUCID LABS LTD waitlist. Creates the "Lucid Labs Waitlist" sheet in your Drive by itself.
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.company) return reply({ ok: true }); // bot trap
  var email = String(p.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return reply({ ok: false, error: 'invalid_email' });
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet();
    var last = sheet.getLastRow();
    if (last > 1 && sheet.getRange(2, 2, last - 1, 1).createTextFinder(email).matchEntireCell(true).findNext()) {
      return reply({ ok: true, duplicate: true });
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
  getSheet();
  return reply({ ok: true, sheet: 'Lucid Labs Waitlist' });
}

function getSheet() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  var ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Lucid Labs Waitlist');
    props.setProperty('SHEET_ID', ss.getId());
  }
  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Joined (WAT)', 'Email', 'Source', 'Referrer']);
    sheet.setFrozenRows(1);
    sheet.getRange('B:B').setNumberFormat('@');
  }
  return sheet;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
