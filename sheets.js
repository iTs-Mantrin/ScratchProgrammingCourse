const SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxO5FQSfxa6ouUPKSlYz--MISqUF-5odLf8AiUJsMdj5aSmq11vpHu7kKWKaxtYZ-ot2Q/exec';

const RESULTS_STORAGE_KEY = 'scratch_course_quiz_results_v1';
const STUDENT_STORAGE_KEY = 'scratch_course_student_v1';
const RECORDS_STORAGE_KEY = 'scratch_course_student_records_v1';
const LOGIN_STORAGE_KEY = 'scratch_course_login_v1';

function studentKey(s) {
  return (s.name || '').trim().toLowerCase();
}

function loadLogin() {
  try {
    return JSON.parse(localStorage.getItem(LOGIN_STORAGE_KEY) || 'null') || null;
  } catch {
    return null;
  }
}

function saveLogin(login) {
  localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(login));
}

function clearLogin() {
  localStorage.removeItem(LOGIN_STORAGE_KEY);
}

function identityOf(obj) {
  const u = String(obj['Username'] || obj['UserName'] || '').trim().toLowerCase();
  return u ? `u:${u}` : `n:${studentKey({ name: obj['Student Name'] || obj.name })}`;
}

async function authenticateStudent(username, password) {
  if (!SHEETS_WEB_APP_URL) return { ok: false, message: 'Sheet URL not configured' };
  try {
    const res = await fetch(`${SHEETS_WEB_APP_URL}?login=1&user=${encodeURIComponent(username)}&pass=${encodeURIComponent(password)}`, { method: 'GET' });
    const text = await res.text();
    let parsed = {};
    try { parsed = JSON.parse(text); } catch {}
    if (res.ok && parsed.ok && parsed.student) return { ok: true, student: parsed.student };
    return { ok: false, message: parsed.error || `Sheet returned ${res.status}` };
  } catch (err) {
    return { ok: false, message: String(err.message || err) };
  }
}

async function fetchStudentProgress(username) {
  if (!SHEETS_WEB_APP_URL || !username) return { ok: false, results: [], summary: null, message: 'Sheet URL or username missing' };
  try {
    const res = await fetch(`${SHEETS_WEB_APP_URL}?user=${encodeURIComponent(username)}`, { method: 'GET' });
    const text = await res.text();
    let parsed = {};
    try { parsed = JSON.parse(text); } catch {}
    if (res.ok && parsed.ok && (Array.isArray(parsed.results) || parsed.summary)) return { ok: true, results: parsed.results || [], summary: parsed.summary || null };
    return { ok: false, results: [], summary: null, message: parsed.error || `Sheet returned ${res.status}` };
  } catch (err) {
    return { ok: false, results: [], summary: null, message: String(err.message || err) };
  }
}

async function fetchStudentData(name) {
  const key = studentKey({ name });
  if (!SHEETS_WEB_APP_URL || !key) return { ok: false, results: [], summary: null, message: 'Sheet URL or name missing' };
  try {
    const res = await fetch(`${SHEETS_WEB_APP_URL}?name=${encodeURIComponent(key)}`, { method: 'GET' });
    const text = await res.text();
    let parsed = {};
    try { parsed = JSON.parse(text); } catch {}
    if (res.ok && parsed.ok) {
      return { ok: true, results: parsed.results || [], summary: parsed.summary || null };
    }
    return { ok: false, results: [], summary: null, message: parsed.error || `Sheet returned ${res.status}` };
  } catch (err) {
    return { ok: false, results: [], summary: null, message: String(err.message || err) };
  }
}

async function fetchAllStudentData(pass) {
  if (!SHEETS_WEB_APP_URL) return { ok: false, results: [], summaries: [], message: 'Sheet URL not configured' };
  try {
    const res = await fetch(`${SHEETS_WEB_APP_URL}?all=1&pass=${encodeURIComponent(pass)}`, { method: 'GET' });
    const text = await res.text();
    let parsed = {};
    try { parsed = JSON.parse(text); } catch {}
    if (res.ok && parsed.ok && (Array.isArray(parsed.results) || Array.isArray(parsed.summaries))) {
      return { ok: true, results: parsed.results || [], summaries: parsed.summaries || [], headers: parsed.headers || [] };
    }
    return { ok: false, results: [], summaries: [], message: parsed.error || `Sheet returned ${res.status}` };
  } catch (err) {
    return { ok: false, results: [], summaries: [], message: String(err.message || err) };
  }
}

function loadStudent() {
  try {
    return JSON.parse(localStorage.getItem(STUDENT_STORAGE_KEY) || 'null') || {};
  } catch {
    return {};
  }
}

function saveStudent(student) {
  localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(student));
}

function loadResults() {
  try {
    return JSON.parse(localStorage.getItem(RESULTS_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveResults(rows) {
  localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(rows));
}

function loadStudentRecords() {
  try {
    return JSON.parse(localStorage.getItem(RECORDS_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveStudentRecords(records) {
  localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
}

async function submitQuizResult(row, summary) {
  const all = loadResults();
  all.unshift(row);
  saveResults(all.slice(0, 300));

  if (!SHEETS_WEB_APP_URL) {
    return { status: 'pending', message: 'Saved locally — add your Google Sheet Web App URL to sync.' };
  }
  return sendToSheets(row, summary);
}

async function sendToSheets(row, summary) {
  try {
    const payload = summary ? { row, summary } : row;
    const res = await fetch(SHEETS_WEB_APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    let parsed = {};
    try { parsed = JSON.parse(text); } catch {}
    if (res.ok && parsed.ok) {
      markRowSent(row['Submission ID']);
      return { status: 'sent', message: 'Result saved to Google Sheet ✓' };
    }
    return { status: 'failed', message: parsed.error || `Sheet returned ${res.status}` };
  } catch (err) {
    return { status: 'failed', message: String(err.message || err) };
  }
}

function markRowSent(id) {
  const all = loadResults();
  all.forEach(r => { if (r['Submission ID'] === id) r.syncStatus = 'sent'; });
  saveResults(all);
}

async function retryPendingResults(buildSummaryForRow) {
  if (!SHEETS_WEB_APP_URL) return { sent: 0, message: 'Web App URL is not configured yet.' };
  const all = loadResults();
  const pending = all.filter(r => r.syncStatus !== 'sent');
  let sent = 0;
  for (const row of pending) {
    const summary = buildSummaryForRow ? buildSummaryForRow(row) : null;
    const outcome = await sendToSheets(row, summary);
    if (outcome.status === 'sent') sent++;
  }
  return { sent, total: pending.length, message: `Synced ${sent} of ${pending.length} result(s)` };
}

function downloadResultsCsv(onlyKey) {
  const keys = Array.isArray(onlyKey) ? onlyKey : [onlyKey];
  const rows = loadResults().filter(r => !onlyKey || keys.includes(identityOf(r)));
  if (!rows.length) return false;
  const headers = Object.keys(rows[0]).filter(k => k !== 'syncStatus');
  downloadCsv(headers, rows.map(r => headers.map(h => r[h] ?? '')), 'scratch-my-results.csv');
  return true;
}

function downloadCsv(headers, rows, filename) {
  const csv = [headers, ...rows].map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
