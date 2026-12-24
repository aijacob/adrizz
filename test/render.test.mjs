// Renders real ads. The second half proves that each check can fail.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url)), dir = mkdtempSync(path.join(os.tmpdir(), 'adrizz-test-'));
test.after(() => rmSync(dir, { recursive: true, force: true }));
const run = (...a) => { const r = spawnSync(process.execPath, [path.join(root, 'render.mjs'), ...a, '--out', dir], { encoding: 'utf8' }); return { code: r.status, text: r.stdout + r.stderr }; };
const en = id => JSON.parse(readFileSync(path.join(root, 'copy/en.json'), 'utf8'))[id];
const brief = (style, change, more = {}) => { const f = path.join(dir, 'brief.json'); writeFileSync(f, JSON.stringify({ style, ...more, en: { ...en(style), ...change } })); return f; };
const png = f => { const b = readFileSync(path.join(dir, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

test('all ten styles pass in English and Arabic, at both sizes', () => {
  const r = run('--lang', 'en,ar'); assert.equal(r.code, 0, r.text);
  assert.deepEqual(png('swiss-dial.en.feed.png'), [1080, 1350]); assert.deepEqual(png('front-page.ar.story.png'), [1080, 1920]);
});
test('your own picture works in every style that takes one', () => {
  writeFileSync(path.join(dir, 'box.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect x="40" y="40" width="220" height="320" fill="#444"/><rect x="40" y="40" width="110" height="320" fill="#bbb"/></svg>');
  for (const id of ['y2k-chrome', 'loud-block', 'ramadan-night', 'plant-chat', 'riso-fruit', 'exploded-blueprint', 'front-page', 'till-receipt']) { const r = run('--brief', brief(id, {}, { art: 'box.svg' })); assert.equal(r.code, 0, id + '\n' + r.text); }
});
test('a picture stands on the floor, whatever empty space surrounds it', async () => {
  const { default: sharp } = await import('sharp');
  writeFileSync(path.join(dir, 'wide.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700"><rect x="100" y="150" width="400" height="200" fill="#123456"/></svg>');
  const r = run('--brief', brief('plant-chat', {}, { art: 'wide.svg' }), '--size', 'feed'); assert.equal(r.code, 0, r.text);
  const at = async top => [...(await sharp(path.join(dir, 'plant-chat.en.feed.png')).extract({ left: 845, top, width: 1, height: 1 }).removeAlpha().raw().toBuffer())];
  assert.deepEqual(await at(1255), [18, 52, 86]); assert.notDeepEqual(await at(1040), [18, 52, 86]);
});
test('--scale 2 doubles the pixels', () => { assert.equal(run('--style', 'swiss-dial', '--lang', 'en', '--size', 'feed', '--scale', '2').code, 0); assert.deepEqual(png('swiss-dial.en.feed.png'), [2160, 2700]); });

const fails = (name, file, say) => test(`catches ${name}`, () => { const r = run('--brief', file(), '--size', 'feed'); assert.equal(r.code, 1, r.text); assert.match(r.text, say); });
fails('a headline that cannot fit', () => brief('swiss-dial', { headline: 'Incomprehensibilities notwithstanding circumstances\nThen stop.' }), /too long for its space/);
fails('a button shrunk until nobody can read it', () => brief('y2k-chrome', { cta: 'Pre-order today from our online store or in person' }), /too small to read|too long/);
fails('chat bubbles running into the plant', () => brief('plant-chat', { chat: Array(5).fill(['in', 'A long message that keeps going and going until it wraps onto a second line']) }), /runs into the picture|overlaps/);
fails('a letter the typeface lacks', () => brief('swiss-dial', { body: 'Made for \u16A0 runes.' }), /missing from the typeface/);
fails('far more copy than the page can hold', () => brief('front-page', { body: 'Neighbours report no scrolling after midnight. '.repeat(14) }), /more copy than|too small|too long|overlaps/);

const stops = (name, args, say) => test(`stops with a clear message: ${name}`, () => { const r = run(...args); assert.equal(r.code, 2, r.text); assert.match(r.text, say); assert.ok(!/\n\s+at /.test(r.text), 'no stack trace'); });
stops('unknown style', ['--style', 'nope'], /Unknown style "nope"/);
stops('unknown language', ['--lang', 'xx'], /Unknown language "xx"/);
stops('unknown size', ['--size', 'square'], /Unknown size "square"/);
stops('misspelt option', ['--langs', 'en'], /langs/);
stops('missing brief', ['--brief', 'no-such-file.json'], /Cannot read the brief/);
test('copy is never treated as markup', () => { const r = run('--brief', brief('swiss-dial', { body: '<img src=x onerror=alert(1)> & "ok"' }), '--size', 'feed'); assert.ok(r.code < 2 && !/script error/.test(r.text), r.text); assert.ok(existsSync(path.join(dir, 'swiss-dial.en.feed.png'))); });
