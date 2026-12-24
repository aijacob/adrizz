// Redraws every picture in docs/:  node render.mjs && node scripts/readme-art.mjs
// Everything shown is a real render. Nothing here is retouched.
import { readFileSync, readdirSync, mkdirSync, rmSync, mkdtempSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { fetchFonts, font } from '../lib/fonts.mjs';
const root = fileURLToPath(new URL('..', import.meta.url)), at = (...p) => path.join(root, ...p);
const shot = (i, l, f = 'feed') => { const p = at('out', `${i}.${l}.${f}.png`); if (!existsSync(p)) { console.error('Run "npm run render" first: missing ' + p); process.exit(2); } return p; };
mkdirSync(at('docs/styles'), { recursive: true });

// One thumbnail per style
for (const f of readdirSync(at('styles')).filter(f => f.endsWith('.mjs'))) { const id = f.slice(0, -4); await sharp(shot(id, 'en')).resize(400).jpeg({ quality: 84, mozjpeg: true }).toFile(at('docs/styles', id + '.jpg')); }

// The hero: four ads changing language together
const W = 380, H = 475, g = 20, wall = ['loud-block', 'plant-chat', 'ramadan-night', 'travel-poster'], tour = ['en', 'ar', 'ml', 'ja', 'fr', 'hi', 'ko', 'ru', 'ta', 'es', 'ur', 'zh', 'de', 'th'];
const width = wall.length * W + (wall.length - 1) * g, frames = [];
for (const l of tour) frames.push(await sharp({ create: { width, height: H, channels: 3, background: '#ffffff' } }).composite(await Promise.all(wall.map(async (i, n) => ({ input: await sharp(shot(i, l)).resize(W, H).toBuffer(), left: n * (W + g), top: 0 })))).png().toBuffer());
await sharp(frames, { join: { animated: true } }).webp({ quality: 78, effort: 6, loop: 0, delay: tour.map(() => 1100) }).toFile(at('docs/languages.webp'));

// Your product: the picture that goes in, and the ads that come out
const tmp = mkdtempSync(path.join(os.tmpdir(), 'adrizz-art-')), ads = [];
for (const b of ['chrome', 'chat', 'print']) { const r = spawnSync(process.execPath, [at('render.mjs'), '--brief', at('examples/speaker', b + '.json'), '--lang', 'en', '--size', 'feed', '--out', tmp], { encoding: 'utf8' }); if (r.status) { console.error(r.stdout + r.stderr); process.exit(1); } }
for (const id of ['y2k-chrome', 'plant-chat', 'riso-fruit']) ads.push(await sharp(path.join(tmp, id + '.en.feed.png')).resize(W, H).toBuffer());
const item = await sharp(at('examples/speaker/speaker.svg')).resize({ width: 250 }).png().toBuffer(), arrow = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40"><path d="M2 20H54M38 5L54 20L38 35" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>');
await sharp({ create: { width, height: H, channels: 3, background: '#ffffff' } }).composite([{ input: item, left: 28, top: 104 }, { input: arrow, left: 306, top: 218 }, ...ads.map((input, n) => ({ input, left: (n + 1) * (W + g), top: 0 }))]).jpeg({ quality: 86, mozjpeg: true }).toFile(at('docs/your-product.jpg'));
rmSync(tmp, { recursive: true, force: true });

// The social thumbnail, 2:1. The words stay inside the middle, because some apps crop the edges
const cols = [['riso-fruit.ja', 'y2k-chrome.en', 'plant-chat.ar'], ['ramadan-night.en', 'swiss-dial.en', 'travel-poster.ml'], ['front-page.fr', 'exploded-blueprint.ko', 'till-receipt.hi']];
const specs = ['bowlby-one:400', 'figtree:700']; fetchFonts(specs); const [big, small] = specs.map(font);
const img = async n => `data:image/jpeg;base64,${(await sharp(shot(...n.split('.'))).resize(520).jpeg({ quality: 90 }).toBuffer()).toString('base64')}`;
const tiles = await Promise.all(cols.map(c => Promise.all(c.map(img))));
const { pathToFileURL } = await import('node:url'), { writeFileSync } = await import('node:fs');
const page = path.join(os.tmpdir(), `adrizz-social-${process.pid}.html`);
writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>${big.face}${small.face}*{margin:0;box-sizing:border-box}body{width:1280px;height:640px;overflow:hidden;background:#ffd60a;color:#0b0b0b;position:relative}
.wall{position:absolute;left:640px;top:-190px;display:flex;gap:20px;transform:rotate(9deg)}.wall div{display:flex;flex-direction:column;gap:20px}.wall div:nth-child(1){margin-top:60px}.wall div:nth-child(2){margin-top:-70px}.wall div:nth-child(3){margin-top:20px}.wall img{width:262px;display:block;box-shadow:10px 10px 0 #0b0b0b}
h1{${big.css}position:absolute;left:60px;top:150px;font-size:132px;line-height:.95;letter-spacing:-.03em}p{${small.css}position:absolute;left:66px;top:318px;font-size:46px;line-height:1.14;letter-spacing:-.025em;width:540px}</style>
<div class="wall">${tiles.map(c => `<div>${c.map(s => `<img src="${s}">`).join('')}</div>`).join('')}</div><h1>AdRizz</h1><p>Ten ad styles.<br>35 languages.<br>Drawn entirely in code.</p>`);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 });
await p.goto(pathToFileURL(page).href); await p.evaluate(() => document.fonts.ready); const png = await p.screenshot(); await b.close(); rmSync(page);
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(at('docs/social.jpg'));
console.log('Pictures redrawn in docs/');
