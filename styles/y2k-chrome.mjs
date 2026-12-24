import { lines, pic } from '../lib/kit.mjs';
export const meta = {
  name: 'Y2K chrome',
  suits: 'Drops, audio, streetwear, youth launches',
  look: 'Liquid-metal lettering and hardware lit by an SVG filter, over an electric blue sky with a wireframe globe.',
  fields: { brand: 'text', headline: 'text', body: 'text', cta: 'text' },
  art: 'Replaces the earbuds. A cut-out product on a transparent background.'
};
export const faces = {
  head: { latin: 'unbounded:900', cyrillic: 'unbounded:900', arabic: 'alexandria:900', nastaliq: 'noto-nastaliq-urdu:700', devanagari: 'baloo-2:800', han: 'noto-sans-sc:900', malayalam: 'baloo-chettan-2:800', tamil: 'baloo-thambi-2:800', telugu: 'anek-telugu:800', kannada: 'baloo-tamma-2:800', bengali: 'baloo-da-2:800', gujarati: 'baloo-bhai-2:800', gurmukhi: 'baloo-paaji-2:800', thai: 'kanit:900', hangul: 'black-han-sans:400', kana: 'dela-gothic-one:400', hebrew: 'secular-one:400', greek: 'noto-sans:900' },
  body: { latin: 'unbounded:500', cyrillic: 'unbounded:500', arabic: 'alexandria:500', nastaliq: 'noto-nastaliq-urdu:500', devanagari: 'mukta:500', han: 'noto-sans-sc:500', malayalam: 'noto-sans-malayalam:500', tamil: 'noto-sans-tamil:500', telugu: 'noto-sans-telugu:500', kannada: 'noto-sans-kannada:500', bengali: 'noto-sans-bengali:500', gujarati: 'noto-sans-gujarati:500', gurmukhi: 'noto-sans-gurmukhi:500', thai: 'noto-sans-thai:500', hangul: 'noto-sans-kr:500', kana: 'noto-sans-jp:500', hebrew: 'heebo:500', greek: 'noto-sans:500' }
};
const flare = (cx, cy, R) => `M${cx} ${cy - R}Q${cx} ${cy} ${cx + R} ${cy}Q${cx} ${cy} ${cx} ${cy + R}Q${cx} ${cy} ${cx - R} ${cy}Q${cx} ${cy} ${cx} ${cy - R}Z`;
export function render({ t, art, T, M, lang, script, rtl, w, h, story, st, sb, head, tr, hl, px }) {
  const gx = w / 2, gy = story ? 1090 : 800, gr = story ? 520 : 460;
  let globe = `<circle cx="${gx}" cy="${gy}" r="${gr}"/>`; for (const k of [.25, .55, .82]) globe += `<ellipse cx="${gx}" cy="${gy}" rx="${gr * k}" ry="${gr}"/>`;
  for (const k of [-.75, -.45, -.15, .15, .45, .75]) { const y = gy + gr * k, x = gr * Math.sqrt(1 - k * k); globe += `<ellipse cx="${gx}" cy="${y}" rx="${x}" ry="${x * .16}"/>`; }
  const bud = `<path d="M0 -118C78 -122 132 -66 128 8C125 66 88 96 60 106L44 262Q40 300 6 300Q-30 300 -28 260L-24 112C-86 98 -122 52 -120 -6C-118 -72 -66 -116 0 -118Z"/>`;
  const by = story ? 1010 : 735;
  return {
    keep: art ? [{ x: w / 2 - 300, y: by - 170, w: 600, h: 500 }] : [{ cx: w / 2 - 175, cy: by, r: 150 }, { cx: w / 2 + 190, cy: by + 40, r: 150 }, { x: w / 2 - 110, y: by + 150, w: 260, h: 230 }],
    css: `body{background:linear-gradient(#0a2bff 0%,#1f7bff 46%,#8fe6ff 100%);${T.body}color:#fff}
h1{${T.head}inset-inline:${story ? 60 : 48}px;top:${st}px;height:${story ? 420 : 400}px;line-height:${hl(.98)};text-align:center;filter:url(#ct);color:#fff;letter-spacing:${tr('-.05em')}}
.f{inset-inline:64px;bottom:${sb - 6}px;display:flex;justify-content:space-between;align-items:center;gap:36px}.f p{font-size:${px(30)}px;line-height:${M.b};color:#041a66;flex:1}
.c{background:#c8ff00;color:#041a66;border-radius:99px;padding:${script === 'nastaliq' ? 8 : 24}px 40px;font-size:${px(29)}px;line-height:${M.b};white-space:nowrap}.br{${T.head}font-size:1.3em;display:block;line-height:${script === 'nastaliq' ? 2.1 : 1.3}}`,
    html: `<svg class="abs" width="${w}" height="${h}"><defs>
<filter id="ch" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="26" result="b"/><feDiffuseLighting in="b" surfaceScale="44" diffuseConstant="1.05" lighting-color="#fff" result="d"><feDistantLight azimuth="250" elevation="38"/></feDiffuseLighting><feGaussianBlur in="d" stdDeviation="7" result="d2"/><feComponentTransfer in="d2" result="m"><feFuncR type="table" tableValues=".02 .16 .7 .98 .2 .5 .86 .97 1"/><feFuncG type="table" tableValues=".04 .22 .8 1 .3 .62 .92 .99 1"/><feFuncB type="table" tableValues=".28 .55 .95 1 .66 .9 1 1 1"/></feComponentTransfer><feComposite in="m" in2="SourceAlpha" operator="in" result="c"/><feSpecularLighting in="b" surfaceScale="16" specularConstant="1.3" specularExponent="46" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feGaussianBlur in="s" stdDeviation="5" result="sb"/><feComposite in="sb" in2="SourceAlpha" operator="in" result="s2"/><feMerge><feMergeNode in="c"/><feMergeNode in="s2"/></feMerge></filter>
<filter id="ct" x="-5%" y="-10%" width="110%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feDiffuseLighting in="b" surfaceScale="13" diffuseConstant="1.08" lighting-color="#fff" result="d"><feDistantLight azimuth="258" elevation="42"/></feDiffuseLighting><feGaussianBlur in="d" stdDeviation="1.6" result="d2"/><feComponentTransfer in="d2" result="m"><feFuncR type="table" tableValues=".05 .12 .5 .9 1 .55 .8 1 1"/><feFuncG type="table" tableValues=".08 .2 .64 .96 1 .7 .9 1 1"/><feFuncB type="table" tableValues=".36 .6 .9 1 1 .92 1 1 1"/></feComponentTransfer><feComposite in="m" in2="SourceAlpha" operator="in" result="c"/><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="o"/><feFlood flood-color="#03125c"/><feComposite in2="o" operator="in" result="ol"/><feMerge><feMergeNode in="ol"/><feMergeNode in="c"/></feMerge></filter></defs>
<g fill="none" stroke="#fff" stroke-width="3" opacity=".5">${globe}</g>
${art ? `<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dy="34" stdDeviation="26" flood-color="#04134f" flood-opacity=".5"/></filter>` + pic(art, { x: w / 2 - 300, y: by - 170, w: 600, h: 500 }, 'Mid', 'filter="url(#sh)"') : `<g filter="url(#ch)"><g transform="translate(${w / 2 - 175} ${by}) rotate(-20) scale(1.2)">${bud}</g></g><g filter="url(#ch)"><g transform="translate(${w / 2 + 190} ${by + 40}) rotate(16) scale(-1.2 1.2)">${bud}</g></g>
<g fill="#0b1a55"><ellipse cx="${w / 2 - 238}" cy="${by - 10}" rx="40" ry="62" transform="rotate(-20 ${w / 2 - 238} ${by - 10})"/><ellipse cx="${w / 2 + 250}" cy="${by + 34}" rx="40" ry="62" transform="rotate(16 ${w / 2 + 250} ${by + 34})"/></g>`}
<g fill="#fff"><path d="${flare(150, by - 210, 84)}"/><path d="${flare(935, by - 215, 58)}"/><path d="${flare(900, by + 300, 70)}"/><path d="${flare(205, by + 330, 46)}"/></g></svg>
<h1 class="abs" data-metal data-top="${head}" data-fit="90,236">${lines(t.headline)}</h1>
<div class="abs f"><p data-shrink="190"><span class="br">${lines(t.brand)}</span>${lines(t.body)}</p><span class="c" data-w="${rtl || M.track ? 380 : 400}">${lines(t.cta)}</span></div>`
  };
}
