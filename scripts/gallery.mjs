// Builds the gallery site from rendered demo ads:  node render.mjs && node scripts/gallery.mjs
// --fragment leaves out the document wrapper, for hosts that add their own.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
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
copyFileSync(at('docs', 'social.jpg'), path.join(site, 'social.jpg'));
const home = process.env.SITE_URL || 'https://aijacob.github.io/adrizz/';
const about = `${ids.length} ad styles rendered in code, each in ${langs.length} languages and two sizes.`;
const head = `<title>AdRizz style gallery</title>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&display=swap">\n`;
const body = readFileSync(at('scripts', 'gallery.html'), 'utf8').replace('__DATA__', () => JSON.stringify({ S, C, L }).replace(/</g, '\\u003c'));
writeFileSync(path.join(site, 'index.html'), process.argv.includes('--fragment') ? head + body : `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="${about}"><meta property="og:type" content="website"><meta property="og:title" content="AdRizz: ad styles drawn in code"><meta property="og:description" content="${about}"><meta property="og:image" content="${home}social.jpg"><meta property="og:image:width" content="2560"><meta property="og:image:height" content="1280"><meta name="twitter:card" content="summary_large_image">\n${head}</head><body>\n${body}\n</body></html>\n`);

console.log(`Gallery of ${ids.length * langs.length * 2} ads in ${site}`);
