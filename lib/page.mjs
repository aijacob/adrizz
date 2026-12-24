// These functions run inside the page, so they cannot use anything outside themselves.

export function addInk() {
  const pen = document.createElement('canvas').getContext('2d');
  // Where the ink of each line really is, not the box the browser reserves for it
  window.inkOf = node => {
    const el = node.parentElement, cs = getComputedStyle(el), g = document.createRange(); g.selectNodeContents(node);
    pen.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const s = cs.textTransform === 'uppercase' ? node.data.toUpperCase() : node.data, m = pen.measureText(s.trim());
    const A = m.fontBoundingBoxAscent, all = A + m.fontBoundingBoxDescent;
    return [...g.getClientRects()].filter(r => r.width > 1).map(r => { const k = r.height / all, base = r.top + A * k; return { l: r.left, r: r.right, t: base - m.actualBoundingBoxAscent * k, b: base + m.actualBoundingBoxDescent * k }; });
  };
}

export async function fitPage() {
  const faces = [...document.fonts];
  await Promise.all(faces.map(f => f.load().catch(() => { })));
  await document.fonts.ready;
  const range = el => { const g = document.createRange(); g.selectNodeContents(el); return g; };
  const flat = (el, fn) => { const t = el.closest('[data-tilt]'), was = t?.style.transform; if (t) t.style.transform = 'none'; const r = fn(); if (t) t.style.transform = was; return r; };
  const size = el => parseFloat(getComputedStyle(el).fontSize);
  const step = (el, over, floor) => { let s = size(el); const min = s * floor; while (over() && s > min) el.style.fontSize = (s -= .5) + 'px'; if (over()) el.dataset.over = 1; };
  // [data-fit="min,max"]: the largest size at which the text fits its box
  for (const el of document.querySelectorAll('[data-fit]')) flat(el, () => {
    let [lo, hi] = el.dataset.fit.split(',').map(Number);
    const cs = getComputedStyle(el), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const fits = s => { el.style.fontSize = s + 'px'; return range(el).getBoundingClientRect().width <= el.clientWidth - pad + 1 && el.scrollHeight <= el.clientHeight + 1; };
    while (hi - lo > 1) { const m = (lo + hi) / 2; fits(m) ? lo = m : hi = m; }
    if (!fits(lo)) el.dataset.over = 1;
  });
  // [data-w="max"]: single lines. [data-rows]: receipt rows. [data-word]: columns too narrow for a long word
  for (const el of document.querySelectorAll('[data-w]')) step(el, () => flat(el, () => range(el).getBoundingClientRect().width) > +el.dataset.w, .5);
  for (const el of document.querySelectorAll('[data-rows]')) step(el, () => [...el.children].some(r => r.scrollWidth > r.clientWidth + 1), .5);
  for (const el of document.querySelectorAll('[data-word]')) step(el, () => el.scrollWidth > el.clientWidth + 1, .5);
  // [data-shrink="maxHeight"]: paragraphs step down instead of pushing into the art
  for (const el of document.querySelectorAll('[data-shrink]')) step(el, () => flat(el, () => el.getBoundingClientRect().height) > +el.dataset.shrink + 1, .5);
  // [data-top="y"]: whatever the script, the first line's ink starts exactly here
  for (const el of document.querySelectorAll('[data-top]')) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let top = Infinity;
    while (w.nextNode()) if (w.currentNode.data.trim()) for (const b of window.inkOf(w.currentNode)) top = Math.min(top, b.t);
    if (top < Infinity) el.style.top = el.offsetTop + (+el.dataset.top - top) + 'px';
  }
  if (window.paint) await window.paint();
}

export function checkPage({ w, h, safe, keep, inside, min, slack }) {
  const out = [], inkOf = window.inkOf, short = s => s.trim().replace(/\s+/g, ' ').slice(0, 32);
  const items = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, el = n.parentElement; if (n.data.trim() && !el.closest('script,style,[aria-hidden]')) items.push({ n, el, tilt: el.closest('[data-tilt]') }); }
  for (const it of items) {
    it.ink = inkOf(it.n); const say = short(it.n.data), f = parseFloat(getComputedStyle(it.el).fontSize);
    if (f < min) out.push(`too small to read on a phone (${f.toFixed(0)}px, needs ${min}): ${say}`);
    if (it.ink.some(b => b.l < safe.side || b.r > w - safe.side || b.t < safe.top || b.b > h - safe.bottom)) out.push(`outside the safe area: ${say}`);
    if (it.tilt) continue;
    if (it.ink.some(b => keep.some(k => k.r ? Math.hypot(Math.max(b.l - k.cx, 0, k.cx - b.r), Math.max(b.t - k.cy, 0, k.cy - b.b)) < k.r : b.l < k.x + k.w && b.r > k.x && b.t < k.y + k.h && b.b > k.y))) out.push(`runs into the picture: ${say}`);
    const within = (x, y) => { let c = false; for (let i = 0, j = inside.length - 1; i < inside.length; j = i++) { const [a, p] = inside[i], [d, q] = inside[j]; if (p > y !== q > y && x < (d - a) * (y - p) / (q - p) + a) c = !c; } return c; };
    if (inside && it.ink.some(b => ![[b.l, b.t], [b.r, b.t], [b.l, b.b], [b.r, b.b]].every(c => within(...c)))) out.push(`crosses the frame: ${say}`);
  }
  // Copy against copy, with tilted cards laid flat first
  for (const t of document.querySelectorAll('[data-tilt]')) t.style.transform = 'none';
  for (const it of items) it.ink = inkOf(it.n);
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j]; if (a.tilt !== b.tilt) continue;
    const room = slack[a.el === b.el ? 0 : 1]; // how far line boxes may cross before letters do
    if (a.ink.some(p => b.ink.some(q => Math.min(p.r, q.r) - Math.max(p.l, q.l) > 2 && Math.min(p.b, q.b) - Math.max(p.t, q.t) > 1 + room * Math.min(p.b - p.t, q.b - q.t)))) out.push(`overlaps: ${short(a.n.data)} / ${short(b.n.data)}`);
  }
  for (const e of document.querySelectorAll('[data-box]')) if (e.scrollHeight > e.clientHeight + 4) out.push('there is more copy than the layout can hold');
  for (const e of document.querySelectorAll('[data-over]')) out.push(`too long for its space: ${short(e.textContent)}`);
  for (const t of document.querySelectorAll('[data-tilt]')) t.style.transform = '';
  return [...new Set(out)];
}

// Takes a picture of the ad without its text, and compares each line of copy with what is behind it
export async function checkContrast(shot) {
  const i = new Image(); i.src = 'data:image/png;base64,' + shot; await i.decode();
  const k = i.naturalWidth / innerWidth, c = new OffscreenCanvas(i.naturalWidth, i.naturalHeight), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
  const lum = (r, g, b) => { const f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const out = new Set(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode, el = n.parentElement; if (!n.data.trim() || el.closest('script,style,[aria-hidden],[data-metal]')) continue;
    const size = parseFloat(getComputedStyle(el).fontSize), ink = lum(...el.dataset.ink.match(/[\d.]+/g).slice(0, 3).map(Number)), behind = [];
    const trim = el.closest('[data-tilt]') ? .25 : 0; // a tilted line's box has corners the letters never reach
    for (const r of window.inkOf(n)) { const e = (r.b - r.t) * trim, b = { l: r.l + e, r: r.r - e, t: r.t + e, b: r.b - e }, X = Math.max(0, b.l * k | 0), Y = Math.max(0, b.t * k | 0), W = Math.min(c.width - X, (b.r - b.l) * k | 0), H = Math.min(c.height - Y, (b.b - b.t) * k | 0); if (W < 1 || H < 1) continue; const d = x.getImageData(X, Y, W, H).data; for (let p = 0; p < d.length; p += 4 * 7) behind.push(lum(d[p], d[p + 1], d[p + 2])); }
    if (!behind.length) continue;
    behind.sort((a, b) => a - b); const at = q => behind[Math.min(behind.length - 1, behind.length * q | 0)], vs = l => (Math.max(l, ink) + .05) / (Math.min(l, ink) + .05), say = n.data.trim().slice(0, 32);
    const ratio = Math.min(vs(at(.1)), vs(at(.5)), vs(at(.9))), need = size >= 28 ? 3 : 4.5;
    if (size < 60 && at(.9) - at(.1) > .3) out.add(`sits on a busy background: ${say}`);
    else if (size < 60 ? ratio < need : vs(at(.5)) < 3) out.add(`low contrast (${ratio.toFixed(1)}, needs ${need}): ${say}`);
  }
  return [...out];
}

// Turns the brief's picture into pixels and trims the empty space around it, so it stands where the style puts it
export async function preparePicture(src) {
  const i = new Image(); i.src = src; await i.decode();
  const w0 = i.naturalWidth || 1000, h0 = i.naturalHeight || 1000, k = src.startsWith('data:image/svg') ? 1600 / Math.max(w0, h0) : Math.min(1, 2400 / Math.max(w0, h0));
  const c = document.createElement('canvas'); c.width = Math.round(w0 * k); c.height = Math.round(h0 * k);
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data; let l = c.width, r = -1, t = c.height, b = -1;
  for (let y = 0; y < c.height; y++) for (let q = 0; q < c.width; q++) if (d[(y * c.width + q) * 4 + 3] > 12) { if (q < l) l = q; if (q > r) r = q; if (y < t) t = y; if (y > b) b = y; }
  if (r < 0) throw new Error('empty');
  const o = document.createElement('canvas'); o.width = r - l + 1; o.height = b - t + 1; o.getContext('2d').drawImage(c, -l, -t);
  return { art: o.toDataURL('image/png'), ratio: o.width / o.height };
}
