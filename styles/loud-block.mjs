import { lines, pic } from '../lib/kit.mjs';
export const meta = {
  name: 'Loud block',
  suits: 'Apps, SaaS, fintech with a sense of humour',
  look: 'Neo-brutalist: hard black outlines, offset shadows, clashing flats and one daft character.',
  fields: { brand: 'text', headline: 'text', body: 'text', doc: 'pair', stamp: 'text', cta: 'text' },
  art: 'Replaces the ghost. A character or product, cut out, standing upright.'
};
export const faces = {
  head: { vi: 'dela-gothic-one:400', pl: 'dela-gothic-one:400', ro: 'dela-gothic-one:400', latin: 'bowlby-one:400', cyrillic: 'dela-gothic-one:400', arabic: 'rubik:900', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'baloo-2:800', han: 'noto-sans-sc:900', malayalam: 'baloo-chettan-2:800', tamil: 'baloo-thambi-2:800', telugu: 'anek-telugu:800', kannada: 'baloo-tamma-2:800', bengali: 'baloo-da-2:800', gujarati: 'baloo-bhai-2:800', gurmukhi: 'baloo-paaji-2:800', thai: 'kanit:900', hangul: 'black-han-sans:400', kana: 'dela-gothic-one:400', hebrew: 'secular-one:400', greek: 'noto-sans:900' },
  body: { vi: 'be-vietnam-pro:500', latin: 'rubik:500', cyrillic: 'rubik:500', arabic: 'rubik:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'noto-sans:500' },
  bold: { vi: 'be-vietnam-pro:700', latin: 'rubik:700', cyrillic: 'rubik:700', arabic: 'rubik:700', nastaliq: 'noto-nastaliq-urdu:600', devanagari: 'mukta:700', han: 'noto-sans-sc:700', malayalam: 'noto-sans-malayalam:700', tamil: 'noto-sans-tamil:700', telugu: 'noto-sans-telugu:700', kannada: 'noto-sans-kannada:700', bengali: 'noto-sans-bengali:700', gujarati: 'noto-sans-gujarati:700', gurmukhi: 'noto-sans-gurmukhi:700', thai: 'noto-sans-thai:700', hangul: 'noto-sans-kr:700', kana: 'noto-sans-jp:700', hebrew: 'heebo:700', greek: 'noto-sans:700' }
};
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const y = story ? 700 : 500, m = rtl ? `translate(${w} 0) scale(-1 1)` : '';
  return {
    keep: [{ x: 60, y: y - 20, w: 970, h: story ? 575 : 610 }],
    css: `body{background:#ffd60a;${T.body}color:#000}
h1{${T.head}inset-inline:64px;top:${st}px;height:${story ? 390 : 380}px;line-height:${hl(1.02)};letter-spacing:${tr('-.02em')}}
.doc{inset-inline-start:84px;top:${y}px;width:500px;height:${story ? 510 : 540}px;background:#fff;border:9px solid #000;box-shadow:${rtl ? -20 : 20}px 20px 0 #000;transform:rotate(${rtl ? 5 : -5}deg);padding:${script === 'nastaliq' ? 14 : 38}px 40px}
.doc b{${T.bold}font-size:${px(46)}px;line-height:${M.b};display:block}.doc s{display:block;height:20px;background:#000;margin-top:24px;text-decoration:none}.doc .a{${T.bold}font-size:${px(60)}px;line-height:${script === 'nastaliq' ? 1.7 : 1.3};position:absolute;bottom:${script === 'nastaliq' ? 52 : 30}px;inset-inline-start:40px;white-space:nowrap}
.st{${T.head}inset-inline-start:290px;top:${y + (story ? 205 : 215)}px;width:330px;height:${script === 'nastaliq' ? 190 : 150}px;line-height:${script === 'nastaliq' ? 1.75 : 1.2};text-align:center;background:#00c46a;border:9px solid #000;padding:8px 22px;transform:rotate(${rtl ? -9 : 9}deg);box-shadow:${rtl ? -12 : 12}px 12px 0 #000}
.f{inset-inline:0;bottom:0;height:${story ? 610 : 226}px;background:#ff5fa2;border-top:9px solid #000}
.t{inset-inline:64px;${story ? `bottom:${sb}px` : 'bottom:0;height:217px'};display:${story ? 'block' : 'flex'};align-items:center;justify-content:space-between;gap:44px}.t p{font-size:${px(story ? 36 : 32)}px;line-height:${M.b}}.t b{${T.bold}}
.c{${T.bold}display:inline-block;background:#000;color:#fff;font-size:${px(32)}px;line-height:${M.b};padding:${script === 'nastaliq' ? 10 : 25}px 34px;white-space:nowrap;${story ? 'margin-top:26px' : ''}}`,
    html: `<div class="abs f"></div><svg class="abs" width="${w}" height="${h}">${art ? pic(art, { x: rtl ? 64 : 616, y: story ? 680 : 470, w: 400, h: 600 }, 'Max') : `<g transform="${m}"><g transform="translate(628 ${story ? 660 : 440}) scale(1.1)">
<path d="M22 560V190C22 80 96 14 190 14s168 66 168 176v370l-56-50-56 50-56-50-56 50-56-50z" fill="#000" transform="translate(18 18)"/>
<path d="M22 560V190C22 80 96 14 190 14s168 66 168 176v370l-56-50-56 50-56-50-56 50-56-50z" fill="#5b8cff" stroke="#000" stroke-width="10" stroke-linejoin="round"/>
<ellipse cx="136" cy="190" rx="36" ry="46" fill="#fff" stroke="#000" stroke-width="9"/><ellipse cx="248" cy="190" rx="36" ry="46" fill="#fff" stroke="#000" stroke-width="9"/><circle cx="118" cy="204" r="17"/><circle cx="230" cy="204" r="17"/>
<path d="M92 122l64 20M292 122l-64 20" stroke="#000" stroke-width="11" stroke-linecap="round"/><path d="M146 306q46-42 92 0" fill="none" stroke="#000" stroke-width="11" stroke-linecap="round"/><path d="M302 226q22 34 0 48-22-14 0-48z" fill="#fff" stroke="#000" stroke-width="7"/></g></g>`}</svg>
<h1 class="abs" data-top="${head}" data-fit="70,170">${lines(t.headline)}</h1>
<div class="abs doc" data-tilt><b class="nw" data-w="390">${lines(t.doc[0])}</b><s style="width:88%"></s><s style="width:60%"></s><s style="width:74%"></s><span class="a" dir="auto" data-w="400">${lines(t.doc[1])}</span></div><div class="abs st" data-tilt data-fit="40,104">${lines(t.stamp)}</div>
<div class="abs t"><p data-shrink="170"><b>${lines(t.brand)}</b>${['kana', 'hangul'].includes(script) ? '' : ' '}${lines(t.body)}</p><span class="c" data-w="${story ? 800 : 400}">${lines(t.cta)}</span></div>`
  };
}
