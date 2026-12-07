import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, statusFromWidget, statusLabel, renderWork, renderGrave } from '../site/lib.js';

const BOT = 'Safety Inspector';

test('escapeHtml escapes the five HTML-special characters', () => {
  assert.equal(escapeHtml('<a href="x">&\''), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
});

test('statusFromWidget: bot among members is online', () => {
  assert.equal(statusFromWidget({ members: [{ username: BOT, status: 'online' }] }, BOT), 'online');
});

test('statusFromWidget: bot absent is offline', () => {
  assert.equal(statusFromWidget({ members: [] }, BOT), 'offline');
  assert.equal(statusFromWidget({ members: [{ username: 'someone' }] }, BOT), 'offline');
});

test('statusFromWidget: unusable input is unknown', () => {
  assert.equal(statusFromWidget(null, BOT), 'unknown');
  assert.equal(statusFromWidget({ message: 'Widget Disabled', code: 50004 }, BOT), 'unknown');
  assert.equal(statusFromWidget('garbage', BOT), 'unknown');
  assert.equal(statusFromWidget({ members: 'x' }, BOT), 'unknown');
});

test('statusLabel maps statuses to labels', () => {
  assert.equal(statusLabel('online'), '[ONLINE]');
  assert.equal(statusLabel('offline'), '[OFFLINE]');
  assert.equal(statusLabel('unknown'), '[STATUS UNKNOWN]');
});

test('renderWork escapes text and renders a null link as plain text', () => {
  const html = renderWork({ name: 'x<y', description: 'd', links: [{ label: 'soon', href: null }] });
  assert.match(html, /x&lt;y/);
  assert.match(html, /soon/);
  assert.doesNotMatch(html, /<a[ >]/);
});

test('renderWork renders a real link as an anchor', () => {
  const html = renderWork({ name: 'n', description: 'd', links: [{ label: 'go', href: 'https://a.b' }] });
  assert.match(html, /href="https:\/\/a\.b"/);
});

test('renderWork adds a status placeholder only when asked', () => {
  assert.match(renderWork({ name: 'n', description: 'd', links: [], status: true }), /data-status/);
  assert.doesNotMatch(renderWork({ name: 'n', description: 'd', links: [] }), /data-status/);
});

test('renderGrave shows a cross and escapes the epitaph', () => {
  const html = renderGrave({ name: 'n', epitaph: 'e&f' });
  assert.match(html, /✝/);
  assert.match(html, /e&amp;f/);
});
