// Builds the gallery site from rendered demo ads:  node render.mjs && node scripts/gallery.mjs
// --cover also redraws the README picture. --fragment leaves out the document wrapper, for hosts that add their own.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { LANGS } from '../lib/langs.mjs';
const root = fileURLToPath(new URL('..', import.meta.url)), at = (...p) => path.join(root, ...p), site = at('site');
const order = ['swiss-dial', 'plant-chat', 'riso-fruit', 'ramadan-night', 'loud-block', 'travel-poster', 'y2k-chrome', 'front-page', 'exploded-blueprint', 'till-receipt'];
const all = readdirSync(at('styles')).filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4)), ids = [...order, ...all.filter(x => !order.includes(x))];
const S = []; for (const id of ids) { const { meta } = await import(new URL(`../styles/${id}.mjs`, import.meta.url)); S.push({ id, name: meta.name, suits: meta.suits, look: meta.look }); }
const langs = Object.keys(LANGS), L = Object.fromEntries(langs.map(l => [l, [LANGS[l].name, LANGS[l].english]]));
const C = Object.fromEntries(langs.map(l => { const c = JSON.parse(readFileSync(at('copy', l + '.json'), 'utf8')); return [l, Object.fromEntries(ids.map(i => [i, c[i].headline.replace(/\n/g, ' ')]))]; }));
const shot = (i, l, f) => { const p = at('out', `${i}.${l}.${f}.png`); if (!existsSync(p)) { console.error(`Missing ${p}. Run "npm run render" first.`); process.exit(2); } return p; };
const web = async (p, width, quality) => 'data:image/webp;base64,' + (await sharp(p).resize({ width }).webp({ quality }).toBuffer()).toString('base64');

rmSync(site, { recursive: true, force: true }); mkdirSync(path.join(site, 'pack'), { recursive: true });
for (const l of langs) for (const f of ['feed', 'story']) writeFileSync(path.join(site, 'pack', `${l}-${f}.json`), JSON.stringify(Object.fromEntries(await Promise.all(ids.map(async i => [i, await web(shot(i, l, f), f === 'feed' ? 760 : 640, 80)])))));
for (const i of ids) writeFileSync(path.join(site, 'pack', `t-${i}.json`), JSON.stringify(Object.fromEntries(await Promise.all(langs.map(async l => [l, await web(shot(i, l, 'feed'), 180, 76)])))));
const about = `${ids.length} ad styles rendered in code, each in ${langs.length} languages and two sizes.`;
const head = `<title>AdRizz style gallery</title>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&display=swap">\n`;
const body = readFileSync(at('scripts', 'gallery.html'), 'utf8').replace('__DATA__', () => JSON.stringify({ S, C, L }).replace(/</g, '\\u003c'));
writeFileSync(path.join(site, 'index.html'), process.argv.includes('--fragment') ? head + body : `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="${about}">\n${head}</head><body>\n${body}\n</body></html>\n`);

if (process.argv.includes('--cover')) {
  const pick = ['en', 'ar', 'ja', 'hi', 'en', 'ml', 'ko', 'fr', 'ru', 'es'], W = 400, H = 500, g = 16;
  const tiles = await Promise.all(ids.slice(0, 10).map(async (i, n) => ({ input: await sharp(shot(i, pick[n], 'feed')).resize(W, H).toBuffer(), left: g + (n % 5) * (W + g), top: g + (n / 5 | 0) * (H + g) })));
  mkdirSync(at('docs'), { recursive: true });
  await sharp({ create: { width: 5 * (W + g) + g, height: 2 * (H + g) + g, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 86, mozjpeg: true }).toFile(at('docs', 'cover.jpg'));
}
console.log(`Gallery of ${ids.length * langs.length * 2} ads in ${site}`);
