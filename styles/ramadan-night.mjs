import { lines, pic, polar, pts } from '../lib/kit.mjs';
export const meta = {
  name: 'Ramadan night',
  suits: 'Seasonal gifting, dates, perfume, hospitality',
  look: 'An arch cut from an eight-fold star lattice, a crescent, and one product lit like jewellery.',
  fields: { brand: 'text', headline: 'text', body: 'text', cta: 'text' },
  art: 'Replaces the date on the tray. A small object, cut out, that looks right standing on a plate.'
};
export const faces = {
  head: { vi: 'playfair-display:900', latin: 'gloock:400', cyrillic: 'yeseva-one:400', arabic: 'aref-ruqaa:700', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'rozha-one:400', han: 'noto-serif-sc:900', malayalam: 'noto-serif-malayalam:900', tamil: 'noto-serif-tamil:900', telugu: 'noto-serif-telugu:900', kannada: 'noto-serif-kannada:900', bengali: 'noto-serif-bengali:900', gujarati: 'noto-serif-gujarati:900', gurmukhi: 'noto-serif-gurmukhi:900', thai: 'chonburi:400', hangul: 'noto-serif-kr:900', kana: 'noto-serif-jp:900', hebrew: 'frank-ruhl-libre:900', greek: 'noto-serif:900' },
  body: { vi: 'be-vietnam-pro:500', latin: 'figtree:500', cyrillic: 'golos-text:500', arabic: 'ibm-plex-sans-arabic:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'noto-sans:500' }
};
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const S = 180, c = S / 2;
  const sq = (r, o) => pts([0, 1, 2, 3].map(i => polar(c, c, r, i * 90 + o)));
  const lattice = `<pattern id="l" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><g fill="none" stroke="#d9a94a" stroke-width="3"><polygon points="${sq(76, 0)}"/><polygon points="${sq(76, 45)}"/><circle cx="${c}" cy="${c}" r="30"/><path d="M${c} 0V14M${c} ${S}V${S - 14}M0 ${c}H14M${S} ${c}H${S - 14}M0 0L37 37M${S} 0L${S - 37} 37M0 ${S}L37 ${S - 37}M${S} ${S}L${S - 37} ${S - 37}"/></g><g fill="#d9a94a"><polygon points="${sq(17, 0)}"/><polygon points="${sq(17, 45)}"/></g></pattern>`;
  const aw = 800, ax = (w - aw) / 2, top = story ? 190 : 90, spring = top + 420;
  const arch = (k) => `M${ax + k} ${h}V${spring}C${ax + k} ${spring - 190} ${w / 2 - 150} ${top + 130 + k} ${w / 2} ${top + k * 1.2}C${w / 2 + 150} ${top + 130 + k} ${ax + aw - k} ${spring - 190} ${ax + aw - k} ${spring}V${h}Z`;
  const dy = story ? 1150 : 898;
  // The inner gold rule as a polygon, so copy can be kept inside the arch
  const k = 24, half = []; for (let i = 0; i <= 24; i++) { const u = i / 24, v = 1 - u, b = (p, q, r, s) => v * v * v * p + 3 * v * v * u * q + 3 * v * u * u * r + u * u * u * s; half.push([b(ax + k, ax + k, w / 2 - 150, w / 2), b(spring, spring - 190, top + 130 + k, top + k * 1.2)]); }
  const inside = [[ax + k, h], ...half, ...half.slice(0, -1).reverse().map(([x, y]) => [w - x, y]), [ax + aw - k, h]];
  const stars = [[290, 420, 5], [770, 350, 4], [820, 560, 6], [240, 600, 4], [640, 325, 3], [330, 290 + 60, 3]].map(([x, y, q]) => `<circle cx="${x}" cy="${y + (story ? 110 : 0)}" r="${q}" fill="#f6dfa6"/>`).join('');
  return {
    inside, keep: [{ x: w / 2 - 330, y: dy - (art ? 190 : 92), w: 660, h: art ? 355 : 257 }],
    css: `body{background:#0d1c3a;color:#f8ead0;${T.body}text-align:center}
h1{${T.head}inset-inline:212px;top:${story ? 590 : 384}px;height:245px;line-height:${hl(1.05)};letter-spacing:${tr('-.015em')}}
.f{inset-inline:172px;bottom:${story ? sb : script === 'nastaliq' ? 40 : 50}px}.f p{font-size:${px(34)}px;line-height:${script === 'nastaliq' ? 1.8 : M.b}}.f b{${T.head}display:block;font-size:${script === 'nastaliq' ? 42 : px(56)}px;color:#f0c566;line-height:${script === 'nastaliq' ? 2.1 : 1.3}}.c{display:block;font-size:${px(32)}px;line-height:${M.b};color:#f0c566;margin-top:${script === 'nastaliq' ? 0 : 8}px}`,
    html: `<svg class="abs" width="${w}" height="${h}"><defs>${lattice}<linearGradient id="n" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#12294f"/><stop offset=".62" stop-color="#1d3f6c"/><stop offset="1" stop-color="#0c1a35"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#ffcf73" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf73" stop-opacity="0"/></radialGradient>
<linearGradient id="dt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e79a3c"/><stop offset=".35" stop-color="#a9561b"/><stop offset=".75" stop-color="#5a240c"/><stop offset="1" stop-color="#2f1007"/></linearGradient><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#6f4712"/><stop offset=".25" stop-color="#f1cd7a"/><stop offset=".5" stop-color="#b57c26"/><stop offset=".78" stop-color="#ffe6a6"/><stop offset="1" stop-color="#6f4712"/></linearGradient>
<clipPath id="dc"><path id="dp" d="M-232 6C-226 -62 -120 -98 6 -94C132 -90 226 -52 232 4C236 58 132 92 0 94C-128 96 -238 66 -232 6Z"/></clipPath></defs>
<rect width="${w}" height="${h}" fill="url(#l)" opacity=".62"/><path d="${arch(-26)}" fill="#0d1c3a"/><path d="${arch(-14)}" fill="#d9a94a"/><path d="${arch(0)}" fill="url(#n)"/><path d="${arch(16)}" fill="none" stroke="#d9a94a" stroke-width="3" opacity=".7"/>
${stars}<path d="M${w / 2 + 34} ${top + 96}a62 62 0 1 0 28 96a50 50 0 1 1 -28 -96z" fill="#f6dfa6"/>
<circle cx="${w / 2}" cy="${dy}" r="400" fill="url(#gl)"/>
<g transform="translate(${w / 2} ${dy + 92})"><ellipse cy="46" rx="330" ry="46" fill="#050c1d" opacity=".55"/><path d="M-330 -4C-300 60 -130 74 0 74S300 60 330 -4Z" fill="url(#br)"/><ellipse cy="-4" rx="330" ry="54" fill="#5d3c10"/><ellipse cy="-4" rx="330" ry="54" fill="none" stroke="url(#br)" stroke-width="12"/><ellipse cy="6" rx="262" ry="34" fill="#2a1807" opacity=".75"/></g>
${art ? pic(art, { x: w / 2 - 230, y: dy - 190, w: 460, h: 295 }, 'Max') : `<g transform="translate(${w / 2} ${dy + 6}) rotate(-7)"><use href="#dp" fill="url(#dt)"/><g clip-path="url(#dc)"><g fill="none" stroke="#3a1407" stroke-width="6" opacity=".38" stroke-linecap="round"><path d="M-196 -14C-110 -52 40 -30 196 -22"/><path d="M-204 22C-90 -8 60 30 206 10"/><path d="M-160 54C-60 34 70 62 170 42"/><path d="M-120 -58C-40 -72 60 -62 130 -58"/></g><path d="M-150 -62C-70 -88 60 -84 120 -66C40 -74 -60 -70 -150 -62Z" fill="#ffe9bf" opacity=".85"/></g><path d="M-230 2q-26 -4 -36 -20q30 -4 42 8z" fill="#c99a55"/></g>`}</svg>
<h1 class="abs" data-top="${story ? 592 : 392}" data-fit="50,${M.track ? 98 : 118}">${lines(t.headline)}</h1><div class="abs f"><b>${lines(t.brand)}</b><p>${lines(t.body)}</p><span class="c nw" data-w="730">${lines(t.cta)}</span></div>`
  };
}
