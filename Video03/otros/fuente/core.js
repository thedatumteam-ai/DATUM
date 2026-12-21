// DATUM · Vídeo 01 — animación 1080x1920, render(t) determinista
const W = 1080, H = 1920, MAPY = 930;
const GOLD = '#D4AF37', GOLD_RGB = '212,175,55', RED = '#E0453A', RED_RGB = '224,69,58', ORANGE_RGB = '232,134,46';
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = k => 1 - Math.pow(1 - clamp(k), 3);
const eio = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const prog = (t, a, b) => clamp((t - a) / (b - a));
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// ---------- timeline ----------
const TL = window.TL;
const SC = {}; const order = [];
TL.forEach(s => { if (!(s.scene in SC)) { SC[s.scene] = { start: s.t0 }; order.push(s.scene); } });
SC[order[0]].start = 0;
const LOGO = TL[TL.length - 1].t1 + 0.55;
order.forEach((k, i) => SC[k].end = i + 1 < order.length ? SC[order[i + 1]].start - 0.15 : LOGO);
// scene boundaries: start at a little before the first word (cut lands on the word)
order.forEach((k, i) => { if (i > 0) SC[k].start -= 0.15; });
const END = LOGO + 1.25;
window.DURATION = END;
const seg = (scene, n) => TL.filter(s => s.scene === scene)[n];

// ---------- data ----------
const FEATS = window.WORLD.features;
const F = {}; FEATS.forEach(f => { F[f.properties.a3] = f; f.bounds = d3.geoBounds(f); });
const GRAT5 = d3.geoGraticule().step([5, 5])();
const GRAT15 = d3.geoGraticule().step([15, 15])();

// ---------- grain ----------
const grains = [];
for (let g = 0; g < 6; g++) {
  const c = document.createElement('canvas'); c.width = 360; c.height = 640;
  const x = c.getContext('2d'); const id = x.createImageData(360, 640); const r = rng(77 + g * 13);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  x.putImageData(id, 0, 0); grains.push(c);
}

// ---------- drawing helpers ----------
function bg(tint) {
  ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(540, 900, 50, 540, 900, 1250);
  g.addColorStop(0, tint || 'rgba(30,28,22,1)'); g.addColorStop(1, 'rgba(5,6,8,1)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function tacticalGrid(t, alpha = 0.06) {
  ctx.save(); ctx.strokeStyle = `rgba(${GOLD_RGB},${alpha})`; ctx.lineWidth = 1;
  const off = (t * 12) % 60;
  for (let x = -60 + off; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = -60 + off; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
}
function finish(t) {
  // vignette
  const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1150);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.75)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // grain
  ctx.save(); ctx.globalAlpha = 0.055; ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(grains[Math.floor(t * 30) % grains.length], 0, 0, W, H); ctx.restore();
  // scanlines
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);
  ctx.restore();
}
function merc(center, scale, rotate) {
  const p = d3.geoMercator().scale(scale).translate([540, MAPY]);
  if (rotate) p.rotate(rotate);
  p.center(center);
  return p;
}
function visible(proj, f) {
  if (!proj.invert || proj.__all) return true;
  const a = proj.invert([-300, -300]), b = proj.invert([W + 300, H + 300]);
  if (!a || !b) return true;
  const [[x0, y0], [x1, y1]] = f.bounds;
  if (x1 < x0) return true; // crosses antimeridian
  return !(x1 < a[0] || x0 > b[0] || y0 > a[1] || y1 < b[1]);
}
function drawMap(proj, o = {}) {
  const path = d3.geoPath(proj, ctx);
  ctx.save();
  ctx.lineJoin = 'round';
  // graticule
  ctx.beginPath(); path(o.grat || GRAT5); ctx.strokeStyle = `rgba(${GOLD_RGB},0.07)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) {
    if (!visible(proj, f)) continue;
    const a3 = f.properties.a3; const hl = o.hl && o.hl[a3];
    ctx.beginPath(); path(f);
    ctx.fillStyle = o.land || '#14161b'; ctx.fill();
    if (hl) { ctx.fillStyle = hl; ctx.fill(); }
    ctx.strokeStyle = hl ? (o.hlStroke && o.hlStroke[a3]) || `rgba(${GOLD_RGB},0.85)` : `rgba(${GOLD_RGB},0.32)`;
    ctx.lineWidth = hl ? 2.4 : 1.3; ctx.stroke();
  }
  ctx.restore();
  return path;
}
function glowDot(x, y, r, rgb, a = 1) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
  g.addColorStop(0, `rgba(${rgb},${0.55 * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 7); ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${0.9 * a})`; ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, 7); ctx.fill();
  ctx.fillStyle = `rgba(${rgb},${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.globalAlpha = 0.6; ctx.fill();
  ctx.restore();
}
function ring(x, y, r, rgb, a, lw = 3) {
  ctx.save(); ctx.strokeStyle = `rgba(${rgb},${clamp(a)})`; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
}
function label(x, y, text, o = {}) {
  ctx.save();
  ctx.font = `${o.w || 700} ${o.size || 30}px ${o.font || 'Osw'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = o.a == null ? 1 : clamp(o.a);
  if (o.ls) ctx.letterSpacing = o.ls + 'px';
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 12;
  ctx.fillStyle = o.color || `rgba(${GOLD_RGB},0.9)`;
  ctx.fillText(text, x, y); ctx.restore();
}
function geoLabel(proj, lon, lat, text, o) { const p = proj([lon, lat]); if (p) label(p[0], p[1], text, o); }

// trajectory: quadratic curve with glowing head
function trajectory(p0, p1, k, rgb, bend = 0.25, lw = 4) {
  if (k <= 0) return null;
  const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
  const c = [mx - dy * bend, my + dx * bend];
  const pt = s => [(1 - s) * (1 - s) * p0[0] + 2 * (1 - s) * s * c[0] + s * s * p1[0], (1 - s) * (1 - s) * p0[1] + 2 * (1 - s) * s * c[1] + s * s * p1[1]];
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(${rgb},0.9)`; ctx.lineWidth = lw; ctx.shadowColor = `rgba(${rgb},1)`; ctx.shadowBlur = 18;
  ctx.beginPath(); const n = 40;
  for (let i = 0; i <= n * clamp(k); i++) { const q = pt(i / n); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  const head = pt(clamp(k)); ctx.lineTo(head[0], head[1]); ctx.stroke(); ctx.restore();
  if (k < 1) glowDot(head[0], head[1], 9, rgb);
  return head;
}

// ---------- UI: rótulos, contador, subtítulos ----------
function rotulo(t, items, x = 70, y = 300) {
  // items: [{at, text, color, size}]
  let yy = y;
  ctx.save();
  for (const it of items) {
    if (t < it.at) continue;
    const k = eo((t - it.at) / 0.35);
    const size = it.size || 54;
    ctx.font = `700 ${size}px Osw`; ctx.letterSpacing = '1px';
    const n = Math.ceil(it.text.length * clamp((t - it.at) / 0.4));
    const txt = it.text.slice(0, n);
    const wFull = ctx.measureText(it.text).width;
    const pad = 16;
    let sc = 1;
    if (it.punch) sc = 1 + 0.35 * (1 - eo((t - it.at) / 0.25));
    ctx.save(); ctx.translate(x + (1 - k) * -40, yy);
    ctx.scale(sc, sc);
    ctx.globalAlpha = k;
    ctx.fillStyle = it.box ? `rgba(${GOLD_RGB},0.95)` : 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, wFull + pad * 2, size * 1.32);
    if (!it.box) { ctx.fillStyle = GOLD; ctx.fillRect(0, 0, 6, size * 1.32); }
    ctx.fillStyle = it.box ? '#0a0a0a' : (it.color || '#ffffff'); ctx.textBaseline = 'middle';
    ctx.fillText(txt, pad + 4, size * 0.68);
    ctx.restore();
    yy += size * 1.32 + 12;
  }
  ctx.restore();
}
function counter(n, t, since) {
  const k = eo((t - since) / 0.3);
  ctx.save();
  const x = 880, y = 250, w = 150, h = 170;
  ctx.globalAlpha = 0.95;
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = `rgba(${GOLD_RGB},0.8)`; ctx.font = '700 26px Osw'; ctx.textAlign = 'center'; ctx.letterSpacing = '4px';
  ctx.fillText('Nº', x + w / 2 + 2, y + 34);
  ctx.letterSpacing = '0px';
  ctx.font = '700 118px Osw'; ctx.fillStyle = GOLD; ctx.shadowColor = `rgba(${GOLD_RGB},0.8)`; ctx.shadowBlur = 20;
  ctx.save(); ctx.translate(x + w / 2, y + 128); const s = 1 + 0.4 * (1 - k); ctx.scale(s, s);
  ctx.fillText(String(n), 0, 0); ctx.restore();
  ctx.restore();
}
function tag(text) {
  ctx.save(); ctx.font = '600 24px Inter'; ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width;
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(70, 1520, w + 28, 40);
  ctx.strokeStyle = `rgba(255,255,255,0.35)`; ctx.lineWidth = 1.5; ctx.strokeRect(70, 1520, w + 28, 40);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textBaseline = 'middle'; ctx.fillText(text, 84, 1541);
  ctx.restore();
}

// subtitles: word timings
const SPOKEN = { '1.425': 'mil cuatrocientos veinticinco', '1.073.': 'mil setenta y tres', '620.': 'seiscientos veinte', '1.103.': 'mil ciento tres', '1.867.': 'mil ochocientos sesenta y siete', '2.338.': 'dos mil trescientos treinta y ocho', '2.343.': 'dos mil trescientos cuarenta y tres', '2.391.': 'dos mil trescientos noventa y uno', '2.771.': 'dos mil setecientos setenta y uno', '47': 'cuarenta y siete' };
const WORDS = [];
TL.forEach(s => {
  const toks = s.d.split(/\s+/).map(w => ({ hl: w.startsWith('*'), w: w.replace(/^\*/, '') }));
  const wts = toks.map(o => (SPOKEN[o.w] || o.w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0);
  let acc = 0; const dur = s.t1 - s.t0;
  const chunks = []; let cur = [], len = 0;
  toks.forEach((o, i) => {
    o.t = s.t0 + dur * acc / tot; acc += wts[i];
    if (cur.length && (len + o.w.length > 17 || cur.length >= 3)) { chunks.push(cur); cur = []; len = 0; }
    cur.push(o); len += o.w.length + 1;
    if (/[.,:?]$/.test(o.w) && cur.length >= 2) { chunks.push(cur); cur = []; len = 0; }
  });
  if (cur.length) chunks.push(cur);
  chunks.forEach((c, i) => { c.start = c[0].t; c.end = i + 1 < chunks.length ? chunks[i + 1][0].t : s.t1 + Math.min(0.35, s.p); c.scene = s.scene; WORDS.push(c); });
});
function subtitles(t) {
  const c = WORDS.find(c => t >= c.start && t < c.end);
  if (!c || c.scene[0] === 'n') return;
  ctx.save(); ctx.font = '800 76px Inter'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const shown = c.filter(o => t >= o.t);
  const widths = c.map(o => ctx.measureText(o.w.toUpperCase()).width);
  const total = widths.reduce((a, b) => a + b, 0) + 22 * (c.length - 1);
  let x = 540 - total / 2; const y = 1480;
  c.forEach((o, i) => {
    if (t >= o.t) {
      const k = eo((t - o.t) / 0.15); const txt = o.w.toUpperCase();
      ctx.save(); ctx.translate(x + widths[i] / 2, y); const s = 0.75 + 0.25 * k; ctx.scale(s, s);
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.95)'; ctx.lineWidth = 14; ctx.strokeText(txt, 0, 0);
      ctx.fillStyle = o.hl ? GOLD : '#ffffff';
      if (o.hl) { ctx.shadowColor = `rgba(${GOLD_RGB},0.6)`; ctx.shadowBlur = 18; }
      ctx.fillText(txt, 0, 0); ctx.restore();
    }
    x += widths[i] + 22;
  });
  ctx.restore();
}

// ---------- ship / jet icons ----------
function ship(x, y, ang, len, fill, stroke) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(len / 2, 0); ctx.quadraticCurveTo(len * 0.25, -len * 0.16, -len / 2, -len * 0.13);
  ctx.lineTo(-len / 2, len * 0.13); ctx.quadraticCurveTo(len * 0.25, len * 0.16, len / 2, 0); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke || 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-len * 0.2, -len * 0.07, len * 0.28, len * 0.14);
  ctx.restore();
}
function jet(x, y, ang, s, glowA) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  // afterburner
  const g = ctx.createRadialGradient(-62, 0, 0, -62, 0, 50); g.addColorStop(0, `rgba(255,170,80,${glowA})`); g.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(-62, 0, 50, 0, 7); ctx.fill();
  ctx.fillStyle = '#020305'; ctx.strokeStyle = 'rgba(120,140,170,0.45)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(70, 0); ctx.lineTo(40, -6); ctx.lineTo(10, -8); ctx.lineTo(-10, -44); ctx.lineTo(-24, -44); ctx.lineTo(-16, -9);
  ctx.lineTo(-44, -9); ctx.lineTo(-58, -26); ctx.lineTo(-66, -26); ctx.lineTo(-60, -6); ctx.lineTo(-60, 6); ctx.lineTo(-66, 26);
  ctx.lineTo(-58, 26); ctx.lineTo(-44, 9); ctx.lineTo(-16, 9); ctx.lineTo(-24, 44); ctx.lineTo(-10, 44); ctx.lineTo(10, 8); ctx.lineTo(40, 6); ctx.closePath();
  ctx.fill(); ctx.stroke(); ctx.restore();
}

