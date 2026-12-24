import { LANGS } from './langs.mjs';
const text = v => typeof v === 'string' && v.trim() !== '';
const list = (v, n, ok) => Array.isArray(v) && v.length >= n[0] && v.length <= n[1] && v.every(ok);
const pair = v => Array.isArray(v) && v.length === 2 && v.every(text);
const TYPES = {
  text: [text, 'some text'],
  minutes: [v => Number.isFinite(v) && v > 0 && v <= 60, 'a number from 1 to 60'],
  rows: [v => list(v, [2, 6], pair), '2 to 6 pairs like ["Chopping", "6 min"]'],
  pair: [pair, 'two texts like ["Total", "22 min"]'],
  chat: [v => list(v, [2, 5], m => pair(m) && ['in', 'out'].includes(m[0])), '2 to 5 messages like ["in", "Hi."] or ["out", "Hello"]'],
  parts: [v => list(v, [6, 6], text), 'exactly 6 part names, top to bottom'],
  labels: [v => list(v, [2, 6], text), '2 to 6 labels, top to bottom'],
  side: [v => list(v, [3, 3], text), 'exactly 3 texts: a side headline, a line under it, a footer line']
};
const EMOJI = /\p{Extended_Pictographic}/u;
const flat = v => Array.isArray(v) ? v.flatMap(flat) : [v];

// Returns a list of plain-language problems; an empty list means the copy can be rendered
export function problems(style, copy, { art = false } = {}) {
  if (!copy || typeof copy !== 'object' || Array.isArray(copy)) return ['the copy must be an object of fields'];
  const want = { ...style.meta.fields, ...(art && style.meta.artFields) }, out = [];
  for (const [k, kind] of Object.entries(want)) {
    const optional = kind.endsWith('?'), [ok, say] = TYPES[kind.replace('?', '')];
    if (copy[k] === undefined) { if (!optional) out.push(`"${k}" is missing: it should be ${say}`); }
    else if (!ok(copy[k])) out.push(`"${k}" should be ${say}`);
  }
  for (const k of Object.keys(copy)) if (!want[k]) out.push(`"${k}" is not a field of this style (it uses ${Object.keys(want).join(', ')})`);
  for (const [k, v] of Object.entries(copy)) if (flat(v).some(s => typeof s === 'string' && EMOJI.test(s))) out.push(`"${k}" contains an emoji, which the bundled typefaces cannot draw`);
  return out;
}

export function readBrief(json, styles) {
  let b; try { b = JSON.parse(json.replace(/^\uFEFF/, '')); } catch (e) { throw new Error(`The brief is not valid JSON: ${e.message}`); }
  const { style, art, ...copy } = b;
  if (style && !styles[style]) throw new Error(`The brief asks for style "${style}". Styles: ${Object.keys(styles).join(', ')}`);
  const odd = Object.keys(copy).filter(k => !LANGS[k]);
  if (odd.length) throw new Error(`The brief has "${odd.join('", "')}", which is not a language code. Copy goes under a code such as "en" or "ar".`);
  if (!Object.keys(copy).length) throw new Error('The brief has no copy. Add a block such as "en": { ... }');
  return { style, art, copy };
}
