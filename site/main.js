import { works, graveyard } from './data.js';
import { renderWork, renderGrave, statusFromWidget, statusLabel } from './lib.js';

const WIDGET_URL = 'https://discord.com/api/guilds/1579210768002318346/widget.json';
const BOT_NAME = 'Safety Inspector';
const REFRESH_MS = 60_000;
const TIMEOUT_MS = 8_000;

document.getElementById('works').innerHTML = works.map(renderWork).join('');
document.getElementById('graveyard').innerHTML = graveyard.map(renderGrave).join('');

async function fetchStatus() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(WIDGET_URL, { signal: ctrl.signal, credentials: 'omit' });
    if (!res.ok) return 'unknown';
    return statusFromWidget(await res.json(), BOT_NAME);
  } catch {
    return 'unknown';
  } finally {
    clearTimeout(timer);
  }
}

async function updateStatus() {
  const status = await fetchStatus();
  for (const el of document.querySelectorAll('[data-status]')) {
    el.textContent = statusLabel(status);
    el.className = `status ${status}`;
  }
}

updateStatus();
setInterval(updateStatus, REFRESH_MS);
