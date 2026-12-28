const SHEET_TAB = 'Quiz Results';
const SUMMARY_TAB = 'Student Summary';
const STUDENTS_TAB = 'Students';
const ADMIN_PASSWORD = 'admin@6294';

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
  'Completed Modules',
  'Username'
];

const SUMMARY_BASE = [
  'Student Name',
  'Email (Optional)',
  'Modules Completed (Count)',
  'Grand Challenge Best',
  'Total Submissions',
  'Last Submitted At',
  'Points',
  'Username'
];

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const params = e && e.parameter ? e.parameter : {};
    if (params.login === '1') {
      const auth = authenticateStudent_(ss, clean_(params.user), clean_(params.pass));
      return json_(auth);
    }
    if (params.all === '1') {
      if (clean_(params.pass) !== ADMIN_PASSWORD) {
        return json_({ ok: false, error: 'Incorrect admin password' });
      }
      return json_({ ok: true, all: true, headers: HEADERS, ...readAllData_(ss) });
    }
    const user = clean_(params.user);
    if (user) {
      const data = readStudentData_(ss, '', user);
      return json_({ ok: true, username: user, results: data.results, summary: data.summary });
    }
    const name = clean_(params.name);
    if (name) {
      const data = readStudentData_(ss, name);
      return json_({ ok: true, name: name, results: data.results, summary: data.summary });
    }
    return json_({ ok: true, spreadsheet: ss.getName(), tabs: [SHEET_TAB, SUMMARY_TAB, STUDENTS_TAB], headers: HEADERS });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function normalizeName_(value) {
  return String(value === undefined || value === null ? '' : value).trim().toLowerCase();
}

function identityKey_(obj) {
  const u = clean_(obj['Username'] || obj['UserName']).trim().toLowerCase();
  return u ? 'u:' + u : 'n:' + normalizeName_(obj['Student Name'] || obj['Name']);
}

function authenticateStudent_(ss, username, password) {
  if (!username || !password) return { ok: false, error: 'Username and password are required' };
  const data = sheetObjects_(ss.getSheetByName(STUDENTS_TAB));
  const headers = data.headers.map(h => clean_(h).trim().toLowerCase());
  const nameCol = headers.indexOf('name');
  const userCol = headers.indexOf('username');
  const passCol = headers.indexOf('password');
  if (userCol < 0 || passCol < 0) return { ok: false, error: 'Students tab needs Name, UserName, Password columns' };
  const targetUser = normalizeName_(username);
  for (let i = 0; i < data.rows.length; i++) {
    const values = ss.getSheetByName(STUDENTS_TAB).getDataRange().getValues()[i + 1];
    if (normalizeName_(values[userCol]) === targetUser && clean_(values[passCol]) === password) {
      return { ok: true, student: { name: clean_(nameCol >= 0 ? values[nameCol] : username), username: clean_(values[userCol]) } };
    }
  }
  return { ok: false, error: 'Invalid username or password' };
}

function sheetObjects_(sheet) {
  if (!sheet || sheet.getLastRow() < 1) return { headers: [], rows: [] };
  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(String);
  const rows = values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = clean_(row[i]); });
    return obj;
  });
  return { headers: headers, rows: rows };
}

function parseModuleColumns_(headers) {
  const byTitle = {}, byNum = {};
  headers.forEach(h => {
    const m = String(h).match(/^M(\d+):\s*(.+)$/);
    if (m) {
      const num = Number(m[1]);
      byNum[num] = h;
      byTitle[m[2].trim().toLowerCase()] = num;
    }
  });
  return { byTitle: byTitle, byNum: byNum };
}

function computePoints_(rows) {
  const best = {};
  rows.forEach(r => {
    const q = clean_(r['Quiz']);
    const marks = Number(r['Marks']);
    if (q && !isNaN(marks) && marks > (best[q] || 0)) best[q] = marks;
  });
  return Object.keys(best).reduce((sum, q) => sum + best[q], 0);
}

function mergedStudents_(ss) {
  const resData = sheetObjects_(ss.getSheetByName(SHEET_TAB));
  const sumData = sheetObjects_(ss.getSheetByName(SUMMARY_TAB));
  const mods = parseModuleColumns_(sumData.headers);
  const maxNum = Math.max(10, ...Object.keys(mods.byNum).map(Number));
  const allNums = [];
  for (let n = 1; n <= maxNum; n++) allNums.push(n);
  const groups = {};

  const groupFor_ = obj => {
    const key = identityKey_(obj);
    if (!key || key === 'n:') return null;
    if (!groups[key]) groups[key] = {
      key: key, display: '', email: '', username: '', results: [],
      moduleBest: {}, moduleDone: {}, grandBest: 0, lastIso: ''
    };
    return groups[key];
  };

  const touch_ = (g, obj) => {
    const when = clean_(obj['Submitted At (ISO)'] || obj['Last Submitted At']);
    if (when && when > g.lastIso) g.lastIso = when;
    const nm = clean_(obj['Student Name'] || obj['Name']);
    if (nm && (!g.display || when >= g.lastIso)) g.display = nm;
    const em = clean_(obj['Email (Optional)']);
    if (em) g.email = em;
    const un = clean_(obj['Username'] || obj['UserName']);
    if (un) g.username = un;
  };

  resData.rows.forEach(r => {
    const g = groupFor_(r);
    if (!g) return;
    g.results.push(r);
    touch_(g, r);
    const marks = Number(r['Marks']);
    if (clean_(r['Mode']).toLowerCase().indexOf('grand') >= 0) {
      g.grandBest = Math.max(g.grandBest, isNaN(marks) ? 0 : marks);
    } else {
      const num = mods.byTitle[clean_(r['Quiz']).toLowerCase()];
      if (num && !isNaN(marks)) {
        g.moduleBest[num] = Math.max(g.moduleBest[num] || 0, marks);
        if (clean_(r['Result']) === 'Pass') g.moduleDone[num] = true;
      }
    }
  });

  sumData.rows.forEach(s => {
    const g = groupFor_(s);
    if (!g) return;
    touch_(g, s);
    g.grandBest = Math.max(g.grandBest, Number(s['Grand Challenge Best']) || 0);
    allNums.forEach(num => {
      const status = clean_(s[mods.byNum[num]]);
      const m = status.match(/\((\d+)/);
      if (m) g.moduleBest[num] = Math.max(g.moduleBest[num] || 0, Number(m[1]));
      if (status.indexOf('Completed') === 0) g.moduleDone[num] = true;
    });
  });

  return Object.keys(groups).map(key => {
    const g = groups[key];
    const out = {
      'Student Name': g.display || key,
      'Email (Optional)': g.email,
      'Modules Completed (Count)': 0,
      'Grand Challenge Best': g.grandBest,
      'Total Submissions': g.results.length,
      'Last Submitted At': g.lastIso,
      'Points': computePoints_(g.results),
      'Username': g.username,
      moduleHeaders: allNums.map(num => mods.byNum[num] || `M${num}`)
    };
    allNums.forEach(num => {
      const header = mods.byNum[num] || `M${num}`;
      const best = g.moduleBest[num] || 0;
      const done = !!g.moduleDone[num];
      out[header] = done ? `Completed (${best}/15)` : best ? `In progress (${best}/15)` : 'Not completed';
      if (done) out['Modules Completed (Count)'] = Number(out['Modules Completed (Count)']) + 1;
    });
    return out;
  }).sort((a, b) => String(b['Last Submitted At']).localeCompare(String(a['Last Submitted At'])));
}

function readStudentData_(ss, name, username) {
  const targetUser = clean_(username).trim().toLowerCase();
  const targetName = normalizeName_(name);
  if (!targetUser && !targetName) return { results: [], summary: null };
  const resData = sheetObjects_(ss.getSheetByName(SHEET_TAB));
  const match_ = obj => targetUser
    ? clean_(obj['Username'] || obj['UserName']).trim().toLowerCase() === targetUser
    : normalizeName_(obj['Student Name']) === targetName;
  const results = resData.rows.filter(match_);
  const summary = mergedStudents_(ss).filter(match_)[0] || null;
  return { results: results, summary: summary };
}

function readAllData_(ss) {
  return {
    results: sheetObjects_(ss.getSheetByName(SHEET_TAB)).rows,
    summaries: mergedStudents_(ss)
  };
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
  const merged = mergedStudents_(ss);
  let sheet = ss.getSheetByName(SUMMARY_TAB);
  if (!sheet) sheet = ss.insertSheet(SUMMARY_TAB);
  const moduleHeaders = merged.length && Array.isArray(merged[0].moduleHeaders) && merged[0].moduleHeaders.length
    ? merged[0].moduleHeaders
    : (summary && Array.isArray(summary.moduleHeaders) ? summary.moduleHeaders : []);
  const headers = SUMMARY_BASE.concat(moduleHeaders.length ? moduleHeaders : ['Modules']);
  const rows = [headers].concat(merged.map(s => headers.map(h => clean_(h === 'Points' ? (s['Points'] || 0) : s[h]))));
  sheet.clearContents();
  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  styleHeader_(sheet, headers.length);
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
