// Pure helpers: no DOM, no network. Tested with `npm test`.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Decide the bot's status from Discord's widget.json. Never throws. */
export function statusFromWidget(json, botName) {
  if (!json || typeof json !== 'object' || !Array.isArray(json.members)) return 'unknown';
  return json.members.some((m) => m && m.username === botName) ? 'online' : 'offline';
}

const LABELS = { online: '[ONLINE]', offline: '[OFFLINE]', unknown: '[STATUS UNKNOWN]' };

export function statusLabel(status) {
  return LABELS[status] ?? LABELS.unknown;
}

function renderLink({ label, href }) {
  const text = `[${escapeHtml(label)}]`;
  return href
    ? `<a href="${escapeHtml(href)}" rel="noopener">${text}</a>`
    : `<span class="muted">${text}</span>`;
}

export function renderWork(w) {
  const status = w.status ? ' <span class="status unknown" data-status>[STATUS UNKNOWN]</span>' : '';
  const links = (w.links ?? []).map(renderLink).join(' ');
  return (
    `<article class="work">` +
    `<div class="work-name">▶ ${escapeHtml(w.name)}${status}</div>` +
    `<p>${escapeHtml(w.description)}</p>` +
    (links ? `<div class="links">${links}</div>` : '') +
    `</article>`
  );
}

export function renderGrave(g) {
  return `<li><span class="cross">✝</span> <span class="grave-name">${escapeHtml(g.name)}</span> <span class="muted">— ${escapeHtml(g.epitaph)}</span></li>`;
}
