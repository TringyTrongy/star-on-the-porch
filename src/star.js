/** A five-pointed paper star, puffed out front and back. It has twenty panels, all the same triangle, every second one a mirror image. */
export const POINTS = 5, PANELS = POINTS * 4, NOTCH = 0.44, DEEP = 0.36, EDGE = 0.032;
const HALF = Math.PI / POINTS, sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], by = (a, k) => a.map((v) => v * k), len = (a) => Math.hypot(...a), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** One panel in space: the middle of the star, the tip of a point, and the notch beside it. */
export const MIDDLE = [0, 0, DEEP], TIP = [1, 0, 0], INNER = [NOTCH * Math.cos(HALF), NOTCH * Math.sin(HALF), 0];
export const ALONG = by(sub(TIP, MIDDLE), 1 / len(sub(TIP, MIDDLE)));
const side = sub(INNER, MIDDLE), up = sub(side, by(ALONG, dot(side, ALONG)));
export const ACROSS = by(up, 1 / len(up)), OUT = (() => { const n = cross(ALONG, ACROSS); return n[2] < 0 ? by(n, -1) : n; })();
/** The same panel laid flat on a table: middle at 0,0, tip along x. */
export const FLAT = [[0, 0], [len(sub(TIP, MIDDLE)), 0], [dot(side, ALONG), dot(side, ACROSS)]];
export const WIDE = FLAT[1][0], TALL = FLAT[2][1];
/** Light leaves the middle in direction d. Fold that direction the way the paper is folded, and say where on the one flat panel it lands. */
export function fold(d) { const a = Math.atan2(d[1], d[0]) - Math.PI / 2, s = 2 * HALF, w = Math.abs(a - s * Math.round(a / s)), r = Math.hypot(d[0], d[1]), f = [r * Math.cos(w), r * Math.sin(w), Math.abs(d[2])], t = dot(OUT, MIDDLE) / dot(OUT, f), p = sub(by(f, t), MIDDLE); return { x: dot(p, ALONG), y: dot(p, ACROSS), t }; }
/** All twenty panels in space, for checking and for drawing. */
export function panels() { const out = []; for (let k = 0; k < POINTS; k++) for (const m of [1, -1]) for (const z of [1, -1]) out.push([MIDDLE, TIP, INNER].map(([x, y, h]) => { const a = Math.PI / 2 + 2 * HALF * k, u = y * m; return [x * Math.cos(a) - u * Math.sin(a), x * Math.sin(a) + u * Math.cos(a), h * z]; })); return out; }
/** How far a flat point is inside the panel. Negative is outside. */
export function within(x, y) { let d = Infinity; for (let i = 0; i < 3; i++) { const [ax, ay] = FLAT[i], [bx, by2] = FLAT[(i + 1) % 3], l = Math.hypot(bx - ax, by2 - ay); d = Math.min(d, ((bx - ax) * (y - ay) - (by2 - ay) * (x - ax)) / l); } return d; }
/** A cut runs from one point to another and is widest in the middle. If both ends are the same it is a round hole. */
export const TISSUE = ['none', 'yellow', 'pink', 'green', 'blue'], MOST = 60;
export function cut(x1, y1, x2, y2, tissue = 0) { const q = (v) => Math.round(v * 500) / 500; return { x1: q(x1), y1: q(y1), x2: q(x2), y2: q(y2), tissue }; }
export const holes = (cuts) => cuts.length * PANELS;
/** Write the star into a link, and read it back. Places are kept to the nearest 1/500, two letters each. */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', PAPERS = 5;
const put = (n) => ABC[n >> 6] + ABC[n & 63], get = (s, i) => ABC.indexOf(s[i]) * 64 + ABC.indexOf(s[i + 1]);
export function write(paper, cuts) { return `1${paper}${cuts.map((c) => [c.x1, c.y1, c.x2, c.y2].map((v) => put(Math.max(0, Math.min(4095, Math.round(v * 500))))).join('') + c.tissue).join('')}`; }
export function read(s) { const m = /^1([0-4])((?:[A-Za-z0-9_-]{8}[0-4])*)$/.exec(s || ''); if (!m || m[2].length > 9 * MOST) return null; const cuts = []; for (let i = 0; i < m[2].length; i += 9) { const [a, b, c, d] = [0, 2, 4, 6].map((k) => get(m[2], i + k) / 500); if (within(a, b) < 0 || within(c, d) < 0) return null; cuts.push(cut(a, b, c, d, +m[2][i + 8])); } return { paper: +m[1], cuts }; }
/** Three stars to start from. `top` is how tall the panel is at x, with the edge left whole. */
const top = (x) => Math.min(x * FLAT[2][1] / FLAT[2][0], (WIDE - x) * FLAT[2][1] / (WIDE - FLAT[2][0])) - EDGE * 1.6, LOW = EDGE + 0.008, ring = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0));
export const READY = [
  { paper: 0, cuts: [...ring(7, (i, t) => { const x = 0.2 + t * 0.58; return cut(x, LOW + 0.012, x - 0.02 + t * 0.03, Math.max(LOW + 0.03, top(x) * 0.9), i % 2 ? 1 : 0); }), ...ring(6, (i, t) => cut(0.25 + t * 0.48, LOW, 0.25 + t * 0.48, LOW, 2))] },
  { paper: 1, cuts: [...ring(3, (i) => cut(0.15 + i * 0.07, LOW + 0.005 + i * 0.075, 0.4 + i * 0.03, LOW + 0.012 + i * 0.075, [0, 1, 3][i])), ...ring(5, (i) => cut(0.5 + i * 0.09, LOW, 0.5 + i * 0.09, LOW, i % 2 ? 4 : 1)), cut(0.5, 0.21, 0.76, 0.085, 0), cut(0.5, 0.13, 0.66, 0.085, 2)] },
  { paper: 3, cuts: [...ring(8, (i, t) => cut(0.12 + t * 0.76, LOW, 0.12 + t * 0.76, LOW, 1)), ...ring(4, (i) => cut(0.22 + i * 0.13, 0.085, 0.3 + i * 0.09, top(0.3 + i * 0.09) * 0.96, i % 2 ? 2 : 0)), cut(0.46, 0.245, 0.46, 0.245, 4)] },
].map((s) => ({ ...s, cuts: s.cuts.filter((c) => within(c.x1, c.y1) > EDGE && within(c.x2, c.y2) > EDGE) }));
