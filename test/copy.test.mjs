// Fast checks that need no browser: every language is complete, well formed and has its typefaces
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { LANGS, METRICS } from '../lib/langs.mjs';
import { VERSIONS } from '../lib/fonts.mjs';
import { problems, readBrief } from '../lib/brief.mjs';

const root = new URL('..', import.meta.url), styles = {};
for (const f of readdirSync(new URL('styles/', root)).filter(f => f.endsWith('.mjs'))) styles[f.slice(0, -4)] = await import(new URL('styles/' + f, root));
const copy = l => JSON.parse(readFileSync(new URL(`copy/${l}.json`, root), 'utf8'));

test('every language has a copy file, and every copy file a language', () => {
  assert.deepEqual(readdirSync(new URL('copy/', root)).map(f => f.slice(0, -5)).sort(), Object.keys(LANGS).sort());
});
for (const l of Object.keys(LANGS)) test(`${LANGS[l].english}: complete copy, no em dashes, a face for every role`, () => {
  assert.ok(METRICS[LANGS[l].script], 'script has metrics');
  const c = copy(l); assert.deepEqual(Object.keys(c).sort(), Object.keys(styles).sort());
  for (const [id, s] of Object.entries(styles)) {
    assert.deepEqual(problems(s, c[id]), [], id);
    assert.ok(!JSON.stringify(c[id]).includes('\u2014'), `${id} has an em dash`);
    for (const [role, by] of Object.entries(s.faces)) { const spec = by[l] || by[LANGS[l].script]; assert.ok(spec, `${id} ${role}`); assert.ok(VERSIONS[spec.split(':')[0]], `${spec} is pinned`); }
  }
});
test('prices, dates and quantities agree in every language', () => {
  // Offers must not change in translation. Times are left out, because 5 pm is 17:00 in half of these.
  const digits = v => [...JSON.stringify(v).normalize('NFKC')].map(ch => { if (!/\p{Nd}/u.test(ch)) return ch; let z = ch.codePointAt(0); while (/\p{Nd}/u.test(String.fromCodePoint(z - 1)) && ch.codePointAt(0) - z < 9) z--; return ch.codePointAt(0) - z; }).join('').replace(/(\d)[\s.,٬](?=\d{3}(?!\d))/g, '$1');
  const must = [['swiss-dial', 'headline', '25'], ['swiss-dial', 'note', '189'], ['y2k-chrome', 'body', '40'], ['y2k-chrome', 'cta', '15'], ['loud-block', 'doc', '3200'], ['ramadan-night', 'cta', '95'], ['front-page', 'cta', '100']];
  for (const l of Object.keys(LANGS)) { const c = copy(l); for (const [id, k, n] of must) assert.ok(digits(c[id][k]).includes(n), `${l} ${id}.${k} should say ${n}`); }
});
test('problems are explained in plain words', () => {
  const s = styles['till-receipt'], good = copy('en')['till-receipt'];
  assert.match(problems(s, { ...good, items: undefined })[0], /"items" is missing/);
  assert.match(problems(s, { ...good, headlne: 'x' })[0], /"headlne" is not a field/);
  assert.match(problems(s, { ...good, body: 'Hot \u{1F525}' })[0], /emoji/);
  assert.match(problems(styles['swiss-dial'], { ...copy('en')['swiss-dial'], minutes: 90 })[0], /1 to 60/);
});
test('a brief is read carefully', () => {
  assert.throws(() => readBrief('{', styles), /not valid JSON/);
  assert.throws(() => readBrief('{"headline":"x"}', styles), /not a language code/);
  assert.throws(() => readBrief('{"style":"nope","en":{}}', styles), /asks for style "nope"/);
  assert.equal(readBrief('\uFEFF{"style":"swiss-dial","en":{}}', styles).style, 'swiss-dial');
});
