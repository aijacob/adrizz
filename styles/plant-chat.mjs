import { lines, pic } from '../lib/kit.mjs';
export const meta = {
  name: 'Object chat',
  suits: 'Smart home, services, anything with a personality',
  look: 'The product texts the customer. Oversized bubbles, one drawn character, no imitation of a real messaging app.',
  fields: { brand: 'text', chat: 'chat', headline: 'text', body: 'text', cta: 'text' },
  art: 'Replaces the plant. The thing that is doing the texting, cut out, standing on the floor.'
};
export const faces = {
  head: { vi: 'be-vietnam-pro:800', latin: 'figtree:800', cyrillic: 'golos-text:800', arabic: 'ibm-plex-sans-arabic:700', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'mukta:800', han: 'noto-sans-sc:900', malayalam: 'baloo-chettan-2:800', tamil: 'baloo-thambi-2:800', telugu: 'baloo-tammudu-2:800', kannada: 'baloo-tamma-2:800', bengali: 'baloo-da-2:800', gujarati: 'baloo-bhai-2:800', gurmukhi: 'baloo-paaji-2:800', thai: 'kanit:900', hangul: 'noto-sans-kr:900', kana: 'noto-sans-jp:900', hebrew: 'secular-one:400', greek: 'noto-sans:800' },
  body: { vi: 'be-vietnam-pro:600', latin: 'figtree:600', cyrillic: 'golos-text:600', arabic: 'ibm-plex-sans-arabic:600', nastaliq: 'noto-nastaliq-urdu:600', devanagari: 'mukta:700', han: 'noto-sans-sc:700', malayalam: 'noto-sans-malayalam:600', tamil: 'noto-sans-tamil:600', telugu: 'noto-sans-telugu:600', kannada: 'noto-sans-kannada:600', bengali: 'noto-sans-bengali:600', gujarati: 'noto-sans-gujarati:600', gurmukhi: 'noto-sans-gurmukhi:600', thai: 'noto-sans-thai:600', hangul: 'noto-sans-kr:600', kana: 'noto-sans-jp:600', hebrew: 'heebo:600', greek: 'noto-sans:600' }
};
const leaf = (x, y, r, s, a, b) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-30 -40 -92 -70 -84 -142C-80 -186 -44 -196 -30 -222C-18 -246 18 -246 30 -222C44 -196 80 -186 84 -142C92 -70 30 -40 0 0Z" fill="${a}"/><path d="M0 0C30 -40 92 -70 84 -142C80 -186 44 -196 30 -222C20 -240 8 -244 0 -242Z" fill="${b}"/><path d="M0 0V-226M0 -58L-52 -104M0 -58L52 -104M0 -112L-54 -158M0 -112L54 -158M0 -166L-30 -200M0 -166L30 -200" stroke="#cfe8a0" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const py = story ? 1195 : 1000, cx = rtl ? 235 : w - 235, up = art ? 330 : 305;
  return {
    keep: [{ x: cx - 175, y: py - up, w: 350, h: up + 40 }, { x: cx - 160, y: py + 40, w: 320, h: 225 }],
    css: `body{background:#ffc9d6;${T.body}color:#17301f}
.ch{inset-inline:56px;top:${story ? st + (script === 'nastaliq' ? 20 : 6) : 56}px;display:flex;flex-direction:column;gap:${script === 'nastaliq' ? 10 : story ? 20 : 14}px;align-items:flex-start}
.m{font-size:${px(46)}px;line-height:${script === 'nastaliq' ? 1.75 : 1.28};padding:${script === 'nastaliq' ? '12px 38px 20px' : '21px 38px'};border-radius:46px;background:#fff;max-width:900px}.m.in+.m.in{margin-top:-4px}.m.in{border-end-start-radius:12px}.m.out{align-self:flex-end;background:#17301f;color:#fff;border-end-end-radius:12px}
.f{inset-inline-start:64px;width:520px;bottom:${sb}px}h1{${T.head}font-size:${script === 'nastaliq' ? 52 : script === 'cyrillic' ? 66 : 76}px;line-height:${script === 'nastaliq' ? 2.15 : hl(1)};letter-spacing:${tr('-.035em')};white-space:nowrap}.f p{font-size:${px(31)}px;line-height:${M.b};margin:${script === 'nastaliq' ? 10 : 18}px 0 ${script === 'nastaliq' ? 16 : 24}px}.c{display:inline-block;background:#e8432e;color:#fff;font-size:${px(32)}px;line-height:${M.b};padding:${script === 'nastaliq' ? 8 : 19}px 38px;border-radius:99px;white-space:nowrap}`,
    html: `<svg class="abs" width="${w}" height="${h}"><rect y="${py + 225}" width="${w}" height="${h}" fill="#ffaec2"/><g transform="${rtl ? `translate(${w} 0) scale(-1 1)` : ''}"><g transform="translate(${w - 235} ${py})${art ? '' : ' scale(.94)'}">
<ellipse cy="262" rx="190" ry="24" fill="#d9738e" opacity=".55"/>
${art ? '' : `<path d="M-6 70C-14 -40 8 -120 -6 -210" stroke="#7a4b2a" stroke-width="17" fill="none" stroke-linecap="round"/>
${leaf(-6, 30, -112, .74, '#2f7d45', '#26693a')}${leaf(0, 20, 108, .76, '#2f7d45', '#26693a')}${leaf(-8, -60, -66, .86, '#3b9453', '#2f7d45')}${leaf(2, -80, 60, .84, '#3b9453', '#2f7d45')}${leaf(-6, -150, -24, .84, '#4aa862', '#3b9453')}${leaf(-2, -160, 26, .78, '#4aa862', '#3b9453')}
<path d="M-142 60H142L112 246Q108 262 90 262H-90Q-108 262 -112 246Z" fill="#e8432e"/><path d="M60 60H142L112 246Q108 262 90 262H20Q52 200 60 60Z" fill="#c22f1d"/><rect x="-158" y="38" width="316" height="52" rx="12" fill="#f25a44"/><path d="M70 38H146q12 0 12 12v28q0 12-12 12H64q8-26 6-52z" fill="#d43c28"/>
<circle cx="-46" cy="146" r="15" fill="#17301f"/><circle cx="34" cy="146" r="15" fill="#17301f"/><circle cx="-41" cy="141" r="5" fill="#fff"/><circle cx="39" cy="141" r="5" fill="#fff"/><path d="M-30 190q24 -22 48 0" stroke="#17301f" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M112 48V-66" stroke="#fff" stroke-width="13" stroke-linecap="round"/><rect x="86" y="-120" width="52" height="68" rx="18" fill="#fff"/><circle cx="112" cy="-90" r="9" fill="#1ec15a"/>`}</g></g>${art ? pic(art, { x: cx - 195, y: py - 330, w: 390, h: 592 }, 'Max') : ''}</svg>
<div class="abs ch">${t.chat.map(([d, m]) => `<div class="m ${d}">${lines(m)}</div>`).join('')}</div>
<div class="abs f"><h1 data-w="520">${lines(t.headline)}</h1><p data-shrink="150">${lines(t.body)}</p><span class="c" data-w="440">${lines(t.cta)}</span></div>`
  };
}
