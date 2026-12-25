// Grafieken als SVG. Eén reeks per grafiek; veeg of tik om een waarde af te lezen.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const num = (n, digits = 2) => n.toLocaleString('nl-NL', { maximumFractionDigits: digits });

function ticks(min, max) {
  const raw = (max - min || Math.abs(max) || 1) / 3;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw);
  const out = [];
  for (let v = Math.floor(min / step) * step; ; v += step) {
    out.push(v);
    if (v >= max - step * 1e-6) break;
  }
  if (out.length === 1) out.push(out[0] + step);
  return out;
}

// points: [{ ts, label, value }], oud naar nieuw
export function chart({ title, kind, points, unit, digits = 1 }) {
  const W = Math.max(240, Math.min(window.innerWidth, 600) - 64);
  const H = 170, top = 10, bottom = 24, left = 54, right = 10;
  const values = points.map((p) => p.value);
  const scale = kind === 'bar' ? ticks(0, Math.max(...values, 1)) : ticks(Math.min(...values), Math.max(...values));
  const lo = scale[0], hi = scale[scale.length - 1];
  const y = (v) => top + (1 - (v - lo) / (hi - lo)) * (H - top - bottom);
  const base = H - bottom;
  const inner = W - left - right;
  const t0 = points[0].ts, t1 = points[points.length - 1].ts;
  const slot = inner / points.length;
  const x = (p, i) => (kind === 'bar' ? left + slot * (i + 0.5)
    : t1 === t0 ? left + inner / 2 : left + 6 + ((p.ts - t0) / (t1 - t0)) * (inner - 12));
  const marks = points.map((p, i) => ({ x: x(p, i), y: y(p.value), label: p.label, text: `${num(p.value, digits)} ${unit}` }));

  const grid = scale.map((v) => `<line class="grid" x1="${left}" x2="${W - right}" y1="${y(v)}" y2="${y(v)}"/>
    <text x="${left - 8}" y="${y(v) + 4}" text-anchor="end">${num(v)}</text>`).join('');

  let body;
  if (kind === 'bar') {
    const w = Math.min(24, slot - 4);
    body = marks.map((m, i) => {
      const h = base - m.y;
      const r = Math.min(4, h);
      const bar = h > 0
        ? `<path class="bar" data-i="${i}" d="M${m.x - w / 2} ${base}v${-(h - r)}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/>` : '';
      return `${bar}${i % 2 === (marks.length - 1) % 2 ? `<text x="${m.x}" y="${H - 6}" text-anchor="middle">${esc(m.label)}</text>` : ''}`;
    }).join('');
  } else {
    const last = marks[marks.length - 1];
    body = `<polyline class="line" points="${marks.map((m) => `${m.x},${m.y}`).join(' ')}"/>
      <line class="cursor" x1="${last.x}" x2="${last.x}" y1="${top}" y2="${base}"/>
      <circle class="dot" r="5" cx="${last.x}" cy="${last.y}"/>
      ${marks.length > 1 ? `<text x="${left}" y="${H - 6}">${esc(marks[0].label)}</text>` : ''}
      <text x="${W - right}" y="${H - 6}" text-anchor="end">${esc(last.label)}</text>`;
  }
  const last = marks[marks.length - 1];
  const spoken = `${title}. ${marks.map((m) => `${m.label}: ${m.text}`).join('; ')}`;
  return `<figure class="chart card" data-marks="${esc(JSON.stringify(marks))}">
    <figcaption><span>${esc(title)}</span><span class="readout"><b>${esc(last.text)}</b> <span>${esc(last.label)}</span></span></figcaption>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spoken)}">${grid}${body}</svg>
  </figure>`;
}

function scrub(e) {
  const svg = e.target.closest && e.target.closest('.chart svg');
  if (!svg) return;
  const figure = svg.closest('.chart');
  const marks = JSON.parse(figure.dataset.marks);
  const box = svg.getBoundingClientRect();
  const px = (e.clientX - box.left) * (svg.viewBox.baseVal.width / box.width);
  let best = 0;
  marks.forEach((m, i) => { if (Math.abs(m.x - px) < Math.abs(marks[best].x - px)) best = i; });
  const m = marks[best];
  figure.querySelector('.readout b').textContent = m.text;
  figure.querySelector('.readout span').textContent = m.label;
  const dot = svg.querySelector('.dot');
  if (dot) {
    dot.setAttribute('cx', m.x); dot.setAttribute('cy', m.y);
    const cursor = svg.querySelector('.cursor');
    cursor.setAttribute('x1', m.x); cursor.setAttribute('x2', m.x);
  }
  svg.querySelectorAll('.bar').forEach((b) => b.classList.toggle('dim', Number(b.dataset.i) !== best));
}
document.addEventListener('pointerdown', scrub);
document.addEventListener('pointermove', scrub);
