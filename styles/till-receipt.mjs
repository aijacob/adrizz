import { lines, pic, rng } from '../lib/kit.mjs';
export const meta = {
  name: 'Till receipt',
  suits: 'Food, bundles, pricing, "what you get" lists',
  look: 'A thermal receipt lying on a gingham cloth. The joke lives in the line items.',
  fields: { brand: 'text', headline: 'text', body: 'text', items: 'rows', total: 'pair', cta: 'text' },
  art: 'Replaces the fork beside the receipt. Tall, narrow objects work best.'
};
export const faces = {
  head: { vi: 'jetbrains-mono:800', latin: 'martian-mono:700', cyrillic: 'martian-mono:700', arabic: 'ibm-plex-sans-arabic:700', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'mukta:800', han: 'noto-sans-sc:900', malayalam: 'anek-malayalam:800', tamil: 'anek-tamil:800', telugu: 'anek-telugu:800', kannada: 'anek-kannada:800', bengali: 'anek-bangla:800', gujarati: 'anek-gujarati:800', gurmukhi: 'anek-gurmukhi:800', thai: 'noto-sans-thai:900', hangul: 'noto-sans-kr:900', kana: 'noto-sans-jp:900', hebrew: 'heebo:900', greek: 'jetbrains-mono:800' },
  body: { vi: 'jetbrains-mono:500', latin: 'martian-mono:400', cyrillic: 'martian-mono:400', arabic: 'ibm-plex-sans-arabic:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'jetbrains-mono:500' }
};
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const r = rng(11), W = 760, top = story ? 262 : 58, H = story ? 1330 : 1240;
  const zig = (y, d) => { let s = ''; for (let x = 0; x <= W; x += 20) s += `L${x} ${y + ((x / 20) % 2 ? d : 0)}`; return s; };
  const back = []; for (let x = W; x >= 0; x -= 20) back.push(`L${x} ${H + ((x / 20) % 2 ? 12 : 0)}`);
  const shape = `M0 0${zig(0, 12)}${back.join('')}Z`;
  let bars = '', x = 0; while (x < 560) { const b = 3 + Math.floor(r() * 4) * 3; bars += `<rect x="${x}" width="${b}" height="96"/>`; x += b + 3 + Math.floor(r() * 3) * 3; }
  const fork = `<g fill="#d9dde0"><path d="M0 0h9v150q0 14 9 14t9-14V0h9v150q0 14 9 14t9-14V0h9v150q0 14 9 14t9-14V0h9v170q0 62-34 78l8 560q0 26-15 26t-15-26l8-560Q0 232 0 170z"/><path d="M34 250l8 560q0 20-11 24-8-6-8-24l4-556z" fill="#a9b0b5"/></g>`;
  const row = ([a, b], c = '') => `<div class="row ${c}"><span>${lines(a)}</span><i></i><span>${lines(b)}</span></div>`;
  return {
    css: `body{background:#f7f4ee;${T.body}color:#1d1b1a}
.pap{left:${rtl ? 74 : 246}px;top:${top}px;width:${W}px;height:${H}px;transform:rotate(${rtl ? 1.6 : -1.6}deg)}
.in>*{flex:none}.in{inset:0;padding:${story ? 62 : 44}px 50px 46px;display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:space-between}
.br{${T.head}font-size:${px(82)}px;line-height:${hl(1.1)};letter-spacing:${tr('-.05em')}}h1{${T.head}font-size:${px(M.track ? 32 : 42)}px;line-height:${M.b};letter-spacing:${tr('-.05em')};white-space:nowrap}
.rows{width:100%;font-size:${px(M.track ? 27 : 35)}px}.row{display:flex;align-items:baseline;width:100%;line-height:${script === 'nastaliq' ? 2.2 : M.track ? (story ? 2.6 : 2.4) : (story ? 2.1 : 1.85)};letter-spacing:${tr('-.065em')};white-space:nowrap}.row i{flex:1;min-width:20px;border-bottom:3px dotted #8b8580;margin:0 10px}
.tot{white-space:nowrap;${T.head}font-size:${px(M.track ? 48 : 58)}px;line-height:${script === 'nastaliq' ? 1.9 : 1.4};border-block:4px dashed #1d1b1a;padding:${script === 'nastaliq' ? 0 : 14}px 0}.tot i{border:0}
p{font-size:${Math.max(26, px(M.track ? 27 : 31))}px;line-height:${M.b};letter-spacing:${tr('-.05em')};max-width:650px}.cta{${T.head}font-size:${px(M.track ? 29 : 38)}px;line-height:${M.b};letter-spacing:${tr('-.05em')};background:#1d1b1a;color:#fff;padding:${script === 'nastaliq' ? '14px 20px 20px' : '18px 20px'};width:100%}`,
    html: `<svg class="abs" width="${w}" height="${h}"><defs><pattern id="g" width="108" height="108" patternUnits="userSpaceOnUse"><rect width="108" height="108" fill="#fbf7f0"/><rect width="54" height="108" fill="#d8232a" opacity=".55"/><rect width="108" height="54" fill="#d8232a" opacity=".55"/></pattern>
<filter id="s" x="-20%" y="-10%" width="150%" height="130%"><feDropShadow dx="${rtl ? -16 : 16}" dy="22" stdDeviation="14" flood-color="#3a0508" flood-opacity=".42"/></filter></defs><rect width="${w}" height="${h}" fill="url(#g)"/>
${art ? pic(art, { x: rtl ? 862 : 24, y: story ? 560 : 250, w: 194, h: 700 }, 'Mid', 'filter="url(#s)"') : `<g filter="url(#s)" transform="translate(${rtl ? 906 : 84} ${story ? 520 : 250}) rotate(${rtl ? 5 : -5})">${fork}</g>`}</svg>
<div class="abs pap" data-tilt><svg class="abs" width="${W}" height="${H + 14}" style="overflow:visible"><defs><linearGradient id="p" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".31" stop-color="#fdfcfa"/><stop offset=".33" stop-color="#ece9e4"/><stop offset=".36" stop-color="#fcfbf9"/><stop offset=".71" stop-color="#fbfaf7"/><stop offset=".73" stop-color="#e9e6e0"/><stop offset=".76" stop-color="#fbfaf8"/><stop offset="1" stop-color="#f3f0eb"/></linearGradient></defs><path d="${shape}" fill="url(#p)" filter="url(#s)"/></svg>
<div class="abs in" data-box><div class="br">${lines(t.brand)}</div><h1 class="nw" data-w="640">${lines(t.headline)}</h1><div class="rows" data-rows>${t.items.map(i => row(i)).join('')}</div>${row(t.total, 'tot')}<p>${lines(t.body)}</p><svg class="bar" width="560" height="96" viewBox="0 0 560 96" preserveAspectRatio="none" style="height:${story ? 120 : 92}px" fill="#1d1b1a">${bars}</svg><div class="cta nw" data-w="620">${lines(t.cta)}</div></div></div>`
  };
}
