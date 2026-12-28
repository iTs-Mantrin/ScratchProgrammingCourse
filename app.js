const STORAGE_KEY = 'scratch_course_progress_v1';
const PASS_RATIO = 0.8;

const defaultProgress = () => ({
  quizBest: {},
  quizAttempts: {},
  passed: {},
  lessonsRead: {},
  modulesDone: {},
  projectsDone: {},
  grandBest: 0,
  totalAnswered: 0,
  totalCorrect: 0
});

function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return raw ? { ...defaultProgress(), ...raw } : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

let student = loadStudent();
let login = loadLogin();
let progress = loadProgressFor(student);

function currentIdentity() {
  return login && login.username ? `u:${login.username.trim().toLowerCase()}` : `n:${studentKey(student)}`;
}

function progressKey(s) {
  return `${STORAGE_KEY}::${currentIdentity()}`;
}

function loadProgressFor(s) {
  try {
    const raw = JSON.parse(localStorage.getItem(progressKey(s)) || 'null');
    return raw ? { ...defaultProgress(), ...raw } : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

function saveProgress() {
  try { localStorage.setItem(progressKey(student), JSON.stringify(progress)); } catch {}
  recordStudentProgress();
  updateTopProgress();
}

const state = {
  view: 'home',
  moduleId: null,
  lessonIdx: 0,
  projectId: null,
  projectSearch: '',
  projectFilter: 'All',
  quiz: null,
  quizIndex: 0,
  answers: [],
  locked: false,
  quizOrigin: 'quiz',
  quizStartedAt: 0,
  submitStatus: null,
  afterStudentSave: null,
  sheetFetch: { name: '', loading: false, ok: false, results: [], summary: null, message: '' },
  admin: { unlocked: false, loading: false, results: [], summaries: [], message: '' }
};

const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
const modalRoot = document.getElementById('modalRoot');
let toastTimer = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function openStudentModal(onSave) {
  state.afterStudentSave = onSave || null;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Student details">
        <h2>${onSave ? '👋 Before you start the quiz' : '👋 Student Details'}</h2>
        <p>${onSave ? 'Enter your name (email is optional). Your marks, percentage, submission time, and completed modules will be saved for you.' : 'Update your name or email used on quiz submissions.'}</p>
        <form id="studentForm" class="form-grid">
          <div class="form-field full"><label for="stName">Student Name *</label><input id="stName" name="name" required maxlength="80" placeholder="e.g. Aarav Sharma" value="${esc(student.name || '')}" /></div>
          <div class="form-field full"><label for="stEmail">Email (optional)</label><input id="stEmail" name="email" type="email" maxlength="100" placeholder="student@example.com" value="${esc(student.email || '')}" /></div>
          <div class="form-field full"><div class="form-error" id="studentError"></div></div>
          <div class="form-field full modal-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">${onSave ? 'Start Quiz →' : 'Save Details →'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('studentForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    if (!name) {
      document.getElementById('studentError').textContent = 'Please enter your name.';
      return;
    }
    const nextStudent = { name, email: f.email.value.trim() };
    if (studentKey(nextStudent) !== studentKey(student)) {
      student = nextStudent;
      saveStudent(student);
      progress = loadProgressFor(student);
      state.sheetFetch = { name: '', loading: false, ok: false, results: [], summary: null, message: '' };
      recordStudentProgress();
    } else {
      student = nextStudent;
      saveStudent(student);
    }
    const cb = state.afterStudentSave;
    state.afterStudentSave = null;
    closeStudentModal();
    toast(`Welcome, ${name}! 👋`);
    render();
    if (cb) cb();
  });
  document.getElementById('stName').focus();
}

function closeStudentModal() {
  modalRoot.innerHTML = '';
  state.afterStudentSave = null;
}

function openStudentLoginModal() {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Student login">
        <h2>🎓 Student Login</h2>
        <p>Enter the username and password from your teacher's Student list.</p>
        <form id="studentLoginForm" class="form-grid">
          <div class="form-field full"><label for="loginUser">Username</label><input id="loginUser" name="user" required autocomplete="username" placeholder="Your username" /></div>
          <div class="form-field full"><label for="loginPass">Password</label><input id="loginPass" name="pass" type="password" required autocomplete="current-password" placeholder="Your password" /></div>
          <div class="form-field full"><div class="form-error" id="loginError"></div></div>
          <div class="form-field full modal-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-green">Login →</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('studentLoginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const user = e.target.elements.user.value.trim();
    const pass = e.target.elements.pass.value;
    const out = await authenticateStudent(user, pass);
    if (!out.ok) {
      document.getElementById('loginError').textContent = out.message || 'Invalid username or password.';
      return;
    }
    login = { name: out.student.name, username: out.student.username };
    saveLogin(login);
    student = { name: out.student.name, email: (loadStudent().name === out.student.name ? loadStudent().email : '') || '' };
    saveStudent(student);
    progress = loadProgressFor(student);
    state.sheetFetch = { name: '', loading: false, ok: false, results: [], summary: null, message: '' };
    recordStudentProgress();
    closeStudentModal();
    toast(`Welcome, ${out.student.name}! 🎓`);
    render();
    refreshSheetData(true);
  });
  document.getElementById('loginUser').focus();
}

function studentLogout() {
  clearLogin();
  login = null;
  student = loadStudent();
  progress = loadProgressFor(student);
  state.sheetFetch = { name: '', loading: false, ok: false, results: [], summary: null, message: '' };
  toast('Logged out');
  render();
}

function confetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti';
  const colors = ['#ff8c1a', '#4c97ff', '#9966ff', '#3dc95c', '#ffbf00', '#ff66a8'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('span');
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = Math.random() * 0.6 + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3600);
}

function recordStudentProgress(progressData = progress, profile = student) {
  if (!profile.name) return;
  const records = loadStudentRecords();
  const key = currentIdentity();
  const prev = records[key] || {};
  records[key] = {
    ...prev,
    name: profile.name,
    email: profile.email || '',
    username: login ? login.username : '',
    modulesDone: { ...(progressData.modulesDone || {}) },
    quizBest: { ...(progressData.quizBest || {}) },
    modulesCompleted: MODULES.filter(m => (progressData.modulesDone || {})[m.id]).length,
    grandBest: progressData.grandBest || 0,
    moduleStatuses: MODULES.map(m =>
      (progressData.modulesDone || {})[m.id]
        ? `Completed (${(progressData.quizBest || {})[m.id] || 0}/15)`
        : (progressData.quizBest || {})[m.id]
          ? `In progress (${(progressData.quizBest || {})[m.id]}/15)`
          : 'Not completed'
    )
  };
  saveStudentRecords(records);
}

function summaryFromRecord(profile, rec) {
  return {
    'Student Name': profile.name || '',
    'Email (Optional)': profile.email || '',
    'Modules Completed (Count)': rec.modulesCompleted || 0,
    'Grand Challenge Best': rec.grandBest || 0,
    'Total Submissions': rec.resultsCount || 0,
    'Last Submitted At': rec.lastSubmittedAt || '',
    'Username': login ? login.username : (profile.username || ''),
    'Completed Modules': MODULES.filter((m, i) => rec.moduleStatuses && String(rec.moduleStatuses[i]).startsWith('Completed')).map(m => m.title).join('; ') || 'None',
    moduleHeaders: MODULES.map((m, i) => `M${i + 1}: ${m.title}`),
    moduleStatuses: rec.moduleStatuses || MODULES.map(() => 'Not completed')
  };
}

function buildSummary() {
  recordStudentProgress();
  return summaryFromRecord(student, loadStudentRecords()[currentIdentity()] || {});
}

function buildSummaryForRow(row) {
  const profile = {
    name: row['Student Name'],
    email: row['Email (Optional)'],
    username: row['Username'] || ''
  };
  const rec = loadStudentRecords()[identityOf(row)];
  if (rec) return summaryFromRecord(profile, rec);
  const completed = String(row['Completed Modules'] || '');
  return {
    ...profile,
    'Modules Completed (Count)': row['Modules Completed (Count)'] || 0,
    'Grand Challenge Best': 0,
    'Total Submissions': 1,
    'Last Submitted At': row['Submitted At (ISO)'] || '',
    'Completed Modules': completed || 'None',
    moduleHeaders: MODULES.map((m, i) => `M${i + 1}: ${m.title}`),
    moduleStatuses: MODULES.map(m => completed.includes(m.title) ? 'Completed' : 'Not completed')
  };
}

function openProjectLinkModal(projectId) {
  const p = getProject(projectId);
  if (!p) return;
  const current = projectScratchId(projectId);
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Scratch project link">
        <h2>🔗 Scratch Project Link</h2>
        <p>Paste the Scratch project URL or just its project ID for <strong>${esc(p.title)}</strong>. Example: https://scratch.mit.edu/projects/1449209702</p>
        <form id="projectLinkForm" class="form-grid">
          <div class="form-field full">
            <label for="prLink">Project URL or ID</label>
            <input id="prLink" name="link" placeholder="https://scratch.mit.edu/projects/1449209702" value="${current ? `https://scratch.mit.edu/projects/${current}` : ''}" />
          </div>
          <div class="form-field full"><div class="form-error" id="projectLinkError"></div></div>
          <div class="form-field full modal-actions">
            ${loadProjectLinks()[projectId] ? `<button type="button" class="btn btn-ghost" data-action="remove-project-link" data-id="${esc(projectId)}">Remove</button>` : ''}
            <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-blue">Save & Preview →</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('projectLinkForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = normalizeScratchId(e.target.link.value);
    if (!id) {
      document.getElementById('projectLinkError').textContent = 'Enter a valid Scratch project link or numeric project ID.';
      return;
    }
    const links = loadProjectLinks();
    links[projectId] = id;
    saveProjectLinks(links);
    closeStudentModal();
    toast('Scratch project embedded ✓');
    render();
  });
  document.getElementById('prLink').focus();
}

function openAllProjectLinksModal() {
  const overrides = loadProjectLinks();
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="All Scratch project links" style="width:min(660px,100%)">
        <h2>🔗 All 10 Scratch Project Links</h2>
        <p>Paste each project URL (e.g. https://scratch.mit.edu/projects/1449209702) or just the numeric ID. Links are saved on this browser and appear as playable embeds on each project page.</p>
        <form id="allProjectLinksForm" class="form-grid">
          ${PROJECTS.map(p => {
            const current = projectScratchId(p.id);
            return `<div class="form-field full">
              <label for="link-${esc(p.id)}">Project ${p.num}: ${esc(p.title)}</label>
              <input id="link-${esc(p.id)}" data-project-id="${esc(p.id)}" placeholder="https://scratch.mit.edu/projects/..." value="${current ? `https://scratch.mit.edu/projects/${current}` : ''}" />
            </div>`;
          }).join('')}
          <div class="form-field full modal-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-blue">Save All Links ✓</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('allProjectLinksForm').addEventListener('submit', e => {
    e.preventDefault();
    const links = { ...overrides };
    let count = 0;
    e.target.querySelectorAll('[data-project-id]').forEach(input => {
      const id = normalizeScratchId(input.value);
      if (id) { links[input.dataset.projectId] = id; count++; }
      else delete links[input.dataset.projectId];
    });
    saveProjectLinks(links);
    closeStudentModal();
    toast(`${count} project link(s) saved ✓`);
    render();
  });
}

function getModule(id) { return MODULES.find(m => m.id === id); }
function getProject(id) { return PROJECTS.find(p => p.id === id); }
function readLessons(id) { return progress.lessonsRead[id] || []; }
function quizBest(id) { return progress.quizBest[id] || 0; }
function quizPassed(id) { return !!progress.passed[id]; }
function moduleComplete(id) { return !!progress.modulesDone[id]; }
function projectComplete(id) { return !!progress.projectsDone[id]; }
function totalDone() {
  return MODULES.filter(m => moduleComplete(m.id)).length + PROJECTS.filter(p => projectComplete(p.id)).length;
}

function updateTopProgress() {
  const done = totalDone();
  const pct = Math.round((done / 20) * 100);
  const el = document.getElementById('topProgress');
  if (el) el.textContent = `${done}/20 done • ${pct}%`;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.nav === state.view));
}

function go(view, opts = {}) {
  state.view = view;
  if ('moduleId' in opts) state.moduleId = opts.moduleId;
  if ('lessonIdx' in opts) state.lessonIdx = opts.lessonIdx;
  if ('projectId' in opts) state.projectId = opts.projectId;
  render();
  if (view === 'myResults') refreshSheetData(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function refreshSheetData(force = false) {
  const key = currentIdentity();
  if (!key || key === 'n:' || !SHEETS_WEB_APP_URL) return;
  if (!force && state.sheetFetch.name === key && (state.sheetFetch.loading || state.sheetFetch.ok)) return;
  state.sheetFetch = { name: key, loading: true, ok: false, results: [], summary: null, message: '' };
  if (state.view === 'myResults') render();
  const data = login ? await fetchStudentProgress(login.username) : await fetchStudentData(student.name);
  state.sheetFetch = { name: key, loading: false, ok: data.ok, results: data.results || [], summary: data.summary || null, message: data.message || '' };
  if (state.view === 'myResults') render();
}

function blockHtml(text, extraClass = '') {
  if (!text) return '';
  return `<div class="scratch-block ${extraClass}">${esc(text)}</div>`;
}

function render() {
  updateTopProgress();
  switch (state.view) {
    case 'home': app.innerHTML = viewHome(); break;
    case 'modules': app.innerHTML = viewModules(); break;
    case 'module': app.innerHTML = viewModuleDetail(); break;
    case 'projects': app.innerHTML = viewProjects(); break;
    case 'project': app.innerHTML = viewProjectDetail(); break;
    case 'quiz': app.innerHTML = viewQuizHub(); break;
    case 'quizRun': app.innerHTML = viewQuizRun(); break;
    case 'quizResult': app.innerHTML = viewQuizResult(); break;
    case 'myResults': app.innerHTML = viewMyResults(); break;
    default: app.innerHTML = viewHome();
  }
}

function viewHome() {
  const done = totalDone();
  const passedCount = MODULES.filter(m => quizPassed(m.id)).length;
  return `
    <section class="hero">
      <div>
        <h1>Learn blocks, build games, <em>become a coder!</em> 🚀</h1>
        <p>10 bite-sized modules, 150 interactive quiz questions, and 10 real Scratch projects made for young coders.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-primary" data-nav="modules">Start Learning</button>
          <button class="btn btn-purple" data-nav="quiz">🏆 Take All Quizzes</button>
          ${login
            ? `<button class="btn btn-green" data-nav="myResults">🎓 ${esc(login.username)}</button><button class="btn btn-ghost" data-action="student-logout">Logout</button>`
            : `<button class="btn btn-green" data-action="student-login">🎓 Student Login</button>`}
        </div>
      </div>
      <div class="blocks-demo">
        ${blockHtml('when ⚑ clicked', 'hat')}
        ${blockHtml('move 10 steps', 'motion')}
        ${blockHtml('say Hello! for 2 seconds', 'looks')}
        <div class="stage-preview">
          <div class="stage-speech">Hello! 👋</div>
          <div class="stage-cat">🐱</div>
        </div>
      </div>
    </section>

    <div class="stats-row">
      <div class="stat"><b>${done}/20</b><span>Things completed</span></div>
      <div class="stat"><b>${passedCount}/10</b><span>Quizzes passed</span></div>
      <div class="stat"><b>150</b><span>Quiz questions</span></div>
      <div class="stat"><b>${progress.grandBest}/20</b><span>Grand Challenge best</span></div>
    </div>

    <div class="section-head">
      <div><h2>📚 Learn the blocks, step by step</h2><p>Every module has 5 lesson pages and a 15-question interactive quiz. Read the pages, pass the quiz, then mark the module complete!</p></div>
      <button class="btn btn-ghost btn-sm" data-nav="modules">See all modules →</button>
    </div>
    <div class="category-strip">
      ${CATEGORIES.map(c => `<span class="chip" style="border-color:${c.color}44;color:${c.color}">${esc(c.id)}</span>`).join('')}
    </div>
    <div class="grid grid-5">
      ${MODULES.map(m => `
        <div class="card module-card clickable" data-action="open-module" data-id="${m.id}">
          <div class="module-icon" style="background:${m.color}22">${m.icon}</div>
          <h3>Module ${MODULES.indexOf(m) + 1}</h3>
          <div class="small">${esc(m.title)}</div>
          <div>${statusBadge(m.id)}</div>
        </div>
      `).join('')}
    </div>

    <div class="section-head">
      <div><h2>🎮 Now build real games!</h2><p>Pick a project, follow the steps in Scratch, then try the Level Up challenge.</p></div>
      <button class="btn btn-ghost btn-sm" data-nav="projects">All projects →</button>
    </div>
    <div class="grid grid-3">
      ${PROJECTS.slice(0, 3).map(p => projectCardHtml(p)).join('')}
    </div>

    <div class="section-head">
      <div><h2>🏆 The Main Quiz Hub</h2><p>All 10 module quizzes plus a 20-question Grand Challenge in one place. Pick any quiz and play!</p></div>
      <button class="btn btn-blue btn-sm" data-nav="quiz">Go to Quiz Hub →</button>
    </div>
  `;
}

function statusBadge(id) {
  if (moduleComplete(id)) return '<span class="badge pass">✓ Completed</span>';
  if (quizBest(id) > 0) return `<span class="badge progress">Quiz: ${quizBest(id)}/15</span>`;
  return '<span class="badge none">Not attempted</span>';
}

function viewModules() {
  return `
    <div class="section-head">
      <div><h2>📚 Modules</h2><p>5 lesson pages + a 15-question interactive quiz for every Scratch topic.</p></div>
      <button class="btn btn-purple btn-sm" data-nav="quiz">🏆 All Quizzes</button>
    </div>
    <div class="progress-bar" style="margin-bottom:20px"><i style="width:${(MODULES.filter(m => moduleComplete(m.id)).length / MODULES.length) * 100}%"></i></div>
    <div class="grid grid-2">
      ${MODULES.map((m, i) => {
        const read = readLessons(m.id).length;
        return `
          <div class="card module-card">
            <div class="module-top">
              <div class="module-icon" style="background:${m.color}22">${m.icon}</div>
              <div>
                <div class="small" style="color:${m.color};font-weight:900">MODULE ${i + 1}</div>
                <h3>${esc(m.title)}</h3>
              </div>
            </div>
            <div class="small">${esc(m.blurb)}</div>
            <div class="meta-row">
              <span class="meta-pill">${read}/5 pages read</span>
              <span class="meta-pill">15 Questions</span>
              ${statusBadge(m.id)}
            </div>
            <div class="card-actions">
              <button class="btn btn-blue btn-sm" data-action="open-module" data-id="${m.id}">${read > 0 ? 'Continue module' : 'Start module'}</button>
              <button class="btn btn-ghost btn-sm" data-action="start-module-quiz" data-id="${m.id}">${quizBest(m.id) ? `Quiz: ${quizBest(m.id)}/15` : 'Take Quiz'}</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function viewModuleDetail() {
  const m = getModule(state.moduleId);
  if (!m) return viewModules();
  const idx = Math.min(Math.max(state.lessonIdx, 0), m.lessons.length - 1);
  const lesson = m.lessons[idx];
  const read = readLessons(m.id);
  const isRead = read.includes(idx);
  return `
    <div class="back-row breadcrumb"><button data-nav="modules">← All Modules</button> / Module ${MODULES.indexOf(m) + 1}: ${esc(m.title)}</div>
    <div class="detail-hero">
      <div class="module-icon" style="background:${m.color}22">${m.icon}</div>
      <div>
        <h2>Module ${MODULES.indexOf(m) + 1}: ${esc(m.title)}</h2>
        <p>${esc(m.blurb)}</p>
        <div class="meta-row" style="margin-top:8px">
          <span class="meta-pill">${read.length}/5 Pages read</span>
          <span class="meta-pill">15 Questions</span>
          ${statusBadge(m.id)}
        </div>
      </div>
      <div class="spacer"></div>
      <button class="btn ${moduleComplete(m.id) ? 'btn-ghost' : 'btn-green'}" data-action="toggle-module-done" data-id="${m.id}">
        ${moduleComplete(m.id) ? '✓ Module Completed' : 'Mark module complete'}
      </button>
    </div>

    <div class="card lesson-box">
      <div class="lesson-tabs">
        ${m.lessons.map((l, i) => `<button class="lesson-tab ${i === idx ? 'active' : ''} ${read.includes(i) ? 'read' : ''}" data-action="lesson" data-id="${m.id}" data-idx="${i}">Page ${i + 1}: ${esc(l.title.split(' ').slice(0, 2).join(' '))}</button>`).join('')}
      </div>
      <div class="lesson-content">
        <h3>${idx + 1}. ${esc(lesson.title)}</h3>
        ${lesson.body ? `<p>${esc(lesson.body)}</p>` : ''}
        ${lesson.bullets ? `<ul>${lesson.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        ${lesson.block ? `<div class="question-block">${blockHtml(lesson.block, 'motion')}</div>` : ''}
        ${lesson.tip ? `<div class="callout">💡 ${esc(lesson.tip)}</div>` : ''}
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn ${isRead ? 'btn-ghost' : 'btn-green'} btn-sm" data-action="mark-lesson" data-id="${m.id}" data-idx="${idx}">${isRead ? '✓ Page read' : 'Mark page as read'}</button>
          ${idx < m.lessons.length - 1 ? `<button class="btn btn-blue btn-sm" data-action="lesson" data-id="${m.id}" data-idx="${idx + 1}">Next page →</button>` : `<button class="btn btn-purple btn-sm" data-action="start-module-quiz" data-id="${m.id}" data-origin="module">Take the 15-question Quiz →</button>`}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:18px;display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <div class="module-icon" style="background:#fff4e5">🏆</div>
      <div><h3 style="margin:0 0 4px">Module Quiz — 15 Questions</h3>
        <p style="margin:0;color:var(--muted);font-weight:700">${quizBest(m.id) ? `Best score: ${quizBest(m.id)}/15 • Attempts: ${progress.quizAttempts[m.id] || 0}` : 'Not attempted yet — get 12/15 to pass and complete this module!'}</p>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-primary" data-action="start-module-quiz" data-id="${m.id}">${quizBest(m.id) ? 'Retake Quiz' : 'Start Quiz'}</button>
    </div>
  `;
}

function projectCardHtml(p) {
  return `
    <div class="card project-card clickable" data-action="open-project" data-id="${p.id}">
      <div class="project-num">Project ${p.num} ${projectComplete(p.id) ? '· ✓ Done' : ''}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="meta-row">
        <span class="badge ${p.level.toLowerCase()}">${p.level === 'Beginner' ? '🟢' : p.level === 'Intermediate' ? '🟡' : '🔴'} ${p.level}</span>
        <span class="meta-pill">⏱ ${p.time}</span>
        ${projectScratchId(p.id) ? '<span class="badge progress">▶ Example ready</span>' : ''}
      </div>
      <div class="card-actions">
        <button class="btn btn-blue btn-sm" data-action="open-project" data-id="${p.id}">Open Project</button>
        <button class="btn ${projectComplete(p.id) ? 'btn-ghost' : 'btn-green'} btn-sm" data-action="toggle-project-done" data-id="${p.id}">${projectComplete(p.id) ? '✓ Completed' : 'Mark done'}</button>
      </div>
    </div>
  `;
}

function projectsFiltered() {
  const q = state.projectSearch.trim().toLowerCase();
  return PROJECTS.filter(p =>
    (state.projectFilter === 'All' || p.level === state.projectFilter) &&
    (!q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );
}

function viewProjects() {
  return `
    <div class="section-head">
      <div><h2>🎮 Now build real games!</h2><p>Pick a project, follow the steps in Scratch, then try the Level Up challenge.</p></div>
      <button class="btn btn-purple btn-sm" data-nav="quiz">🏆 All Quizzes</button>
    </div>
    <div class="student-card">
      <div class="module-icon" style="background:#eaf3ff">▶</div>
      <div>
        <h3>${projectLinkCount()}/10 Example Projects Ready to Watch</h3>
        <p>Add your Scratch project links in project.js or directly here to embed playable games on each project page.</p>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-blue btn-sm" data-action="edit-all-project-links">🔗 Manage All Links</button>
    </div>
    <div class="search-row">
      <input class="search-input" id="projectSearch" type="search" placeholder="Search projects…" value="${esc(state.projectSearch)}" />
      <div class="category-strip" style="margin:0">
        ${['All', 'Beginner', 'Intermediate', 'Advanced'].map(f => `<button class="chip ${state.projectFilter === f ? 'active' : ''}" data-action="filter-projects" data-filter="${f}">${f}</button>`).join('')}
      </div>
    </div>
    <div id="projectsGrid" class="grid grid-2">${projectsFiltered().map(projectCardHtml).join('') || '<div class="card">No projects match your search. Try another word!</div>'}</div>
  `;
}

function viewProjectDetail() {
  const p = getProject(state.projectId);
  if (!p) return viewProjects();
  return `
    <div class="back-row breadcrumb"><button data-nav="projects">← All Projects</button> / Project ${p.num}: ${esc(p.title)}</div>
    <div class="detail-hero">
      <div class="module-icon" style="background:#fff4e5">🎮</div>
      <div>
        <div class="project-num">Project ${p.num}</div>
        <h2>${esc(p.title)}</h2>
        <p>${esc(p.desc)}</p>
        <div class="meta-row" style="margin-top:8px">
          <span class="badge ${p.level.toLowerCase()}">${p.level}</span>
          <span class="meta-pill">⏱ ${p.time}</span>
        </div>
      </div>
      <div class="spacer"></div>
      <button class="btn ${projectComplete(p.id) ? 'btn-ghost' : 'btn-green'}" data-action="toggle-project-done" data-id="${p.id}">
        ${projectComplete(p.id) ? '✓ Project Completed' : 'Mark project complete'}
      </button>
    </div>
    ${renderProjectEmbed(p)}
    <div class="grid grid-2" style="margin-top:20px">
      <div class="card">
        <h3 style="margin:0 0 14px">🛠 Build it step by step</h3>
        <ol class="step-list">${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>
      <div class="card" style="background:linear-gradient(135deg,#fff7e0,#f3f0ff)">
        <h3 style="margin:0 0 10px">🚀 Level Up Challenge</h3>
        <p style="color:#4a5870;font-weight:700">${esc(p.levelUp)}</p>
        <div style="margin-top:18px">
          <button class="btn btn-primary" data-action="toggle-project-done" data-id="${p.id}">${projectComplete(p.id) ? '✓ Completed — undo' : 'I built it! Mark done'}</button>
        </div>
      </div>
    </div>
  `;
}

function viewQuizHub() {
  const passed = MODULES.filter(m => quizPassed(m.id)).length;
  const accuracy = progress.totalAnswered ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;
  const savedResults = loadResults().filter(r => identityOf(r) === currentIdentity() || (login && identityOf(r) === `n:${studentKey(student)}`));
  const pendingCount = savedResults.filter(r => r.syncStatus !== 'sent').length;
  return `
    <div class="student-card">
      <div class="module-icon">🧒</div>
      <div>
        <h3>${student.name ? esc(student.name) : 'Add your student details'}</h3>
        <p>${student.name ? esc(student.email || 'Name saved • email is optional') + ' • ' + passed + '/10 modules completed' : 'You will be asked for your name (and optional email) before starting any quiz.'}</p>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-ghost btn-sm" data-action="edit-student">${student.name ? '✏ Edit Details' : 'Fill Details'}</button>
      ${login ? `<button class="btn btn-green btn-sm" data-nav="myResults">🎓 ${esc(login.username)}</button><button class="btn btn-ghost btn-sm" data-action="student-logout">Logout</button>` : ''}
      <button class="btn btn-purple btn-sm" data-nav="myResults">📋 My Results</button>
      ${savedResults.length ? `<button class="btn btn-green btn-sm" data-action="download-results">⬇ Download My Results</button>` : ''}
      ${SHEETS_WEB_APP_URL && pendingCount ? `<button class="btn btn-blue btn-sm" data-action="retry-sync">🔄 Sync ${pendingCount} Pending</button>` : ''}
    </div>
    <div class="quiz-hub-hero">
      <div>
        <h1>🏆 Quiz Hub — All Quizzes</h1>
        <p>Every module has a 15-question quiz. Pick one, answer instantly with feedback, and pass with 12/15 to complete the module. Or try the Grand Challenge mixing all 10 topics!</p>
      </div>
      <div class="hub-metrics">
        <div class="hub-metric"><b>${passed}/10</b><span>Quizzes passed</span></div>
        <div class="hub-metric"><b>${progress.totalAnswered}</b><span>Questions answered</span></div>
        <div class="hub-metric"><b>${accuracy}%</b><span>Accuracy</span></div>
      </div>
    </div>

    <div class="section-head"><div><h2>🎯 Grand Challenge — All Modules</h2><p>20 mixed questions, 2 from every module. Best score: ${progress.grandBest}/20</p></div></div>
    <div class="card grand-card">
      <div class="module-icon">🌟</div>
      <div>
        <h3>Mixed Master Quiz</h3>
        <p>20 questions • All 10 modules • Pass with 16/20</p>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-primary" data-action="start-grand-quiz">Start Challenge →</button>
    </div>

    <div class="section-head"><div><h2>📝 Module Quizzes</h2><p>15 questions each • Instant explanations • Retake as many times as you like</p></div></div>
    <div class="progress-bar blue" style="margin-bottom:18px"><i style="width:${(passed / MODULES.length) * 100}%"></i></div>
    <div class="grid grid-2">
      ${MODULES.map((m, i) => {
        const best = quizBest(m.id);
        return `
          <div class="card quiz-grid-card">
            <div class="module-top">
              <div class="module-icon" style="background:${m.color}22">${m.icon}</div>
              <div>
                <div class="small" style="color:${m.color};font-weight:900">QUIZ ${i + 1}</div>
                <h3>${esc(m.title)}</h3>
              </div>
            </div>
            <div class="score-line" style="margin:6px 0 8px">
              <span>${best ? `Best: ${best}/15` : 'Not attempted'} ${progress.quizAttempts[m.id] ? `· ${progress.quizAttempts[m.id]} attempt(s)` : ''}</span>
              ${quizPassed(m.id) ? '<span class="badge pass">✓ Passed</span>' : '<span class="badge none">Not passed</span>'}
            </div>
            <div class="progress-bar green"><i style="width:${(best / 15) * 100}%"></i></div>
            <div class="card-actions">
              <button class="btn btn-blue btn-sm" data-action="start-module-quiz" data-id="${m.id}">${best ? 'Retake Quiz' : 'Start Quiz'}</button>
              <button class="btn btn-ghost btn-sm" data-action="open-module" data-id="${m.id}">Review lessons</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function viewMyResults() {
  if (!student.name) {
    return `<div class="section-head"><div><h2>📋 My Results</h2><p>Your own quiz marks, completed modules, and submission history.</p></div></div>
      <div class="card"><h3 style="margin:0 0 6px">Add your details to see your results</h3><p style="margin:0;color:var(--muted);font-weight:700">Enter your name (and optional email) before starting a quiz.</p><button class="btn btn-primary btn-sm" style="margin-top:14px" data-action="edit-student">Fill Details</button></div>`;
  }
  const key = currentIdentity();
  const localRec = loadStudentRecords()[key] || {};
  const own_ = r => identityOf(r) === key || (login && identityOf(r) === `n:${studentKey(student)}`);
  const localResults = loadResults().filter(own_);
  const sheet = state.sheetFetch.name === key ? state.sheetFetch : { loading: false, ok: false, results: [], summary: null, message: '' };
  const byId = new Map();
  [...localResults, ...(sheet.ok ? sheet.results : [])].forEach(r => {
    const id = r['Submission ID'] || JSON.stringify(r);
    if (!byId.has(id)) byId.set(id, r);
    else if (r.syncStatus === 'sent' || sheet.ok) byId.set(id, { ...byId.get(id), ...r, syncStatus: 'sent' });
  });
  const results = Array.from(byId.values()).sort((a, b) => String(b['Submitted At (ISO)'] || '').localeCompare(String(a['Submitted At (ISO)'] || '')));
  const summary = { ...localRec, ...(sheet.ok && sheet.summary ? sheet.summary : {}) };
  const statuses = MODULES.map((m, i) => summary[`M${i + 1}: ${m.title}`] || (Array.isArray(summary.moduleStatuses) ? summary.moduleStatuses[i] : 'Not completed'));
  const completedCount = Number(summary['Modules Completed (Count)'] ?? summary.modulesCompleted ?? 0);
  const grandBest = Number(summary['Grand Challenge Best'] ?? summary.grandBest ?? 0);
  const last = summary['Last Submitted At'] ?? summary.lastSubmittedAt;
  const source = sheet.ok ? 'Google Sheet' : (sheet.loading ? 'Fetching…' : 'Local (this browser)');
  return `
    <div class="section-head">
      <div><h2>📋 My Results</h2><p>${esc(student.name)}${student.email ? ` · ${esc(student.email)}` : ''}</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-ghost btn-sm" data-action="refresh-my-results">↻ Refresh from Sheet</button>
        ${results.length ? `<button class="btn btn-green btn-sm" data-action="download-results">⬇ Download My Results</button>` : ''}
      </div>
    </div>
    <div class="card">
      <div class="module-top" style="margin-bottom:12px">
        <div class="module-icon" style="background:#eaf3ff">🧒</div>
        <div>
          <h3>${esc(student.name)} ${student.email ? `<span class="small" style="font-weight:700">· ${esc(student.email)}</span>` : ''}</h3>
          <div class="meta-row">
            <span class="badge pass">${completedCount}/10 modules completed</span>
            <span class="meta-pill">${results.length} submission(s)</span>
            <span class="meta-pill">Grand: ${grandBest}/20</span>
            <span class="meta-pill">Points: ${esc(summary['Points'] ?? 0)}</span>
            ${last ? `<span class="meta-pill">Last: ${esc(new Date(last).toLocaleString())}</span>` : ''}
            <span class="meta-pill">Source: ${esc(source)}</span>
          </div>
        </div>
      </div>
      <div class="progress-bar green" style="margin-bottom:12px"><i style="width:${(completedCount / 10) * 100}%"></i></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${MODULES.map((m, i) => `<span class="badge ${String(statuses[i]).startsWith('Completed') ? 'pass' : String(statuses[i]).startsWith('In progress') ? 'progress' : 'none'}" title="${esc(statuses[i] || '')}">M${i + 1}: ${String(statuses[i]).startsWith('Completed') ? '✓' : String(statuses[i]).startsWith('In progress') ? '◐' : '–'} ${esc(m.title)}</span>`).join('')}
      </div>
      ${sheet.message && !sheet.loading ? `<p style="margin:12px 0 0;color:var(--muted);font-weight:700">Sheet: ${esc(sheet.message)}</p>` : ''}
    </div>
    ${results.length ? `<div class="section-head"><div><h2>🧾 My Quiz Submissions</h2><p>${results.length} saved result(s) — marks, percentage and submission date/time.</p></div></div>
      <div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.88rem;font-weight:700">
        <thead><tr style="text-align:left;color:var(--muted);border-bottom:2px solid var(--line)">
          <th style="padding:8px">Quiz</th><th style="padding:8px">Marks</th><th style="padding:8px">%</th><th style="padding:8px">Result</th><th style="padding:8px">Date & Time</th><th style="padding:8px">Sync</th>
        </tr></thead><tbody>
          ${results.map(r => `<tr style="border-bottom:1px solid var(--line)">
            <td style="padding:8px">${esc(r['Quiz'])}</td>
            <td style="padding:8px">${esc(r['Marks'])}/${esc(r['Total Marks'])}</td>
            <td style="padding:8px">${esc(r['Percentage'])}</td>
            <td style="padding:8px"><span class="badge ${r['Result'] === 'Pass' ? 'pass' : 'none'}">${esc(r['Result'])}</span></td>
            <td style="padding:8px">${esc(r['Date'])} ${esc(r['Time'])}</td>
            <td style="padding:8px">${r.syncStatus === 'sent' || sheet.ok ? '✅ Sheet' : '📝 Local'}</td>
          </tr>`).join('')}
        </tbody></table></div>` : `<div class="card"><h3 style="margin:0 0 6px">${sheet.loading ? 'Loading your results…' : 'No quiz submissions yet'}</h3><p style="margin:0;color:var(--muted);font-weight:700">${sheet.loading ? 'Fetching from Google Sheet by your name.' : 'Take any quiz to see your results here.'}</p>${!sheet.loading ? `<button class="btn btn-primary btn-sm" style="margin-top:14px" data-nav="quiz">Go to Quiz Hub →</button>` : ''}</div>`}
    <div class="section-head" style="margin-top:24px"><div><h2>🔐 Admin</h2><p>Enter the admin password to view all students' results from the Google Sheet.</p></div></div>
    ${state.admin.unlocked ? viewAdminPanel() : `<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
      <div class="module-icon" style="background:#f2f0ff">🔒</div>
      <div><h3 style="margin:0 0 4px">All Students' Results</h3></div>
      <div class="spacer"></div>
      <button type="button" class="btn btn-purple btn-sm" data-action="admin-open" onclick="openAdminModal()">🔐 Admin Login</button>
    </div>`}
  `;
}

function viewAdminPanel() {
  const a = state.admin;
  return `
    <div class="card">
      <div class="module-top" style="margin-bottom:12px">
        <div class="module-icon" style="background:#eaf3ff">🗂️</div>
        <div>
          <h3>All Students — Summary</h3>
          <div class="meta-row"><span class="badge pass">${a.summaries.length} student(s)</span><span class="meta-pill">${a.results.length} submission(s)</span></div>
        </div>
        <div class="spacer"></div>
        <button class="btn btn-ghost btn-sm" data-action="admin-refresh">↻ Refresh</button>
        <button class="btn btn-green btn-sm" data-action="admin-download">⬇ All Results CSV</button>
        <button class="btn btn-ghost btn-sm" data-action="admin-lock">🔒 Lock</button>
      </div>
      ${a.message ? `<p style="color:var(--orange);font-weight:700">${esc(a.message)}</p>` : ''}
      ${a.loading ? `<p style="color:var(--muted);font-weight:700">Loading from Google Sheet…</p>` : ''}
      ${a.summaries.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap">
        ${a.summaries.map(s => {
          const statuses = MODULES.map((m, i) => s[`M${i + 1}: ${m.title}`] || 'Not completed');
          return `<div class="card" style="flex:1 1 280px;box-shadow:none;border:1px solid var(--line);padding:14px">
            <h3 style="margin:0 0 6px">${esc(s['Student Name'])} ${s['Email (Optional)'] ? `<span class="small" style="font-weight:700">· ${esc(s['Email (Optional)'])}</span>` : ''}</h3>
            <div class="meta-row" style="margin-bottom:8px">
              <span class="badge pass">${esc(s['Modules Completed (Count)'] || 0)}/10 modules</span>
              <span class="meta-pill">${esc(s['Total Submissions'] || 0)} submissions</span>
              <span class="meta-pill">Grand: ${esc(s['Grand Challenge Best'] || 0)}/20</span>
              <span class="meta-pill">Points: ${esc(s['Points'] || 0)}</span>
              ${s['Last Submitted At'] ? `<span class="meta-pill">Last: ${esc(new Date(s['Last Submitted At']).toLocaleString())}</span>` : ''}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${MODULES.map((m, i) => `<span class="badge ${String(statuses[i]).startsWith('Completed') ? 'pass' : String(statuses[i]).startsWith('In progress') ? 'progress' : 'none'}" title="${esc(statuses[i])}">M${i + 1}: ${String(statuses[i]).startsWith('Completed') ? '✓' : String(statuses[i]).startsWith('In progress') ? '◐' : '–'}</span>`).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>` : ''}
    </div>
    ${a.results.length ? `<div class="section-head"><div><h2>🧾 All Quiz Submissions</h2><p>${a.results.length} saved result(s) from the Google Sheet.</p></div></div>
      <div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.88rem;font-weight:700">
        <thead><tr style="text-align:left;color:var(--muted);border-bottom:2px solid var(--line)">
          <th style="padding:8px">Student</th><th style="padding:8px">Quiz</th><th style="padding:8px">Marks</th><th style="padding:8px">%</th><th style="padding:8px">Result</th><th style="padding:8px">Date & Time</th>
        </tr></thead><tbody>
          ${a.results.map(r => `<tr style="border-bottom:1px solid var(--line)">
            <td style="padding:8px">${esc(r['Student Name'])}${r['Email (Optional)'] ? `<br><span class="small">${esc(r['Email (Optional)'])}</span>` : ''}</td>
            <td style="padding:8px">${esc(r['Quiz'])}</td>
            <td style="padding:8px">${esc(r['Marks'])}/${esc(r['Total Marks'])}</td>
            <td style="padding:8px">${esc(r['Percentage'])}</td>
            <td style="padding:8px"><span class="badge ${r['Result'] === 'Pass' ? 'pass' : 'none'}">${esc(r['Result'])}</span></td>
            <td style="padding:8px">${esc(r['Date'])} ${esc(r['Time'])}</td>
          </tr>`).join('')}
        </tbody></table></div>` : ''}
  `;
}

function openAdminModal() {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Admin login">
        <h2>🔐 Admin Login</h2>
        <p>Enter the admin password to see all students' results.</p>
        <form id="adminForm" class="form-grid">
          <div class="form-field full"><label for="adminPass">Password</label><input id="adminPass" name="pass" type="password" required placeholder="Enter admin password" /></div>
          <div class="form-field full"><div class="form-error" id="adminError"></div></div>
          <div class="form-field full modal-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-purple">Unlock →</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById('adminForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pass = (e.target.elements && e.target.elements.pass ? e.target.elements.pass.value : e.target.pass.value);
    const data = await fetchAllStudentData(pass);
    if (!data.ok) {
      document.getElementById('adminError').textContent = data.message || 'Incorrect admin password.';
      return;
    }
    state.admin = { unlocked: true, loading: false, results: data.results, summaries: data.summaries, message: '' };
    closeStudentModal();
    toast('Admin access granted ✓');
    render();
  });
  document.getElementById('adminPass').focus();
}

async function reloadAdminData() {
  if (!state.admin.unlocked) return;
  state.admin.loading = true;
  render();
  const data = await fetchAllStudentData('admin@6294');
  state.admin = { unlocked: true, loading: false, results: data.results || [], summaries: data.summaries || [], message: data.ok ? '' : (data.message || 'Could not load Sheet data') };
  render();
}

function startModuleQuiz(id, origin = 'quiz') {
  const m = getModule(id);
  if (!m) return;
  state.quiz = {
    mode: 'module',
    moduleId: id,
    title: m.title,
    icon: m.icon,
    questions: m.questions.map(q => ({ ...q, moduleTitle: m.title }))
  };
  ensureStudent(() => beginQuiz(origin));
}

function startGrandQuiz() {
  const picked = [];
  MODULES.forEach(m => {
    const shuffled = [...m.questions].sort(() => Math.random() - 0.5);
    picked.push({ ...shuffled[0], moduleTitle: m.title });
    picked.push({ ...shuffled[1], moduleTitle: m.title });
  });
  state.quiz = {
    mode: 'grand',
    title: 'Grand Challenge — All Modules',
    icon: '🌟',
    questions: picked.sort(() => Math.random() - 0.5)
  };
  ensureStudent(() => beginQuiz('quiz'));
}

function ensureStudent(then) {
  openStudentModal(then);
}

function beginQuiz(origin) {
  state.quizOrigin = origin;
  state.quizIndex = 0;
  state.answers = new Array(state.quiz.questions.length).fill(null);
  state.locked = false;
  state.quizStartedAt = Date.now();
  go('quizRun');
}

function renderBlockChip(text) {
  if (!text) return '';
  return `<div class="scratch-block motion" style="display:inline-flex;margin:0 0 20px;font-size:.9rem">${esc(text)}</div>`;
}

function viewQuizRun() {
  const quiz = state.quiz;
  if (!quiz) return viewQuizHub();
  const total = quiz.questions.length;
  const q = quiz.questions[state.quizIndex];
  const selected = state.answers[state.quizIndex];
  const answered = state.answers.filter(a => a !== null).length;
  const correctSoFar = state.answers.reduce((n, a, i) => n + (a !== null && a === quiz.questions[i].a ? 1 : 0), 0);
  const pct = Math.round(((state.quizIndex + 1) / total) * 100);

  const optionsHtml = q.o.map((opt, i) => {
    let cls = '';
    if (state.locked) {
      if (i === q.a) cls = 'correct';
      else if (i === selected) cls = 'wrong';
    }
    return `<button class="option ${cls}" type="button" data-action="answer" data-idx="${i}" ${state.locked ? 'disabled' : ''}>
      <span class="letter">${'ABCD'[i]}</span><span>${esc(opt)}</span>
    </button>`;
  }).join('');

  const feedbackHtml = state.locked ? `
    <div class="feedback ${selected === q.a ? 'good' : 'bad'}">
      <strong>${selected === q.a ? '✅ Correct! Great job!' : `❌ Not quite — the answer is ${'ABCD'[q.a]}.`}</strong>
      ${esc(q.e)}
    </div>
    <div class="quiz-footer">
      <span class="key-hint">Press Enter to continue</span>
      <button class="btn btn-primary" data-action="next-question">${state.quizIndex === total - 1 ? 'See Results →' : 'Next Question →'}</button>
    </div>
  ` : `<div class="quiz-footer"><span class="key-hint">Tip: press A, B, C, D or 1–4 to answer</span><button class="btn btn-ghost btn-sm" data-action="exit-quiz">Exit Quiz</button></div>`;

  return `
    <div class="back-row breadcrumb"><button data-action="exit-quiz">← Back to Quiz Hub</button> / ${esc(quiz.title)}</div>
    <div class="quiz-shell">
      <div class="quiz-header">
        <div class="quiz-header-top">
          <h2>${quiz.icon} ${esc(quiz.title)}</h2>
          <div style="display:flex;gap:12px;align-items:center">
            <span class="quiz-counter">Question ${state.quizIndex + 1} / ${total}</span>
            <span class="badge pass">✓ ${correctSoFar}</span>
            <button class="btn btn-ghost btn-sm" data-action="exit-quiz">Exit</button>
          </div>
        </div>
        <div class="progress-bar blue"><i style="width:${pct}%"></i></div>
      </div>
      <div class="quiz-card">
        <span class="question-tag">${esc(q.moduleTitle || quiz.title)}</span>
        <p class="question-text">${esc(q.q)}</p>
        ${renderBlockChip(q.b)}
        <div class="options">${optionsHtml}</div>
        ${feedbackHtml}
      </div>
      <div style="text-align:center;color:var(--muted);font-weight:700;font-size:.84rem;margin-top:12px">${answered} of ${total} answered</div>
    </div>
  `;
}

function buildResultRow(quiz, score, total, passMark, passed) {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const secs = Math.max(0, Math.round((Date.now() - state.quizStartedAt) / 1000));
  const attempt = quiz.mode === 'module' ? (progress.quizAttempts[quiz.moduleId] || 0) + 1 : undefined;
  return {
    'Submission ID': `SC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    'Submitted At (ISO)': now.toISOString(),
    'Date': date,
    'Time': time,
    'Student Name': student.name || '',
    'Email (Optional)': student.email || '',
    'Quiz': quiz.title,
    'Mode': quiz.mode === 'grand' ? 'Grand Challenge (All Modules)' : 'Module Quiz',
    'Marks': score,
    'Total Marks': total,
    'Percentage': `${Math.round((score / total) * 100)}%`,
    'Result': passed ? 'Pass' : 'Fail',
    'Time Taken': `${Math.floor(secs / 60)}m ${secs % 60}s`,
    'Attempt No.': attempt === undefined ? '' : attempt,
    'Modules Completed (Count)': MODULES.filter(m => moduleComplete(m.id)).length,
    'Completed Modules': MODULES.filter(m => moduleComplete(m.id)).map(m => m.title).join('; ') || 'None',
    'Username': login ? login.username : '',
    'syncStatus': 'pending'
  };
}

async function finishQuiz() {
  const quiz = state.quiz;
  const total = quiz.questions.length;
  const score = state.answers.reduce((n, a, i) => n + (a === quiz.questions[i].a ? 1 : 0), 0);
  const passMark = Math.ceil(total * PASS_RATIO);
  const passed = score >= passMark;

  progress.totalAnswered += total;
  progress.totalCorrect += score;

  if (quiz.mode === 'module') {
    const id = quiz.moduleId;
    progress.quizAttempts[id] = (progress.quizAttempts[id] || 0) + 1;
    progress.quizBest[id] = Math.max(quizBest(id), score);
    if (passed) {
      progress.passed[id] = true;
      progress.modulesDone[id] = true;
    }
  } else if (score > progress.grandBest) {
    progress.grandBest = score;
  }
  saveProgress();
  const nowIso = new Date().toISOString();
  const records = loadStudentRecords();
  const recKey = currentIdentity();
  const prevRec = records[recKey] || {};
  records[recKey] = { ...prevRec, resultsCount: (prevRec.resultsCount || 0) + 1, lastSubmittedAt: nowIso };
  saveStudentRecords(records);
  recordStudentProgress();

  if (passed) confetti();
  state.quizResult = { score, total, passMark, passed };
  state.submitStatus = { status: 'sending', message: 'Saving your result to the Google Sheet…' };
  go('quizResult');

  const row = buildResultRow(quiz, score, total, passMark, passed);
  const outcome = await submitQuizResult(row, buildSummary());
  state.submitStatus = outcome;
  if (state.view === 'quizResult') render();
}

function viewQuizResult() {
  const quiz = state.quiz;
  const r = state.quizResult;
  if (!quiz || !r) return viewQuizHub();
  const pct = Math.round((r.score / r.total) * 100);
  const s = state.submitStatus;
  const statusHtml = s ? `<div class="submit-status ${s.status}">
    <span>${s.status === 'sent' ? '✅' : s.status === 'sending' ? '⏳' : '📝'}</span>
    <span>${esc(s.message)}</span>
    <span class="spacer"></span>
    ${s.status !== 'sent' && SHEETS_WEB_APP_URL ? `<button class="btn btn-ghost btn-sm" data-action="retry-sync">🔄 Retry</button>` : ''}
  </div>` : '';
  return `
    <div class="back-row breadcrumb"><button data-action="exit-quiz">← Back to Quiz Hub</button> / Results</div>
    <div class="quiz-shell">
      ${statusHtml}
      <div class="card result-card">
        <div class="result-emoji">${r.passed ? '🎉' : '💪'}</div>
        <p class="result-score ${r.passed ? 'pass' : ''}">${r.score} / ${r.total}</p>
        <h2>${r.passed ? 'You passed!' : 'Keep practicing — you can try again!'}</h2>
        <p>${r.passed
          ? (quiz.mode === 'module' ? 'Module marked complete! Nice work, coder.' : 'You conquered the Grand Challenge across all 10 modules!')
          : `You need ${r.passMark}/${r.total} to pass. Review the answers below and give it another shot!`}</p>
        <div style="max-width:340px;margin:0 auto 22px" class="progress-bar ${r.passed ? 'green' : ''}"><i style="width:${pct}%"></i></div>
        <div class="result-actions">
          <button class="btn btn-primary" data-action="retry-quiz">🔁 Retake Quiz</button>
          <button class="btn btn-ghost" data-action="exit-quiz">🏆 Quiz Hub</button>
          ${quiz.mode === 'module' ? `<button class="btn btn-blue" data-action="open-module" data-id="${quiz.moduleId}">📚 Module Lessons</button>` : ''}
        </div>
      </div>
      <div class="card" style="margin-top:18px">
        <h3 style="margin:0 0 6px">📋 Answer Review</h3>
        <p style="margin:0;color:var(--muted);font-weight:700">See every question, your answer, and why the correct one works.</p>
        <div class="review-list">
          ${quiz.questions.map((q, i) => {
            const yours = state.answers[i];
            const ok = yours === q.a;
            return `<div class="review-item ${ok ? 'ok' : 'no'}">
              <div class="review-q">${i + 1}. ${esc(q.q)}</div>
              <div class="review-a">Your answer: <span class="${ok ? 'right' : 'yours-wrong'}">${yours === null ? 'Skipped' : esc(q.o[yours])}</span>${ok ? '' : ` · Correct: <span class="right">${esc(q.o[q.a])}</span>`}</div>
              <div class="review-exp">💡 ${esc(q.e)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function answerQuestion(idx) {
  if (state.view !== 'quizRun' || state.locked) return;
  const q = state.quiz.questions[state.quizIndex];
  state.answers[state.quizIndex] = idx;
  state.locked = true;
  render();
}

function nextQuestion() {
  if (!state.locked) return;
  if (state.quizIndex < state.quiz.questions.length - 1) {
    state.quizIndex++;
    state.locked = false;
    render();
  } else {
    finishQuiz();
  }
}

document.addEventListener('click', async e => {
  const nav = e.target.closest('[data-nav]');
  if (nav) { go(nav.dataset.nav); return; }

  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const id = el.dataset.id;

  switch (action) {
    case 'open-module': go('module', { moduleId: id, lessonIdx: 0 }); break;
    case 'lesson': go('module', { moduleId: id, lessonIdx: Number(el.dataset.idx) }); break;
    case 'mark-lesson': {
      const list = readLessons(id);
      const idx = Number(el.dataset.idx);
      if (!list.includes(idx)) { list.push(idx); progress.lessonsRead[id] = list; saveProgress(); toast('Page marked as read ✓'); render(); }
      break;
    }
    case 'toggle-module-done': {
      progress.modulesDone[id] = !progress.modulesDone[id];
      saveProgress();
      toast(progress.modulesDone[id] ? 'Module completed! 🎉' : 'Module marked as not completed');
      render();
      break;
    }
    case 'open-project': go('project', { projectId: id }); break;
    case 'toggle-project-done': {
      progress.projectsDone[id] = !progress.projectsDone[id];
      saveProgress();
      toast(progress.projectsDone[id] ? 'Project completed! 🚀' : 'Project marked as not completed');
      render();
      break;
    }
    case 'filter-projects': state.projectFilter = el.dataset.filter; render(); break;
    case 'start-module-quiz': startModuleQuiz(id, el.dataset.origin || 'quiz'); break;
    case 'start-grand-quiz': startGrandQuiz(); break;
    case 'answer': answerQuestion(Number(el.dataset.idx)); break;
    case 'next-question': nextQuestion(); break;
    case 'retry-quiz': beginQuiz(state.quizOrigin); break;
    case 'exit-quiz': go(state.quiz.mode === 'module' ? state.quizOrigin : 'quiz'); break;
    case 'edit-student': openStudentModal(); break;
    case 'edit-project-link': openProjectLinkModal(id); break;
    case 'edit-all-project-links': openAllProjectLinksModal(); break;
    case 'remove-project-link': {
      const links = loadProjectLinks();
      delete links[id];
      saveProjectLinks(links);
      closeStudentModal();
      toast('Link removed');
      render();
      break;
    }
    case 'close-modal': closeStudentModal(); break;
    case 'close-modal-bg': if (e.target === el) closeStudentModal(); break;
    case 'student-login': openStudentLoginModal(); break;
    case 'student-logout': studentLogout(); break;
    case 'download-results': if (downloadResultsCsv([currentIdentity(), ...(login ? [`n:${studentKey(student)}`] : [])])) toast('Your results CSV downloaded ⬇'); break;
    case 'refresh-my-results': await refreshSheetData(true); toast('Results refreshed from Sheet'); break;
    case 'admin-open': try { openAdminModal(); } catch (err) { console.error(err); toast('Could not open Admin Login: ' + err.message); } break;
    case 'admin-lock': state.admin = { unlocked: false, loading: false, results: [], summaries: [], message: '' }; render(); break;
    case 'admin-refresh': await reloadAdminData(); break;
    case 'admin-download': {
      const headers = state.admin.results.length ? Object.keys(state.admin.results[0]) : [];
      if (headers.length) {
        downloadCsv(headers, state.admin.results.map(r => headers.map(h => r[h] ?? '')), 'scratch-all-results.csv');
        toast('All results CSV downloaded ⬇');
      }
      break;
    }
    case 'retry-sync': {
      const outcome = await retryPendingResults(buildSummaryForRow);
      toast(outcome.message);
      if (state.view === 'quizResult') state.submitStatus = { status: outcome.sent ? 'sent' : 'failed', message: outcome.message };
      render();
      break;
    }
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'projectSearch') {
    state.projectSearch = e.target.value;
    const grid = document.getElementById('projectsGrid');
    if (grid) grid.innerHTML = projectsFiltered().map(projectCardHtml).join('') || '<div class="card">No projects match your search. Try another word!</div>';
  }
});

document.addEventListener('keydown', e => {
  if (state.view !== 'quizRun') return;
  if (state.locked && e.key === 'Enter') { e.preventDefault(); nextQuestion(); return; }
  if (state.locked) return;
  const key = e.key.toUpperCase();
  const map = { A: 0, B: 1, C: 2, D: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
  if (key in map) { e.preventDefault(); answerQuestion(map[key]); }
});

if (student.name) recordStudentProgress();
render();
