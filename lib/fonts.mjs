// Typefaces come from the @fontsource packages, pinned in fonts.json. Only the ones a run needs are fetched,
// once, into a cache folder. Set ADRIZZ_FONTS to choose the folder.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
export const VERSIONS = JSON.parse(readFileSync(path.join(here, 'fonts.json'), 'utf8'));
const cache = process.env.ADRIZZ_FONTS || path.join(os.homedir(), '.cache', 'adrizz');
const dirOf = pkg => path.join(cache, 'node_modules', '@fontsource', pkg);
const have = pkg => { try { return JSON.parse(readFileSync(path.join(dirOf(pkg), 'package.json'), 'utf8')).version === VERSIONS[pkg]; } catch { return false; } };

export function fetchFonts(specs) {
  const pkgs = [...new Set(specs.map(s => s.split(':')[0]))];
  const unknown = pkgs.filter(p => !VERSIONS[p]);
  if (unknown.length) throw new Error(`Not in lib/fonts.json: ${unknown.join(', ')}`);
  const need = pkgs.filter(p => !have(p));
  if (!need.length) return;
  mkdirSync(cache, { recursive: true });
  // List what is already cached too, or npm would prune it
  const all = Object.keys(VERSIONS).filter(p => need.includes(p) || have(p));
  writeFileSync(path.join(cache, 'package.json'), JSON.stringify({ private: true, dependencies: Object.fromEntries(all.map(p => ['@fontsource/' + p, VERSIONS[p]])) }));
  console.log(`Fetching ${need.length} typeface${need.length > 1 ? 's' : ''} into ${cache}`);
  const r = spawnSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error'], { cwd: cache, encoding: 'utf8', shell: process.platform === 'win32' });
  const missing = need.filter(p => !have(p));
  if (r.status || missing.length) throw new Error(`Could not fetch ${missing.join(', ') || 'typefaces'} from npm.\n${r.stderr || r.error?.message || ''}`);
}

// 'rubik:900' -> { face: @font-face rules, css: "font-family:'Rubik';font-weight:900;" }
export function font(spec) {
  const [pkg, w = '400'] = spec.split(':'), file = path.join(dirOf(pkg), w + '.css');
  if (!existsSync(file)) throw new Error(`@fontsource/${pkg} has no weight ${w}`);
  const face = readFileSync(file, 'utf8').replace(/url\(\.\/(files\/[^)]+)\)/g, (_, f) => `url("${pathToFileURL(path.join(dirOf(pkg), f))}")`);
  return { face, css: `font-family:'${face.match(/font-family:\s*'([^']+)'/)[1]}';font-weight:${w};` };
}
