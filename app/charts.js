// Hand-drawn SVG charts. No library: each function takes plain data and returns
// an SVG string with a <title> for accessibility. Colours come from the site
// palette so every chart looks like part of the site.

const TEAL = '#0e6b5c';
const TEAL_LIGHT = '#7fb8ad';
const AMBER = '#e8a13a';
const INK = '#17302c';
const MUTED = '#6b7d78';
const GRID = '#e3ddd2';

const fmt = (n, dp = 1) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** Vertical bars. labels: string[], values: number[]. */
export function barChart({ labels, values, unit = '', height = 260, highlight = -1 }) {
  const w = 640;
  const padL = 46;
  const padB = 34;
  const padT = 14;
  const plotH = height - padT - padB;
  const plotW = w - padL - 12;
  const max = Math.max(...values, 1);
  const bw = Math.min(44, (plotW / values.length) * 0.62);
  const gap = plotW / values.length;
  let bars = '';
  values.forEach((v, i) => {
    const h = Math.max(1, (v / max) * plotH);
    const x = padL + i * gap + (gap - bw) / 2;
    const y = padT + plotH - h;
    const col = i === highlight ? AMBER : TEAL;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${col}"><title>${esc(labels[i])}: ${fmt(v)} ${esc(unit)}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="${INK}">${fmt(v)}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(padT + plotH + 18).toFixed(1)}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1]
    .map((f) => {
      const y = padT + plotH * (1 - f);
      return `<line x1="${padL}" y1="${y}" x2="${w - 12}" y2="${y}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="${MUTED}">${fmt(max * f, 0)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

/** Line chart with points and a zero line when values cross zero. */
export function lineChart({ years, values, unit = '', height = 260, dp = 2 }) {
  const w = 640;
  const padL = 46;
  const padB = 30;
  const padT = 16;
  const plotH = height - padT - padB;
  const plotW = w - padL - 12;
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const x = (i) => padL + (i / (values.length - 1)) * plotW;
  const y = (v) => padT + ((hi - v) / span) * plotH;
  const zeroY = y(0);
  let grid = '';
  [0, 0.5, 1].forEach((f) => {
    const gy = padT + plotH * (1 - f);
    const val = lo + span * f;
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - 12}" y2="${gy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="10" fill="${MUTED}">${fmt(val, dp)}</text>`;
  });
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values
    .map(
      (v, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="${AMBER}" stroke="#fff" stroke-width="1.5"><title>${years[i]}: ${fmt(v, dp)} ${esc(unit)}</title></circle>`,
    )
    .join('');
  const labels = years
    .map((yr, i) => `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${yr}</text>`)
    .join('');
  const zero = lo < 0 ? `<line x1="${padL}" y1="${zeroY}" x2="${w - 12}" y2="${zeroY}" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3"/>` : '';
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">${grid}${zero}<polyline points="${points}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

/** Donut chart with a legend. parts: {name, share}[], share in percent. */
export function donutChart({ parts, size = 260 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const colours = [TEAL, AMBER, '#3a8f7d', '#c97e1e', '#94c2b8', '#5b7a72', '#d9b06a', '#8a9a94'];
  let a0 = -Math.PI / 2;
  let arcs = '';
  parts.forEach((p, i) => {
    const a1 = a0 + (p.share / 100) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colours[i % colours.length]}"><title>${esc(p.name)}: ${fmt(p.share)}%</title></path>`;
    a0 = a1;
  });
  const legend = parts
    .map(
      (p, i) =>
        `<li><span class="swatch" style="background:${colours[i % colours.length]}"></span>${esc(p.name)} — <strong>${fmt(p.share)}%</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" style="width:${size}px;max-width:100%;height:auto">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">100%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">of GDP</text></svg><ul class="legend">${legend}</ul></div>`;
}

/** Simple horizontal population bars (used for the top-provinces chart). */
export function hbarChart({ rows, unit = '' }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const items = rows
    .map(
      (r) => `<li><span class="hbar-label">${esc(r.label)}</span><span class="hbar-track"><span class="hbar-fill" style="width:${((r.value / max) * 100).toFixed(1)}%"></span></span><span class="hbar-value">${fmt(r.value)} ${esc(unit)}</span></li>`,
    )
    .join('');
  return `<ul class="hbars">${items}</ul>`;
}
