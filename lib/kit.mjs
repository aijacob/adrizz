export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const lines = s => esc(s).replace(/\n/g, '<br>');
// Repeatable randomness, so the same brief always gives the same ad
export function rng(seed = 7) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
export const pts = a => a.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
// The brief's own product picture, fitted inside a box. anchor: Mid or Max (stands on the bottom edge)
export const pic = (art, { x, y, w, h }, anchor = 'Mid', attr = '') => `<image href="${art}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidY${anchor} meet" ${attr}/>`;
