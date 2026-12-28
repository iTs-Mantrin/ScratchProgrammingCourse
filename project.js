const SCRATCH_PROJECT_LINKS = {
  'moving-car': '',
  'catching-game': '',
  'soccer': 'https://scratch.mit.edu/projects/1449209702',
  'flappy-bird': 'https://scratch.mit.edu/projects/1438069675',
  'rocket-blaster': 'https://scratch.mit.edu/projects/1451703933',
  'ping-pong': '',
  'jumping-bird': '',
  'geometry-dash': '',
  'virtual-pet': '',
  'maze-game': ''
};

const PROJECT_LINKS_KEY = 'scratch_course_project_links_v1';

function normalizeScratchId(input) {
  const value = String(input || '').trim();
  if (!value) return '';
  const fromUrl = value.match(/scratch\.mit\.edu\/projects\/(\d+)/i);
  if (fromUrl) return fromUrl[1];
  if (/^\d+$/.test(value)) return value;
  return '';
}

function scratchEmbedUrl(id) {
  return id ? `https://scratch.mit.edu/projects/${id}/embed` : '';
}

function scratchPageUrl(id) {
  return id ? `https://scratch.mit.edu/projects/${id}` : '';
}

function loadProjectLinks() {
  try {
    return JSON.parse(localStorage.getItem(PROJECT_LINKS_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveProjectLinks(links) {
  localStorage.setItem(PROJECT_LINKS_KEY, JSON.stringify(links));
}

function projectScratchId(id) {
  const links = loadProjectLinks();
  return normalizeScratchId(links[id] !== undefined ? links[id] : (SCRATCH_PROJECT_LINKS[id] || ''));
}

function projectLinkCount() {
  return PROJECTS.filter(p => projectScratchId(p.id)).length;
}

function renderProjectEmbed(p) {
  const scratchId = projectScratchId(p.id);
  const frame = scratchId ? `
    <div class="embed-frame-wrap">
      <iframe
        src="${scratchEmbedUrl(scratchId)}"
        title="${esc(p.title)} — Scratch project"
        allowtransparency="true"
        allowfullscreen
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>
    <div class="embed-actions">
      <a class="btn btn-blue btn-sm" href="${scratchPageUrl(scratchId)}" target="_blank" rel="noopener noreferrer">Open in Scratch ↗</a>
      <button class="btn btn-ghost btn-sm" data-action="edit-project-link" data-id="${esc(p.id)}">🔗 Change Link</button>
    </div>
    <div class="embed-note">If the player does not load inside this page, use "Open in Scratch ↗" above.</div>
  ` : `
    <div class="embed-frame-wrap">
      <div class="embed-placeholder">
        <div class="big">🧩</div>
        <h4>Example project link not added yet</h4>
        <p>Paste this project's Scratch URL or ID to watch and play the finished example right here.</p>
        <button class="btn btn-primary btn-sm" data-action="edit-project-link" data-id="${esc(p.id)}">➕ Add Scratch Link</button>
      </div>
    </div>
  `;
  return `
    <div class="embed-card">
      <div class="embed-head">
        <div class="module-icon" style="background:#eaf3ff">▶</div>
        <div>
          <h3>Watch the Example Project</h3>
          <p>${scratchId ? `Scratch project #${scratchId} • click the green flag to play` : 'Add a Scratch project link to watch the finished game'}</p>
        </div>
        ${scratchId ? `<div class="spacer"></div><button class="btn btn-ghost btn-sm" data-action="edit-project-link" data-id="${esc(p.id)}">🔗 Change Link</button>` : ''}
      </div>
      ${frame}
    </div>
  `;
}
