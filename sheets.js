const SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxmXZ7aejYvolk_q3edO5bKO7W2PIVjOktcK9q8L7BDNmU0cBogPf8Zg2q2DPb2o27N5Q/exec';

const RESULTS_STORAGE_KEY = 'scratch_course_quiz_results_v1';
const STUDENT_STORAGE_KEY = 'scratch_course_student_v1';
const RECORDS_STORAGE_KEY = 'scratch_course_student_records_v1';

function studentKey(s) {
  return `${(s.name || '').trim().toLowerCase()}|${(s.email || '').trim().toLowerCase()}`;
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

function downloadResultsCsv() {
  const rows = loadResults();
  if (!rows.length) return false;
  const headers = Object.keys(rows[0]).filter(k => k !== 'syncStatus');
  downloadCsv(headers, rows.map(r => headers.map(h => r[h] ?? '')), 'scratch-quiz-results.csv');
  return true;
}

function downloadRecordsCsv(moduleTitles) {
  const records = Object.values(loadStudentRecords());
  if (!records.length) return false;
  const headers = ['Student Name', 'Email (Optional)', 'Modules Completed (Count)', 'Grand Challenge Best', 'Total Submissions', 'Last Submitted At', ...moduleTitles];
  const rows = records.map(r => [
    r.name, r.email,
    r.modulesCompleted, r.grandBest, r.resultsCount, r.lastSubmittedAt,
    ...moduleTitles.map((_, i) => r.moduleStatuses && r.moduleStatuses[i] ? r.moduleStatuses[i] : '')
  ]);
  downloadCsv(headers, rows, 'scratch-student-records.csv');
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
