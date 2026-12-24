import { lines, polar } from '../lib/kit.mjs';
export const meta = {
  name: 'Swiss dial',
  suits: 'Offers about time: timers, delivery slots, short courses, appointments',
  look: 'Three flat colours, one giant geometric form cropped by the frame, tight grotesk type on a strict left edge.',
  fields: { brand: 'text', headline: 'text', body: 'text', note: 'text', cta: 'text', minutes: 'minutes?' },
  art: null
};
export const faces = {
  head: { latin: 'inter-tight:700', cyrillic: 'inter-tight:700', arabic: 'ibm-plex-sans-arabic:700', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'mukta:800', han: 'noto-sans-sc:900', malayalam: 'anek-malayalam:800', tamil: 'anek-tamil:800', telugu: 'anek-telugu:800', kannada: 'anek-kannada:800', bengali: 'anek-bangla:800', gujarati: 'anek-gujarati:800', gurmukhi: 'anek-gurmukhi:800', thai: 'noto-sans-thai:900', hangul: 'noto-sans-kr:900', kana: 'noto-sans-jp:900', hebrew: 'heebo:900', greek: 'inter-tight:700' },
  body: { latin: 'inter-tight:500', cyrillic: 'inter-tight:500', arabic: 'ibm-plex-sans-arabic:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'noto-sans:500' }
};
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const R = story ? 455 : 445;
  const cx = story ? 240 : 215, cy = story ? 1100 : 830; // clocks run the same way in Arabic, so the dial is never mirrored
  const deg = Math.min(t.minutes ?? 25, 59.99) * 6, [ex, ey] = polar(cx, cy, R * .8, deg - 90);
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * 6 - 90, b = i % 5 === 0, [x1, y1] = polar(cx, cy, R * .96, a), [x2, y2] = polar(cx, cy, R * (b ? .855 : .915), a); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${b ? 11 : 4}"/>`; }).join('');
  return {
    keep: [{ cx, cy, r: R + 4 }],
    css: `body{background:#E4002B;color:#fff;${T.body}}
h1{${T.head}inset-inline:64px;top:${st}px;height:${story ? 330 : 300}px;line-height:${hl(.94)};letter-spacing:${tr('-.045em')}}
.foot{left:${story ? 752 : 700}px;width:${story ? 270 : 318}px;bottom:${sb}px;display:flex;flex-direction:column;gap:${script === 'nastaliq' ? 12 : 30}px}.foot .r:first-child{border-top:6px solid #fff;padding-top:14px}
.foot p{font-size:${px(story ? 29 : 31)}px;line-height:${M.b}}.r{font-size:${px(31)}px;line-height:${M.b}}.r b{${T.head}display:block;font-size:${px(44)}px;letter-spacing:${tr('-.02em')}}`,
    html: `<svg class="abs" width="${w}" height="${h}"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff"/>${ticks}
<path d="M${cx} ${cy}L${cx} ${cy - R * .8}A${R * .8} ${R * .8} 0 ${deg > 180 ? 1 : 0} 1 ${ex} ${ey}Z" fill="#111"/><circle cx="${cx}" cy="${cy}" r="${R * .115}" fill="#E4002B"/></svg>
<h1 class="abs" data-top="${head}" data-fit="60,152">${lines(t.headline)}</h1>
<div class="abs foot"><div class="r"><b>${lines(t.brand)}</b></div><p data-shrink="${story ? 260 : 250}">${lines(t.body)}</p><div class="r" data-word><b class="nw" data-w="${story ? 262 : 310}">${lines(t.note)}</b>${lines(t.cta)}</div></div>`
  };
}
