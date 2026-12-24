import { lines, rng } from '../lib/kit.mjs';
export const meta = {
  name: 'Silkscreen travel',
  suits: 'Travel, events, property, weekend plans',
  look: 'Mid-century travel poster: flat cut-paper mountains, long light, one small human for scale.',
  fields: { brand: 'text', headline: 'text', body: 'text', cta: 'text' },
  art: null
};
export const faces = {
  head: { latin: 'league-gothic:400', cyrillic: 'oswald:700', arabic: 'lalezar:400', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'teko:700', han: 'zcool-qingke-huangyou:400', malayalam: 'anek-malayalam:800', tamil: 'anek-tamil:800', telugu: 'anek-telugu:800', kannada: 'anek-kannada:800', bengali: 'anek-bangla:800', gujarati: 'anek-gujarati:800', gurmukhi: 'anek-gurmukhi:800', thai: 'kanit:800', hangul: 'do-hyeon:400', kana: 'reggae-one:400', hebrew: 'karantina:700', greek: 'fira-sans-extra-condensed:800' },
  body: { vi: 'be-vietnam-pro:700', latin: 'figtree:700', cyrillic: 'golos-text:700', arabic: 'ibm-plex-sans-arabic:700', nastaliq: 'noto-nastaliq-urdu:600', devanagari: 'mukta:700', han: 'noto-sans-sc:700', malayalam: 'noto-sans-malayalam:700', tamil: 'noto-sans-tamil:700', telugu: 'noto-sans-telugu:700', kannada: 'noto-sans-kannada:700', bengali: 'noto-sans-bengali:700', gujarati: 'noto-sans-gujarati:700', gurmukhi: 'noto-sans-gurmukhi:700', thai: 'noto-sans-thai:700', hangul: 'noto-sans-kr:700', kana: 'noto-sans-jp:700', hebrew: 'heebo:700', greek: 'noto-sans:700' }
};
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const H = story ? 1390 : 1080, wl = story ? 960 : 760; // waterline
  const ridge = (pts, fill, lit) => { const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${wl - y}`).join('') + `L${w} ${wl}L0 ${wl}Z`; return `<path d="${d}" fill="${fill}"/>${lit}`; };
  const face = (a, fill) => `<path d="${a.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${wl - y}`).join('')}Z" fill="${fill}"/>`;
  const r = rng(9), rip = Array.from({ length: 34 }, () => { const y = wl + 20 + Math.pow(r(), 1.4) * (H - wl - 20), k = (y - wl) / (H - wl), L = 40 + 190 * k * r(), x = r() * w; return `<rect x="${x}" y="${y}" width="${L}" height="${3 + 6 * k}" rx="4" fill="${r() > .5 ? '#ffd9a0' : '#0b6f7c'}" opacity="${.5 + .4 * r()}"/>`; }).join('');
  const kx = rtl ? 380 : 690, ky = H - 118;
  return {
    keep: [{ cx: rtl ? w - 690 : 690, cy: wl - 170, r: 138 }, { x: kx - 235, y: ky - 175, w: 470, h: 240 }],
    css: `body{background:#fff1d6;${T.body}color:#123a4a}
h1{${T.head}inset-inline:72px;top:${st}px;height:${story ? 350 : 330}px;line-height:${hl(.9)};color:#fff1d6;${M.track ? 'text-transform:uppercase' : ''}}
.f{inset-inline:72px;${story ? 'top:1412px' : `top:1100px;height:${script === 'nastaliq' ? 224 : 210}px`};display:flex;justify-content:space-between;align-items:center;gap:44px}.f b{${T.head}font-size:2.35em;line-height:${script === 'nastaliq' ? 1.7 : 1.12};display:block;color:#c23a22;white-space:nowrap}.f p{font-size:${px(29)}px;line-height:${M.b}}.c{background:#c23a22;color:#fff1d6;font-size:${px(30)}px;line-height:${M.b};padding:${script === 'nastaliq' ? 8 : 22}px 32px;white-space:nowrap}`,
    html: `<svg class="abs" width="${w}" height="${h}"><defs><clipPath id="k"><rect x="36" y="36" width="${w - 72}" height="${H - 36}"/></clipPath><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9f2a24"/><stop offset=".5" stop-color="#d2472a"/><stop offset="1" stop-color="#ffb347"/></linearGradient><linearGradient id="wt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f2a24b"/><stop offset=".22" stop-color="#1fa3a3"/><stop offset="1" stop-color="#0a5566"/></linearGradient></defs>
<g clip-path="url(#k)"><g transform="${rtl ? `translate(${w} 0) scale(-1 1)` : ''}"><rect width="${w}" height="${wl}" fill="url(#s)"/><circle cx="690" cy="${wl - 170}" r="138" fill="#ffe9b0"/>
${ridge([[0, 210], [120, 300], [230, 220], [360, 330], [500, 180], [640, 120], [800, 190], [930, 300], [1080, 220]], '#e98a4a', '')}
${ridge([[0, 300], [90, 370], [190, 260], [300, 300], [430, 130], [560, 60], [690, 40], [820, 130], [930, 240], [1010, 330], [1080, 290]], '#b9472f', face([[90, 370], [190, 260], [240, 280], [330, 90], [250, 0], [150, 0]], '#d8623a') + face([[1010, 330], [930, 240], [820, 130], [780, 40], [900, 0], [960, 0]], '#d8623a'))}
${ridge([[0, 190], [110, 235], [210, 130], [310, 70], [420, 0], [760, 0], [850, 60], [960, 170], [1080, 210]], '#5a2338', face([[110, 235], [210, 130], [310, 70], [420, 0], [230, 0], [150, 100]], '#7c2f3e'))}
<rect y="${wl}" width="${w}" height="${H - wl}" fill="url(#wt)"/><path d="M0 ${wl}H420L320 ${wl + 60}L210 ${wl + 95}L110 ${wl + 170}L0 ${wl + 140}ZM760 ${wl}H1080V${wl + 150}L960 ${wl + 120}L850 ${wl + 48}Z" fill="#3b2742" opacity=".62"/>
<path d="M640 ${wl}H745L790 ${H}H590Z" fill="#ffe9b0" opacity=".38"/>${rip}</g>
<g transform="translate(${kx} ${ky}) scale(${rtl ? -1.12 : 1.12} 1.12)"><path d="M-190 44H190" stroke="#0a4351" stroke-width="16" opacity=".55" stroke-linecap="round"/><path d="M-16 -36L-24 -92Q-22 -112 0 -112T26 -92L30 -26H-22Z" fill="#fff1d6"/><path d="M-22 -26L-24 -92Q-23 -110 -4 -112L0 -26Z" fill="#f4c94c"/><circle cx="4" cy="-134" r="21" fill="#7a3b26"/><path d="M-24 -138Q-20 -164 6 -164T32 -140L46 -132H-22Z" fill="#fff1d6"/><path d="M18 -90L62 -58L78 -86" stroke="#7a3b26" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -84L-46 -50" stroke="#7a3b26" stroke-width="13" stroke-linecap="round"/><path d="M-128 14L142 -122" stroke="#123a4a" stroke-width="8" stroke-linecap="round"/><path d="M-160 30l44 -34 12 18 -44 26zM176 -140l-44 34 -12 -18 44 -26z" fill="#123a4a"/><path d="M-200 -14Q-120 -34 0 -32T200 -16Q130 38 0 38T-200 -14Z" fill="#d8432b"/><path d="M-200 -14Q-90 6 0 6T200 -16Q130 38 0 38T-200 -14Z" fill="#a82d1b"/></g></g></svg>
<h1 class="abs" data-top="${head}" data-fit="76,330">${lines(t.headline)}</h1>
<div class="abs f"><p data-shrink="206"><b data-w="500">${lines(t.brand)}</b>${lines(t.body)}</p><span class="c" data-w="330">${lines(t.cta)}</span></div>`
  };
}
