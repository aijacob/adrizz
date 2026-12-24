#!/usr/bin/env node
import { readdirSync, readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';
import { fetchFonts, font } from './lib/fonts.mjs';
import { problems, readBrief } from './lib/brief.mjs';
import { addInk, fitPage, checkPage, checkContrast } from './lib/page.mjs';
import { LANGS, METRICS } from './lib/langs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
// st, sb: where the layout starts and ends. safe: where copy may not go. Stories keep 14% clear at both ends.
const SIZES = {
  feed: { w: 1080, h: 1350, st: 64, sb: 64, safe: { top: 24, bottom: 24, side: 40 } },
  story: { w: 1080, h: 1920, st: 270, sb: 350, safe: { top: 262, bottom: 269, side: 56 } }
};
const HELP = `Usage: node render.mjs [options]

  --brief FILE    your ad as JSON (see SKILL.md). Without it, the demo ads are rendered
  --style IDS     one or more styles, comma separated
  --lang CODES    one or more languages, comma separated (en,ar,ml)
  --size SIZES    feed (1080x1350), story (1080x1920), or both
  --art FILE      your product picture (.svg, .png, .webp or .jpg), for styles that take one
  --out FOLDER    where the images go (default: out)
  --scale N       pixel density, 1 to 3 (default: 1)
  --jobs N        how many ads to render at once (default: 4)
  --list          list the styles, their fields and the languages
  --help          show this

Exit code: 0 when every ad passed its checks, 1 when one did not, 2 when nothing could be rendered.`;
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

async function main() {
  const o = parseArgs({ options: { ...Object.fromEntries(['brief', 'style', 'lang', 'size', 'art', 'out', 'scale', 'jobs'].map(k => [k, { type: 'string' }])), list: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } }).values;
  if (o.help) return console.log(HELP), 0;
  const styles = {};
  for (const f of readdirSync(path.join(here, 'styles')).filter(f => f.endsWith('.mjs')).sort()) styles[f.slice(0, -4)] = await import(pathToFileURL(path.join(here, 'styles', f)));
  if (o.list) {
    for (const [id, { meta: m }] of Object.entries(styles)) console.log(`${id}\n  ${m.look}\n  Good for: ${m.suits}\n  Fields: ${Object.entries(m.fields).map(([k, v]) => `${k} (${v.replace('?', ', optional')})`).join(', ')}\n  Your own picture: ${m.art || 'not used'}\n`);
    console.log('Languages: ' + Object.entries(LANGS).map(([k, l]) => `${k} ${l.english}`).join(', ')); return 0;
  }
  const choose = (name, value, all, fallback = all) => { if (value === undefined) return fallback; const v = value.split(',').map(s => s.trim()).filter(Boolean), bad = v.filter(x => !all.includes(x)); if (bad.length || !v.length) throw new Error(`Unknown ${name} "${bad.join(', ')}". Choose from: ${all.join(', ')}`); return v; };
  const num = (name, value, d, lo, hi) => { const n = value === undefined ? d : Number(value); if (!(n >= lo && n <= hi)) throw new Error(`--${name} takes a number from ${lo} to ${hi}`); return n; };
  const file = (f, what) => { try { return readFileSync(f); } catch { throw new Error(`Cannot read the ${what}: ${f}`); } };

  const brief = o.brief && readBrief(file(o.brief, 'brief').toString('utf8'), styles);
  if (brief && !o.style && !brief.style) throw new Error('Say which style to use: add "style" to the brief, or pass --style. See --list.');
  const ids = choose('style', o.style ?? brief?.style, Object.keys(styles));
  const sizes = choose('size', o.size, Object.keys(SIZES));
  const langs = choose('language', o.lang, brief ? Object.keys(brief.copy) : Object.keys(LANGS));
  const scale = num('scale', o.scale, 1, 1, 3), jobs = num('jobs', o.jobs, 4, 1, 16);
  let art = null; const artFile = o.art ? path.resolve(o.art) : brief?.art && path.resolve(path.dirname(o.brief), brief.art);
  if (artFile) {
    const type = MIME[path.extname(artFile).toLowerCase()]; if (!type) throw new Error(`The picture must be one of ${Object.keys(MIME).join(', ')}: ${artFile}`);
    art = `data:${type};base64,${file(artFile, 'picture').toString('base64')}`;
    const no = ids.filter(id => !styles[id].meta.art); if (no.length) throw new Error(`${no.join(', ')} does not take a picture. These do: ${Object.keys(styles).filter(id => styles[id].meta.art).join(', ')}`);
  }

  // Check all the copy before starting a browser
  const work = [], wrong = [];
  for (const lang of langs) {
    const demo = brief ? null : JSON.parse(readFileSync(path.join(here, 'copy', lang + '.json'), 'utf8'));
    for (const id of ids) { const t = brief ? brief.copy[lang] : demo[id], p = problems(styles[id], t, { art: !!art }); if (p.length) wrong.push(...p.map(x => `${id} ${lang}: ${x}`)); for (const size of sizes) work.push({ id, lang, size, t }); }
  }
  if (wrong.length) throw new Error('The copy does not match the style:\n  ' + wrong.join('\n  '));
  const faceOf = (id, lang) => Object.entries(styles[id].faces).map(([role, by]) => { const spec = by[lang] || by[LANGS[lang].script]; if (!spec) throw new Error(`${id} has no ${role} face for ${LANGS[lang].english}`); return [role, spec]; });
  fetchFonts(work.flatMap(j => faceOf(j.id, j.lang).map(f => f[1])));

  const out = path.resolve(o.out || path.join(process.cwd(), 'out')); mkdirSync(out, { recursive: true });
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'adrizz-'));
  let browser, bad = 0, done = 0;
  try {
    try { browser = await chromium.launch(); } catch (e) { throw new Error(/Executable doesn't exist/.test(e.message) ? 'The browser is not installed yet. Run: npx playwright install chromium' : e.message); }
    const ctx = await browser.newContext({ deviceScaleFactor: scale });
    let ratio = 1;
    if (art) {
      const p = await ctx.newPage();
      try { ratio = await p.evaluate(async src => { const i = new Image(); i.src = src; await i.decode(); return (i.naturalWidth || 1) / (i.naturalHeight || 1); }, art); } catch { throw new Error(`The picture could not be opened as an image: ${artFile}`); } finally { await p.close(); }
    }
    const one = async ({ id, lang, size, t }) => {
      const { w, h, st, sb, safe } = SIZES[size], { script, rtl, metrics } = LANGS[lang], M = { ...METRICS[script], ...metrics }, T = {}, faces = new Set(), name = `${id}.${lang}.${size}`;
      for (const [role, spec] of faceOf(id, lang)) { const f = font(spec); faces.add(f.face); T[role] = f.css; }
      const { css, html, keep = [], inside = null } = styles[id].render({ t, art, ratio, T, M, lang, script, rtl, w, h, story: size === 'story', st, sb, head: size === 'story' ? 276 : 70, tr: v => M.track ? v : 0, hl: v => M.h ?? v, px: n => Math.round(n * M.s) });
      const f = path.join(tmp, name + '.html'), issues = [];
      writeFileSync(f, `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>${[...faces].join('\n')}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{position:relative;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}svg{display:block}
p{text-wrap:balance}:lang(ko){word-break:keep-all}.abs{position:absolute}[data-fit],.nw{white-space:nowrap}${css}</style><body>${html}</body></html>`);
      const page = await ctx.newPage();
      try {
        await page.setViewportSize({ width: w, height: h });
        page.on('pageerror', e => issues.push('script error: ' + e.message));
        await page.goto(pathToFileURL(f).href);
        await page.evaluate(addInk); await page.evaluate(fitPage);
        await page.screenshot({ path: path.join(out, name + '.png') });
        await page.evaluate(() => { for (const e of document.querySelectorAll('body *')) e.dataset.ink = getComputedStyle(e).color; document.head.insertAdjacentHTML('beforeend', '<style id="bare">body *{color:transparent!important}[data-metal]{visibility:hidden}</style>'); });
        const bare = (await page.screenshot()).toString('base64');
        issues.push(...await page.evaluate(checkContrast, bare));
        issues.push(...await page.evaluate(checkPage, { w, h, safe, keep, inside, min: 22, slack: M.slack }));
        // Every letter must come from a bundled typeface, never whatever this computer happens to have
        const cdp = await ctx.newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: -1 }), { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'body *' });
        let stray = 0; for (const nodeId of nodeIds) for (const g of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts) if (!g.isCustomFont) stray += g.glyphCount;
        if (stray) issues.push(`${stray} character${stray > 1 ? 's are' : ' is'} missing from the typeface`);
      } catch (e) { issues.push('could not render: ' + e.message.split('\n')[0]); } finally { await page.close(); }
      bad += issues.length ? 1 : 0; done++;
      console.log(`${issues.length ? 'CHECK' : 'ok   '} ${name}${issues.map(i => '\n      ' + i).join('')}`);
    };
    await Promise.all(Array.from({ length: jobs }, async () => { while (work.length) await one(work.shift()); }));
  } finally { await browser?.close(); rmSync(tmp, { recursive: true, force: true }); }
  console.log(`${done} ad${done === 1 ? '' : 's'} in ${out}${bad ? `, ${bad} need${bad === 1 ? 's' : ''} a fix` : ', all checks passed'}`);
  return bad ? 1 : 0;
}
main().then(code => { process.exitCode = code; }, e => { console.error(e.message); process.exitCode = 2; });
