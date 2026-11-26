// Angka Nusantara — charts.js
// Chart SVG digambar sendiri dari data (tanpa library eksternal).
// Semua chart memakai <svg> murni + <text> agar terbaca di screenshot.

const INK = '#1d1a16';
const ACCENT = '#b3402a';
const MUTED = '#8a8172';
const GRID = '#e2d8c4';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceNum(v) {
  return String(v).replace('.', ',');
}

// Chart garis / area dengan label sumbu dan nilai.
export function lineChart(series, opts = {}) {
  const w = opts.width || 760;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const pts = series.points;
  const ys = pts.map((p) => p.y);
  let lo = Math.min(...ys), hi = Math.max(...ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  lo -= span * 0.12; hi += span * 0.18;
  const iw = w - padL - padR, ih = h - padT - padB;
  const X = (i) => padL + (iw * i) / (pts.length - 1);
  const Y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}" class="axis">${niceNum(Math.round(v * 100) / 100)}</text>`;
  }
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const area = path + ` L${X(pts.length - 1).toFixed(1)},${padT + ih} L${padL},${padT + ih} Z`;
  let dots = '';
  pts.forEach((p, i) => {
    dots += `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4" fill="#f7f1e5" stroke="${ACCENT}" stroke-width="2.5"/>`
      + `<text x="${X(i)}" y="${Y(p.y) - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}" class="val">${niceNum(p.y)}</text>`;
  });
  let labels = '';
  pts.forEach((p, i) => {
    labels += `<text x="${X(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${MUTED}" class="axis">${esc(p.x)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(series.label)}">`
    + `<path d="${area}" fill="${ACCENT}" fill-opacity="0.08"/>`
    + grid
    + `<path d="${path}" fill="none" stroke="${ACCENT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels + `</svg>`;
}

// Chart batang horizontal dengan label nilai.
export function barChart(items, opts = {}) {
  const w = opts.width || 760;
  const rowH = opts.rowH || 34;
  const h = opts.height || (items.length * rowH + 46);
  const padL = opts.labelWidth || 190, padR = 64, padT = 10;
  const max = Math.max(...items.map((i) => i.value));
  let rows = '';
  items.forEach((it, i) => {
    const y = padT + i * rowH;
    const bw = ((w - padL - padR) * it.value) / max;
    rows += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(it.label)}</text>`
      + `<rect x="${padL}" y="${y + 3}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="2" fill="${it.color || ACCENT}"/>`
      + `<text x="${padL + bw + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="${INK}">${esc(it.display)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Diagram batang">${rows}</svg>`;
}

// Donat sederhana: pangsa pulau Jawa vs luar Jawa.
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, thick = 34;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let off = 0;
  let arcs = '';
  parts.forEach((p) => {
    const frac = p.value / total;
    const a0 = (off / total) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((off + p.value) / total) * Math.PI * 2 - Math.PI / 2;
    off += p.value;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="${thick}"/>`;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat">${arcs}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${esc(parts[0].display)}</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11.5" fill="${MUTED}">${esc(parts[0].label)}</text></svg>`;
}
