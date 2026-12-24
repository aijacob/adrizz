import { lines, pic } from '../lib/kit.mjs';
export const meta = {
  name: 'Exploded blueprint',
  suits: 'Hardware, repairable goods, "how it is made"',
  look: 'A working drawing: the product pulled apart along its axis, every part called out.',
  fields: { brand: 'text', headline: 'text', body: 'text', items: 'parts', cta: 'text' },
  artFields: { items: 'labels' },
  art: 'Replaces the flask. A tall product, ideally pale line art on a transparent background. Labels spread down its side.'
};
export const faces = {
  head: { latin: 'chakra-petch:700', cyrillic: 'tektur:700', arabic: 'kufam:700', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'khand:700', han: 'noto-sans-sc:900', malayalam: 'anek-malayalam:800', tamil: 'anek-tamil:800', telugu: 'anek-telugu:800', kannada: 'anek-kannada:800', bengali: 'anek-bangla:800', gujarati: 'anek-gujarati:800', gurmukhi: 'anek-gurmukhi:800', thai: 'chakra-petch:700', hangul: 'noto-sans-kr:900', kana: 'noto-sans-jp:900', hebrew: 'heebo:900', greek: 'tektur:700' },
  body: { latin: 'chakra-petch:500', cyrillic: 'tektur:500', arabic: 'kufam:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'noto-sans:500' }
};
export function render({ t, art, ratio, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const ax = rtl ? 390 : 690, side = rtl ? 1 : -1, lx = ax + side * 250, L = '#eaf4ff', K = '#0b4fa8', E = .24;
  const y0 = story ? 596 : M.track ? 300 : 330, y1 = story ? 1370 : 1096, sc = (y1 - y0) / 1070;
  // Each part: top, radius above, radius below, height. Lid, seal, ring, inner wall, shell, base.
  const P = [[0, 92, 104, 86], [150, 98, 98, 14], [226, 104, 118, 54], [352, 88, 88, 236], [640, 142, 142, 300], [1000, 142, 132, 44]].map(([o, a, b, H]) => [y0 + o * sc, a, b, H * sc]);
  const rim = (r, y) => `<ellipse cx="${ax}" cy="${y}" rx="${r}" ry="${r * E}"/>`;
  const part = ([y, a, b, H], i) => {
    const hatch = Array.from({ length: 8 }, (_, j) => { const f = Math.cos((j + 1) / 9 * Math.PI / 2.4), d = Math.sin(Math.acos(f)) * E; return `M${ax + a * f} ${y + a * d}L${ax + b * f} ${y + H + b * d}`; }).join('');
    return `<g stroke="${L}" stroke-width="4.5" fill="none" stroke-linejoin="round"><path d="M${ax - a} ${y}L${ax - b} ${y + H}A${b} ${b * E} 0 0 0 ${ax + b} ${y + H}L${ax + a} ${y}" fill="${K}"/><path d="${hatch}" stroke-width="1.8" opacity=".75"/><g fill="${K}">${rim(a, y)}</g>${rim(a * .86, y)}${i > 1 && i < 5 ? rim(a * .7, y + 4) : ''}${i ? '' : `<path d="M${ax - 40} ${y - 4}q0 -52 40 -52t40 52" stroke-width="13"/><path d="M${ax - 40} ${y - 4}q0 -52 40 -52t40 52" stroke="${K}" stroke-width="5"/>`}</g>`;
  };
  // With the brief's own picture, the labels spread evenly down its side
  const full = y1 - y0 + 60, bh = Math.min(full, 340 / ratio), bw = bh * ratio, box = { x: ax - bw / 2, y: y0 - 30 + (full - bh) / 2, w: bw, h: bh };
  const at = art ? t.items.map((_, i, a) => [ax + side * (bw / 2 + 10), box.y + box.h * (i + .5) / a.length]) : P.map(([y, a, b, H]) => [ax + side * ((a + b) / 2 + 6), y + H / 2]);
  const call = at.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${L}"/><path d="M${x} ${y}H${lx}" stroke="${L}" stroke-width="2.5"/>`).join('');
  const [by, , , bH] = P[5];
  return {
    keep: art ? [box] : [{ x: ax - 60, y: y0 - 64, w: 120, h: 60 }, ...P.map(([y, a, b, H]) => ({ x: ax - Math.max(a, b), y: y - a * E, w: 2 * Math.max(a, b), h: H + (a + b) * E }))],
    css: `body{background:${K};color:${L};${T.body}}
h1{${T.head}inset-inline-start:72px;width:${story ? 760 : 520}px;top:${st}px;height:${story ? 250 : script === 'nastaliq' ? 260 : 225}px;line-height:${hl(.98)};letter-spacing:${tr('-.03em')}}
.k{${rtl ? `left:${lx + 16}px` : `right:${w - lx + 16}px`};transform:translateY(-50%);font-size:${px(33)}px;white-space:nowrap}
.f{inset-inline:72px;bottom:${sb - 4}px;display:flex;justify-content:space-between;align-items:flex-end;gap:40px}.f p{font-size:${px(31)}px;line-height:${M.b}}.f b{${T.head}display:block;font-size:1.65em;line-height:1.3}.c{background:${L};color:${K};${T.head}font-size:${px(31)}px;line-height:${M.b};padding:${script === 'nastaliq' ? 8 : 20}px 32px;white-space:nowrap}`,
    html: `<svg class="abs" width="${w}" height="${h}"><defs><pattern id="a" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#fff" stroke-width="1" opacity=".16"/></pattern><pattern id="b" width="180" height="180" patternUnits="userSpaceOnUse"><path d="M180 0H0V180" fill="none" stroke="#fff" stroke-width="2" opacity=".2"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#a)"/><rect width="${w}" height="${h}" fill="url(#b)"/>
${art ? pic(art, box) : `<path d="M${ax} ${y0 - 78}V${by + bH + 40}" stroke="${L}" stroke-width="2.5" stroke-dasharray="26 9 5 9"/>${[5, 4, 3, 2, 1, 0].map(i => part(P[i], i)).join('')}`}${call}</svg>
<h1 class="abs" data-top="${head}" data-fit="44,${story ? 130 : 112}">${lines(t.headline)}</h1>${t.items.map((s, i) => `<span class="abs k" data-w="${rtl ? w - lx - 76 : lx - 76}" style="top:${at[i][1]}px">${lines(s)}</span>`).join('')}
<div class="abs f"><p data-shrink="190"><b>${lines(t.brand)}</b>${lines(t.body)}</p><span class="c" data-w="400">${lines(t.cta)}</span></div>`
  };
}
