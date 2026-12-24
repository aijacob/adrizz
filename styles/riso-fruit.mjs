import { lines, polar, rng } from '../lib/kit.mjs';
export const meta = {
  name: 'Riso print',
  suits: 'Drinks, cafes, markets, festivals',
  look: 'Two inks, real halftone dots, overprint and a slightly missed registration.',
  fields: { brand: 'text', headline: 'text', body: 'text', cta: 'text' },
  art: 'Replaces the oranges, printed in the same two inks. Strong shapes with light and dark areas print best.'
};
export const faces = {
  head: { vi: 'lobster:400', latin: 'shrikhand:400', cyrillic: 'lobster:400', arabic: 'rakkas:400', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'yatra-one:400', han: 'zcool-kuaile:400', malayalam: 'baloo-chettan-2:800', tamil: 'baloo-thambi-2:800', telugu: 'anek-telugu:800', kannada: 'baloo-tamma-2:800', bengali: 'galada:400', gujarati: 'shrikhand:400', gurmukhi: 'baloo-paaji-2:800', thai: 'pattaya:400', hangul: 'jua:400', kana: 'mochiy-pop-one:400', hebrew: 'suez-one:400', greek: 'alegreya:900' },
  body: { vi: 'be-vietnam-pro:700', latin: 'figtree:700', cyrillic: 'golos-text:700', arabic: 'ibm-plex-sans-arabic:700', nastaliq: 'noto-nastaliq-urdu:600', devanagari: 'mukta:700', han: 'noto-sans-sc:700', malayalam: 'noto-sans-malayalam:700', tamil: 'noto-sans-tamil:700', telugu: 'noto-sans-telugu:700', kannada: 'noto-sans-kannada:700', bengali: 'noto-sans-bengali:700', gujarati: 'noto-sans-gujarati:700', gurmukhi: 'noto-sans-gurmukhi:700', thai: 'noto-sans-thai:700', hangul: 'noto-sans-kr:700', kana: 'noto-sans-jp:700', hebrew: 'heebo:700', greek: 'noto-sans:700' }
};
const O = '#ff5a36', B = '#1b3fd1', P = '#fff6e6';
// Turns the brief's picture into two printed plates: flat orange, then blue halftone for the darks
const press = (art, w, h, [cx, cy, R]) => `<script>window.paint=async()=>{const c=document.querySelector('canvas'),x=c.getContext('2d'),i=new Image();i.src=${JSON.stringify(art)};await i.decode();
const W=${w},H=${h},o=new OffscreenCanvas(W,H),y=o.getContext('2d'),nw=i.naturalWidth||600,nh=i.naturalHeight||600,k=Math.min(${R * 2.1}/nw,${R * 2}/nh);y.drawImage(i,${cx}-nw*k/2,${cy}-nh*k/2,nw*k,nh*k);
const d=y.getImageData(0,0,W,H).data,at=(px,py)=>{const n=((py|0)*W+(px|0))*4,a=d[n+3]/255;return[a,1-(d[n]*.3+d[n+1]*.59+d[n+2]*.11)/255]};
const plate=(ink,q,g,dx,dy,fn)=>{x.fillStyle=ink;const L=Math.hypot(W,H);for(let u=-L;u<L;u+=q)for(let v=-L;v<L;v+=q){const px=W/2+u*Math.cos(g)-v*Math.sin(g),py=H/2+u*Math.sin(g)+v*Math.cos(g);if(px<0||py<0||px>=W||py>=H)continue;const[a,s]=at(px,py),t=a*fn(s);if(t<.04)continue;x.beginPath();x.arc(px+dx,py+dy,q*.74*Math.sqrt(t),0,7);x.fill()}};
x.globalCompositeOperation='multiply';plate('${O}',9,.26,0,0,s=>Math.min(1,s*1.5+.12));plate('${B}',11,.785,6,-5,s=>Math.max(0,s*1.35-.35))}</script>`;
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const r = rng(5);
  // Halftone: dot size follows a brightness function on a rotated grid
  const tone = (fn, ang, cell) => { let d = ''; const a = ang * Math.PI / 180, L = Math.hypot(w, h); for (let u = -L; u < L; u += cell) for (let v = -L; v < L; v += cell) { const x = w / 2 + u * Math.cos(a) - v * Math.sin(a), y = h / 2 + u * Math.sin(a) + v * Math.cos(a); if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue; const k = fn(x, y); if (k <= .04) continue; const q = cell * .72 * Math.sqrt(k); d += `M${(x - q).toFixed(1)} ${y.toFixed(1)}a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(2 * q).toFixed(1)} 0a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(-2 * q).toFixed(1)} 0`; } return d; };
  const cl = v => Math.max(0, Math.min(1, v));
  const S = art ? [story ? [w / 2, 985, 370] : [w / 2, 750, 345]] : story ? [[rtl ? 380 : 700, 985, 370], [rtl ? 870 : 185, 1140, 215]] : [[rtl ? 350 : 730, 745, 345], [rtl ? 890 : 175, 905, 205]];
  const slice = ([cx, cy, R], rot) => { let s = ''; for (let i = 0; i < 10; i++) { const a = rot + i * 36, [x0, y0] = polar(cx, cy, R * .09, a + 18), [x1, y1] = polar(cx, cy, R * .78, a + 4.5), [x2, y2] = polar(cx, cy, R * .78, a + 31.5); const [qx, qy] = polar(cx, cy, R * .86, a + 18); s += `<path d="M${x0} ${y0}L${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}Z" stroke="${O}" stroke-width="${R * .05}" stroke-linejoin="round" fill="${O}"/>`; } return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${O}"/><circle cx="${cx}" cy="${cy}" r="${R * .9}" fill="${P}"/>${s}`; };
  const shade = (x, y) => { let k = 0; for (const [cx, cy, R] of S) { const d = Math.hypot(x - cx, y - cy); if (d < R) k = Math.max(k, cl(((x - cx) * .75 + (y - cy) * .8) / R * .62 - .04)); } return k; };
  const sun = (x, y) => cl(.62 - Math.hypot(x - (rtl ? 120 : w - 120), y - (story ? 200 : 60)) / (story ? 1250 : 1000)) * .95;
  const drops = Array.from({ length: 15 }, () => { const x = r() * w, y = (story ? 640 : 430) + r() * (story ? 760 : 640), q = 9 + r() * 22; return S.some(([a, b, R]) => Math.hypot(x - a, y - b) < R * (art ? 1.45 : 1) + q + 14) ? '' : `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="${B}" stroke-width="7"/>`; }).join('');
  return {
    keep: S.map(([cx, cy, r]) => ({ cx, cy, r })),
    css: `body{background:${P};color:${B};${T.body}}svg,canvas,.mul{mix-blend-mode:multiply}
h1{${T.head}inset-inline:60px;top:${st}px;height:${script === 'cyrillic' || lang === 'vi' ? (story ? 330 : 305) : story ? 370 : 335}px;line-height:${script === 'cyrillic' ? 1.14 : hl(1.02)}}
.g{color:${O};transform:translate(7px,6px)}.f{inset-inline:64px;bottom:${sb}px;display:flex;justify-content:space-between;align-items:flex-end;gap:40px}.f b{${T.head}font-size:1.8em;line-height:${script === 'nastaliq' ? 1.7 : script === 'arabic' ? 1.5 : 1.2};display:block}.f p{font-size:${px(32)}px;line-height:${M.b};max-width:580px}.c{background:${B};color:${P};font-size:${px(32)}px;line-height:${M.b};padding:${script === 'nastaliq' ? 8 : 22}px 36px;white-space:nowrap}
.gr{inset:0;opacity:.32;mix-blend-mode:screen}`,
    html: `<svg class="abs" width="${w}" height="${h}"><path d="${tone(sun, 15, 19)}" fill="${O}" opacity=".85"/></svg>
${art ? `<canvas class="abs" width="${w}" height="${h}"></canvas>` : `<svg class="abs" width="${w}" height="${h}">${slice(S[1], 12)}</svg><svg class="abs" width="${w}" height="${h}">${slice(S[0], 0)}</svg>`}
<svg class="abs" width="${w}" height="${h}" style="transform:translate(6px,-5px)">${art ? '' : `<path d="${tone(shade, 45, 15)}" fill="${B}"/>${S.map(([x, y, R]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${B}" stroke-width="9"/>`).join('')}`}${drops}</svg>
<h1 class="abs g mul" data-top="${head}" data-fit="76,330" aria-hidden="true">${lines(t.headline)}</h1><h1 class="abs mul" data-top="${head}" data-fit="76,330">${lines(t.headline)}</h1>
<div class="abs f"><p data-shrink="185"><b>${lines(t.brand)}</b>${lines(t.body)}</p><span class="c" data-w="350">${lines(t.cta)}</span></div>
<svg class="abs gr" width="${w}" height="${h}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.6 0 0 0 -1.25"/></filter><rect width="${w}" height="${h}" filter="url(#n)"/></svg>${art ? press(art, w, h, S[0]) : ''}`
  };
}
