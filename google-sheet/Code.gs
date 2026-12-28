const SHEET_TAB = 'Quiz Results';
const SUMMARY_TAB = 'Student Summary';

const HEADERS = [
  'Submission ID',
  'Submitted At (ISO)',
  'Date',
  'Time',
  'Student Name',
  'Email (Optional)',
  'Quiz',
  'Mode',
  'Marks',
  'Total Marks',
  'Percentage',
  'Result',
  'Time Taken',
  'Attempt No.',
  'Modules Completed (Count)',
  'Completed Modules'
];

const SUMMARY_BASE = [
  'Student Name',
  'Email (Optional)',
  'Modules Completed (Count)',
  'Grand Challenge Best',
  'Total Submissions',
  'Last Submitted At'
];

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    return json_({ ok: true, spreadsheet: ss.getName(), tabs: [SHEET_TAB, SUMMARY_TAB], headers: HEADERS });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'Missing request body' });
    }
    const payload = JSON.parse(e.postData.contents);
    const flat = payload.row || payload;
    const summary = payload.summary || null;
    const name = clean_(flat['Student Name']);
    if (!name) return json_({ ok: false, error: 'Student Name is required' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const rowNumber = appendResult_(ss, flat);
      if (summary) upsertSummary_(ss, summary);
      return json_({ ok: true, row: rowNumber, submissionId: clean_(flat['Submission ID']) });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function appendResult_(ss, flat) {
  let sheet = ss.getSheetByName(SHEET_TAB);
  if (!sheet) sheet = ss.insertSheet(SHEET_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    styleHeader_(sheet, HEADERS.length);
  }
  sheet.appendRow(HEADERS.map(h => clean_(flat[h])));
  return sheet.getLastRow();
}

function upsertSummary_(ss, summary) {
  let sheet = ss.getSheetByName(SUMMARY_TAB);
  if (!sheet) sheet = ss.insertSheet(SUMMARY_TAB);
  const moduleHeaders = Array.isArray(summary.moduleHeaders) ? summary.moduleHeaders : [];
  const moduleStatuses = Array.isArray(summary.moduleStatuses) ? summary.moduleStatuses : [];
  const headers = SUMMARY_BASE.concat(moduleHeaders.length ? moduleHeaders : ['Modules']);
  const values = [
    clean_(summary['Student Name']),
    clean_(summary['Email (Optional)']),
    clean_(summary['Modules Completed (Count)']),
    clean_(summary['Grand Challenge Best']),
    clean_(summary['Total Submissions']),
    clean_(summary['Last Submitted At'])
  ].concat(moduleHeaders.length ? moduleStatuses.slice(0, moduleHeaders.length) : [clean_(summary['Completed Modules'])]);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    styleHeader_(sheet, headers.length);
  } else if (sheet.getLastRow() === 1 && sheet.getLastColumn() < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sheet, headers.length);
  }

  const name = values[0];
  const email = values[1];
  const last = sheet.getLastRow();
  for (let r = 2; r <= last; r++) {
    if (clean_(sheet.getRange(r, 1).getValue()) === name && clean_(sheet.getRange(r, 2).getValue()) === email) {
      sheet.getRange(r, 1, 1, values.length).setValues([values]);
      return r;
    }
  }
  sheet.appendRow(values);
  return sheet.getLastRow();
}

function styleHeader_(sheet, cols) {
  sheet.getRange(1, 1, 1, cols)
    .setFontWeight('bold')
    .setBackground('#4c97ff')
    .setFontColor('#ffffff');
  sheet.setFrozenRows(1);
}

function clean_(value) {
  if (value === undefined || value === null) return '';
  return String(value).slice(0, 500);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
