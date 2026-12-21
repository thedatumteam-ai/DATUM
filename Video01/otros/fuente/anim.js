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
const SPOKEN = { '20': 'veinte', '600': 'seiscientos', '2025': 'dos mil veinticinco', '5:': 'cinco', '11-S.': 'once ese', '90%': 'noventa por ciento', '28': 'veintiocho' };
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
  let x = 540 - total / 2; const y = 1380;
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

// ---------- scenes ----------
const S = {};

S.s1 = (t, lt, d) => {
  bg(); tacticalGrid(t);
  const step = lt < 1.5 ? 0 : lt < 3.0 ? 1 : 2; // cortes cada 1,5 s
  const sc = [2900, 3700, 4700][step] * (1 + 0.06 * ((lt % 1.5) / 1.5));
  const cen = [[24.0, 50.6], [23.6, 50.7], [23.2, 50.7]][step];
  const p = merc(cen, sc);
  drawMap(p, { hl: { POL: `rgba(${GOLD_RGB},0.16)`, UKR: `rgba(${RED_RGB},0.06)` }, hlStroke: { UKR: `rgba(${RED_RGB},0.5)` } });
  geoLabel(p, 19.6, 52.3, 'POLONIA', { size: 46, ls: 6 });
  geoLabel(p, 30.0, 49.2, 'UCRANIA', { size: 40, ls: 6, color: 'rgba(255,255,255,0.55)' });
  geoLabel(p, 27.8, 53.2, 'BIELORRUSIA', { size: 34, ls: 5, color: 'rgba(255,255,255,0.4)' });
  const tr = [[[27.6, 48.6], [23.4, 50.45]], [[28.3, 49.9], [23.75, 51.0]], [[26.8, 47.9], [22.9, 50.05]]];
  tr.forEach(([a, b], i) => {
    const k = eio(prog(lt, 0.15 + i * 0.35, 1.35 + i * 0.35));
    const h = trajectory(p(a), p(b), k, GOLD_RGB, 0.18, 4);
    if (k >= 1) { const q = p(b); const f = (lt - (1.35 + i * 0.35));
      ring(q[0], q[1], 20 + f * 120, RED_RGB, 1 - f / 1.2, 4); glowDot(q[0], q[1], 12, RED_RGB, 0.6 + 0.4 * Math.sin(lt * 14)); }
  });
  rotulo(lt, [{ at: 0.05, text: '20 NOV 2026', color: GOLD, size: 60 }, { at: 0.25, text: '3 MISILES RUSOS EN POLONIA', size: 52 }]);
  tag('MAPA · TRAYECTORIAS ILUSTRATIVAS');
};

S.s2 = (t, lt, d) => {
  bg('rgba(24,22,18,1)');
  const zoom = lerp(1.15, 1.0, eo(lt / d));
  ctx.save(); ctx.translate(540, 900); ctx.scale(zoom, zoom); ctx.translate(-540, -900);
  const cols = 11, rows = 15, gx = 92, gy = 100, x0 = 540 - (cols - 1) * gx / 2, y0 = 900 - (rows - 1) * gy / 2;
  const r = rng(5);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const on = r() * 2.6 + 0.1; const k = eo((lt - on) / 0.25);
    const x = x0 + i * gx, y = y0 + j * gy;
    const c = k > 0 ? `rgba(${GOLD_RGB},${0.25 + 0.65 * k})` : 'rgba(255,255,255,0.08)';
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - 18, 14, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 28, y + 32); ctx.quadraticCurveTo(x - 26, y + 2, x, y); ctx.quadraticCurveTo(x + 26, y + 2, x + 28, y + 32); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 700, W, 400);
  const n = Math.round(600 * eo(lt / 1.6));
  label(540, 860, '+' + n, { size: 230, color: GOLD });
  label(540, 1015, 'EXPERTOS CONSULTADOS', { size: 52, ls: 8, color: '#fff' });
  rotulo(lt, [{ at: 0.1, text: '+600 EXPERTOS', color: GOLD, size: 56 }, { at: 1.6, text: '«NO ES EL MAYOR PELIGRO»', size: 52 }]);
};

const PTS = [{ n: 4, ll: [114.5, 12.5], name: 'MAR DE CHINA' }, { n: 3, ll: [20.5, 52.0], name: 'POLONIA' }, { n: 2, ll: [121.0, 23.7], name: 'TAIWÁN' }, { n: 1, ll: [56.3, 26.6], name: 'ORMUZ' }];
function globe(cx, cy, r, rot, o = {}) {
  const p = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(rot).clipAngle(90);
  p.__all = true;
  const path = d3.geoPath(p, ctx);
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.25);
  g.addColorStop(0, `rgba(${GOLD_RGB},0.25)`); g.addColorStop(1, `rgba(${GOLD_RGB},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r * 1.25, 0, 7); ctx.fill();
  const sea = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  sea.addColorStop(0, '#11151c'); sea.addColorStop(1, '#06080b');
  ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.beginPath(); path(GRAT15); ctx.strokeStyle = `rgba(${GOLD_RGB},0.12)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) {
    ctx.beginPath(); path(f); ctx.fillStyle = '#1a1c21'; ctx.fill();
    const hl = o.hl && o.hl[f.properties.a3];
    if (hl) { ctx.fillStyle = hl; ctx.fill(); }
    ctx.strokeStyle = hl ? `rgba(${GOLD_RGB},0.9)` : `rgba(${GOLD_RGB},0.35)`; ctx.lineWidth = hl ? 2 : 1; ctx.stroke();
  }
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.restore();
  return p;
}
S.s3 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const zk = eo(lt / 0.5);
  const p = globe(540, 930, lerp(300, 420, zk), [-lerp(58, 78, lt / d), -28, 0]);
  PTS.forEach((q, i) => {
    const k = eo((lt - 0.35 - i * 0.45) / 0.3); if (k <= 0) return;
    const xy = p(q.ll);
    glowDot(xy[0], xy[1], 11 * k, GOLD_RGB, k);
    ring(xy[0], xy[1], 14 + ((lt * 30 + i * 9) % 40), GOLD_RGB, 0.8 - ((lt * 30 + i * 9) % 40) / 50, 2);
    label(xy[0] + (q.n === 3 ? -20 : 26), xy[1] - 34, String(q.n), { size: 44, color: GOLD, align: q.n === 3 ? 'right' : 'left' });
  });
  rotulo(lt, [{ at: 0.05, text: 'LOS 4 ESCENARIOS', color: GOLD, size: 60 }, { at: 0.3, text: 'QUE MÁS PREOCUPAN', size: 52 }]);
  label(540, 1500, 'SEGÚN EL COUNCIL ON FOREIGN RELATIONS · DIC 2026', { size: 26, font: 'Inter', w: 600, ls: 2, color: 'rgba(255,255,255,0.6)' });
};

const NUMNAME = { n4: [4, 'MAR DE CHINA MERIDIONAL'], n3: [3, 'RUSIA vs OTAN'], n2: [2, 'TAIWÁN'], n1: [1, 'IRÁN · ORMUZ'] };
function numberCard(key) {
  return (t, lt, d) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const [n, name] = NUMNAME[key];
    const k = eo(lt / 0.25);
    ctx.save(); ctx.translate(540, 880); const s = lerp(1.35, 1, k); ctx.scale(s, s);
    ctx.font = '700 760px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = `rgba(${GOLD_RGB},0.8)`; ctx.shadowBlur = 60; ctx.fillStyle = GOLD; ctx.fillText(String(n), 0, 0);
    ctx.restore();
    label(540, 380, 'Nº', { size: 70, ls: 12, color: 'rgba(255,255,255,0.7)' });
    label(540, 1400, name, { size: 66, ls: 6, color: '#fff', a: eo((lt - 0.1) / 0.25) });
  };
}
['n4', 'n3', 'n2', 'n1'].forEach(k => S[k] = numberCard(k));

S.s4a = (t, lt, d) => {
  bg('rgba(16,22,30,1)'); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([lerp(115.5, 117.4, k), lerp(13.0, 15.1, k)], lerp(2300, 5200, k));
  drawMap(p, { hl: { PHL: 'rgba(80,140,210,0.22)', CHN: `rgba(${RED_RGB},0.07)` }, hlStroke: { PHL: 'rgba(120,170,230,0.9)', CHN: `rgba(${RED_RGB},0.5)` } });
  geoLabel(p, 122.9, 11.6, 'FILIPINAS', { size: 44, ls: 6, color: 'rgba(160,200,240,0.95)' });
  geoLabel(p, 112.5, 22.6, 'CHINA', { size: 44, ls: 6, color: 'rgba(255,255,255,0.55)' });
  geoLabel(p, 107.0, 14.5, 'VIETNAM', { size: 34, ls: 5, color: 'rgba(255,255,255,0.4)' });
  geoLabel(p, 113.6, 12.6, 'MAR DE CHINA', { size: 32, ls: 6, color: `rgba(${GOLD_RGB},0.6)` });
  geoLabel(p, 113.6, 12.0, 'MERIDIONAL', { size: 32, ls: 6, color: `rgba(${GOLD_RGB},0.6)` });
  // encounter
  const c = p([117.75, 15.15]);
  const app = eo((lt - 0.8) / 0.6);
  if (app > 0) {
    ctx.save(); ctx.globalAlpha = app;
    ring(c[0], c[1], 210, GOLD_RGB, 0.4, 2);
    const bob = Math.sin(lt * 2) * 3;
    const ga = [c[0] - 130, c[1] + 55 + bob], wa = [c[0] + 120, c[1] - 45 - bob];
    ship(ga[0], ga[1], -0.35, 190, '#7b8189', 'rgba(255,255,255,0.7)');
    ship(wa[0], wa[1], -0.35 + Math.PI, 100, '#e9edf2', 'rgba(255,255,255,0.9)');
    // water cannon
    if (lt > 1.4) {
      const r = rng(11);
      for (let i = 0; i < 70; i++) {
        const ph = ((lt * 1.6 + r()) % 1);
        const x = lerp(ga[0] + 60, wa[0] - 15, ph), y = lerp(ga[1] - 40, wa[1], ph) - Math.sin(ph * Math.PI) * 100 + (r() - 0.5) * 14 * ph;
        ctx.fillStyle = `rgba(200,230,255,${0.75 * (1 - ph * 0.6)})`; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 4, 0, 7); ctx.fill();
      }
      for (let i = 0; i < 18; i++) { const a = r() * 6.28, rr = r() * 26 * (0.6 + 0.4 * Math.sin(lt * 9 + i));
        ctx.fillStyle = 'rgba(230,245,255,0.45)'; ctx.beginPath(); ctx.arc(wa[0] + Math.cos(a) * rr, wa[1] + Math.sin(a) * rr, 4, 0, 7); ctx.fill(); }
    }
    label(ga[0] - 10, ga[1] + 90, 'GUARDACOSTAS CHINO', { size: 30, font: 'Inter', w: 700, color: 'rgba(255,255,255,0.85)' });
    label(wa[0] + 10, wa[1] - 75, 'BARCO FILIPINO', { size: 30, font: 'Inter', w: 700, color: 'rgba(170,210,250,0.95)' });
    ctx.restore();
  }
  const s2 = seg('s4a', 1).t0 - SC.s4a.start, s3 = seg('s4a', 2).t0 - SC.s4a.start;
  rotulo(lt, [{ at: 0.05, text: 'MAR DE CHINA MERIDIONAL', color: GOLD, size: 56 }, { at: s2 + 0.5, text: 'CAÑONES DE AGUA', size: 52 }, { at: s3, text: 'EL ÚLTIMO: DIC 2026', size: 52 }]);
  tag('ILUSTRACIÓN');
};

function riskItems(lines, extra = []) { return [{ at: 0.0, text: '¿EL RIESGO?', box: true, punch: true, size: 64 }, ...lines.map((s, i) => ({ at: 0.35 + i * 0.25, text: s, size: 50 })), ...extra]; }

S.s4b = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([12, 28], lerp(420, 375, k), [-175, 0]); p.__all = true;
  drawMap(p, { hl: { USA: `rgba(${GOLD_RGB},0.14)`, PHL: 'rgba(80,140,210,0.3)', CHN: `rgba(${RED_RGB},0.06)` }, hlStroke: { PHL: 'rgba(120,170,230,0.9)', CHN: `rgba(${RED_RGB},0.45)` } });
  const us = [-118.2, 34.0], ph = [120.98, 14.6];
  const interp = d3.geoInterpolate(us, ph);
  const lk = eio(prog(lt, 0.4, 2.0));
  ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.shadowColor = GOLD; ctx.shadowBlur = 16; ctx.beginPath();
  for (let i = 0; i <= 60 * lk; i++) { const q = p(interp(i / 60)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  ctx.stroke(); ctx.restore();
  glowDot(...p(us), 10, GOLD_RGB); if (lk >= 1) glowDot(...p(ph), 12, '120,170,230');
  geoLabel(p, -121, 46, 'EE. UU.', { size: 44, ls: 6, align: 'right' });
  geoLabel(p, 125.5, 9.5, 'FILIPINAS', { size: 36, ls: 5, color: 'rgba(160,200,240,0.95)' });
  geoLabel(p, 102, 33, 'CHINA', { size: 36, ls: 5, color: 'rgba(255,255,255,0.5)' });
  geoLabel(p, 180, 6, 'OCÉANO PACÍFICO', { size: 30, ls: 8, color: `rgba(${GOLD_RGB},0.45)` });
  // seal
  const st = seg('s4b', 1).t0 - SC.s4b.start + 2.0;
  const sk = eo((lt - st) / 0.25);
  if (lt > st) {
    const cx = 560, cy = 1110, s = lerp(1.8, 1, sk);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(-0.12); ctx.globalAlpha = sk;
    const g = ctx.createRadialGradient(-30, -30, 10, 0, 0, 120); g.addColorStop(0, '#f1d77a'); g.addColorStop(1, '#8f7220');
    ctx.fillStyle = g; ctx.beginPath();
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = i % 2 ? 112 : 120; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,0,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke();
    ctx.fillStyle = '#2a1e00'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 22px Osw'; ctx.fillText('TRATADO DE', 0, -40); ctx.fillText('DEFENSA MUTUA', 0, -14);
    ctx.font = '700 50px Osw'; ctx.fillText('1951', 0, 30);
    ctx.font = '700 16px Osw'; ctx.fillText('EE. UU. · FILIPINAS', 0, 66);
    ctx.restore();
  }
  // red pulse PH -> US on "choque con muertos"
  const c0 = seg('s4b', 2).t0 - SC.s4b.start;
  if (lt > c0) {
    const q = p(ph); const f = (lt - c0) % 1.2; ring(q[0], q[1], 10 + f * 90, RED_RGB, 1 - f / 1.2, 5);
    glowDot(q[0], q[1], 14, RED_RGB);
    const rk = eio(prog(lt, c0 + 0.6, c0 + 1.8));
    ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.shadowColor = RED; ctx.shadowBlur = 20; ctx.beginPath();
    for (let i = 0; i <= 60 * rk; i++) { const z = p(interp(1 - i / 60)); i ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); }
    ctx.stroke(); ctx.restore();
    if (rk >= 1) { const u = p(us); glowDot(u[0], u[1], 16, RED_RGB, 0.6 + 0.4 * Math.sin(lt * 12)); label(u[0] + 10, u[1] + 60, 'WASHINGTON', { size: 34, color: '#ff8a80', ls: 4 }); }
  }
  rotulo(lt, riskItems(['EE. UU. SE COMPROMETE', 'A DEFENDER SUS BARCOS']));
};

S.s5a = (t, lt, d) => {
  const split = seg('s5a', 1).t0 - SC.s5a.start + 1.0;
  if (lt < split) {
    // night sky with jets
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#02040a'); g.addColorStop(1, '#0b1630');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(3); for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; ctx.fillRect(r() * W, r() * H * 0.8, 2, 2); }
    // radar sweep
    const cx = 540, cy = 1000, R = 620, a = lt * 2.2;
    ctx.save(); ctx.translate(cx, cy);
    for (let i = 1; i <= 4; i++) ring(0, 0, R * i / 4, RED_RGB, 0.22, 2);
    const sw = ctx.createConicGradient ? ctx.createConicGradient(a - 0.9, 0, 0) : null;
    if (sw) { sw.addColorStop(0, `rgba(${RED_RGB},0)`); sw.addColorStop(0.14, `rgba(${RED_RGB},0.32)`); sw.addColorStop(0.1401, `rgba(${RED_RGB},0)`); ctx.fillStyle = sw; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); }
    ctx.restore();
    const k = lt / split;
    jet(lerp(-200, 1300, k), lerp(1500, 520, k), -0.58, 1.9, 0.9);
    jet(lerp(-420, 1080, k), lerp(1720, 760, k), -0.58, 1.5, 0.8);
    rotulo(lt, [{ at: 0.05, text: 'RUSIA vs OTAN', color: GOLD, size: 60 }]);
    tag('ILUSTRACIÓN');
    return;
  }
  const l2 = lt - split;
  bg(); tacticalGrid(t, 0.05);
  const p = merc([lerp(21.0, 22.4, eo(l2 / (d - split))), 51.8], lerp(3000, 3700, eo(l2 / (d - split))));
  drawMap(p, { hl: { POL: `rgba(${GOLD_RGB},0.15)`, UKR: `rgba(${RED_RGB},0.06)`, BLR: `rgba(${RED_RGB},0.05)` }, hlStroke: { UKR: `rgba(${RED_RGB},0.5)`, BLR: `rgba(${RED_RGB},0.4)` } });
  geoLabel(p, 19.3, 52.6, 'POLONIA', { size: 46, ls: 6 });
  geoLabel(p, 28.0, 53.4, 'BIELORRUSIA', { size: 32, ls: 5, color: 'rgba(255,255,255,0.4)' });
  geoLabel(p, 28.5, 49.6, 'UCRANIA', { size: 34, ls: 5, color: 'rgba(255,255,255,0.45)' });
  // drones 2025
  const r = rng(21);
  for (let i = 0; i < 16; i++) {
    const ll = [21.8 + r() * 2.0, 50.4 + r() * 3.0]; const at = 0.2 + i * 0.12; const k = eo((l2 - at) / 0.2);
    if (k <= 0) continue; const q = p(ll);
    ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(Math.PI / 4); ctx.fillStyle = `rgba(${GOLD_RGB},${k})`; ctx.fillRect(-8, -8, 16, 16); ctx.restore();
    const hit = at + 0.6; if (l2 > hit) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.8})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(q[0] - 12, q[1] - 12); ctx.lineTo(q[0] + 12, q[1] + 12); ctx.moveTo(q[0] + 12, q[1] - 12); ctx.lineTo(q[0] - 12, q[1] + 12); ctx.stroke(); ctx.restore(); }
  }
  const m0 = seg('s5a', 2).t0 - SC.s5a.start - split;
  if (l2 > m0) {
    [[[27.4, 48.9], [23.3, 50.5]], [[28.0, 50.1], [23.7, 51.05]], [[26.9, 48.2], [22.95, 50.1]]].forEach(([a, b], i) => {
      const k = eio(prog(l2, m0 + i * 0.2, m0 + 1.3 + i * 0.2)); trajectory(p(a), p(b), k, RED_RGB, 0.15, 4);
    });
    const secs = Math.min(180, Math.floor(180 * prog(l2, m0 + 0.3, m0 + 2.6)));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0');
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(330, 1110, 420, 130); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(330, 1110, 420, 130); ctx.restore();
    label(540, 1176, `${mm}:${ss}`, { size: 100, color: '#ff6b60', font: 'Osw' });
    label(540, 1086, 'TIEMPO EN EL CIELO POLACO', { size: 26, font: 'Inter', w: 700, color: 'rgba(255,255,255,0.8)', ls: 2 });
  }
  label(250, 680, 'SEPT 2025 · DRONES DERRIBADOS', { size: 28, font: 'Inter', w: 700, color: GOLD, a: eo((l2 - 0.3) / 0.3), align: 'left' });
  rotulo(lt, [{ at: 0, text: 'RUSIA vs OTAN', color: GOLD, size: 60 }, { at: split + 0.3, text: 'SEPT 2025: 1ª VEZ EN LA HISTORIA', size: 46 }, { at: split + m0 + 0.2, text: 'NOV 2026: 3 MIN EN SU CIELO', size: 46 }]);
};

const NATO = ['POL', 'DEU', 'CZE', 'SVK', 'LTU', 'LVA', 'EST', 'HUN', 'ROU', 'DNK', 'SWE', 'FIN', 'NLD', 'BEL', 'LUX', 'FRA', 'SVN', 'HRV', 'BGR', 'NOR', 'GBR', 'ITA', 'MNE', 'MKD', 'ALB', 'GRC', 'TUR', 'ESP', 'PRT', 'ISL', 'CAN', 'USA'];
S.s5b = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([lerp(19, 12, k), lerp(52, 54, k)], lerp(1700, 980, k));
  const c0 = seg('s5b', 1).t0 - SC.s5b.start, c1 = seg('s5b', 2).t1 - SC.s5b.start;
  const hl = {}, hs = {};
  NATO.forEach((a, i) => { const at = lerp(c0, c1 - 0.3, i / NATO.length); const kk = eo((lt - at) / 0.3); if (kk > 0) { hl[a] = `rgba(${GOLD_RGB},${0.08 + 0.22 * kk})`; } });
  if (lt > c0) hl.POL = `rgba(${RED_RGB},${0.35 + 0.1 * Math.sin(lt * 8)})`, hs.POL = `rgba(${RED_RGB},1)`;
  drawMap(p, { hl, hlStroke: hs });
  const pl = p([19.4, 52.1]);
  if (lt > c0) { for (let j = 0; j < 3; j++) { const f = ((lt - c0) * 0.6 + j / 3) % 1; ring(pl[0], pl[1], f * 900, RED_RGB, (1 - f) * 0.7, 4); } }
  geoLabel(p, 19.4, 52.1, 'POLONIA', { size: 34, ls: 4, color: '#fff' });
  // big "5"
  const a5 = eo((lt - 0.5) / 0.3);
  if (a5 > 0) {
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(330, 1060, 420, 190); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(330, 1060, 420, 190); ctx.restore();
    label(540, 1115, 'ARTÍCULO', { size: 40, ls: 10, color: '#fff', a: a5 }); label(540, 1190, '5', { size: 110, color: GOLD, a: a5 });
  }
  if (lt > c0 + 1.5) label(220, 760, '+ EE. UU. Y CANADÁ', { size: 32, ls: 4, color: GOLD, a: eo((lt - c0 - 1.5) / .3) });
  const c3 = seg('s5b', 3).t0 - SC.s5b.start;
  rotulo(lt, riskItems(['ARTÍCULO 5 DE LA OTAN'], [{ at: c0 + 1.2, text: 'UNO = TODOS', size: 50, color: GOLD }, { at: c3 + 0.2, text: 'SOLO 1 VEZ: 11-S (2001)', size: 50 }]));
};

S.s6a = (t, lt, d) => {
  bg('rgba(30,14,14,1)'); tacticalGrid(t, 0.04);
  ctx.save(); ctx.translate(540, MAPY); ctx.rotate(lerp(-0.06, 0.1, lt / d)); ctx.translate(-540, -MAPY);
  const p = merc([120.6, 23.7], lerp(7000, 8200, lt / d));
  drawMap(p, { hl: { TWN: `rgba(${GOLD_RGB},0.25)`, CHN: `rgba(${RED_RGB},0.06)` }, hlStroke: { CHN: `rgba(${RED_RGB},0.5)` } });
  geoLabel(p, 121.0, 23.6, 'TAIWÁN', { size: 44, ls: 6, color: '#fff' });
  geoLabel(p, 116.8, 25.2, 'CHINA', { size: 40, ls: 6, color: 'rgba(255,255,255,0.45)' });
  const c = p([120.95, 23.65]);
  const r = rng(9);
  const c0 = seg('s6a', 1).t0 - SC.s6a.start;
  const ringR = lerp(560, 330, eio(prog(lt, c0, d)));
  for (let i = 0; i < 110; i++) {
    const a = i / 110 * Math.PI * 2 + r() * 0.05; const rr = ringR * (0.88 + r() * 0.24) * 1.15 * (Math.abs(Math.cos(a)) * 0.0 + 1);
    const at = c0 + r() * 1.6; const k = eo((lt - at) / 0.25); if (k <= 0) continue;
    const x = c[0] + Math.cos(a) * rr * 0.85, y = c[1] + Math.sin(a) * rr * 1.25;
    glowDot(x, y, 5.5 * k, RED_RGB, k);
  }
  ctx.restore();
  const n = Math.round(100 * eo(prog(lt, c0, c0 + 1.8)));
  if (lt > c0) { label(540, 1220, `+${n} BARCOS`, { size: 70, color: '#ff6b60', ls: 4 }); }
  rotulo(lt, [{ at: 0, text: 'TAIWÁN', color: GOLD, size: 60 }, { at: c0 + 0.2, text: 'NOV 2026: +100 BARCOS', size: 50 }, { at: seg('s6a', 2).t0 - SC.s6a.start, text: 'ENSAYOS DE BLOQUEO', size: 50 }]);
  tag('POSICIONES ILUSTRATIVAS');
};

function chip(lt, d) {
  bg('rgba(26,22,12,1)');
  const s = lerp(1.0, 1.3, eio(lt / d));
  ctx.save(); ctx.translate(540, 930); ctx.scale(s, s);
  const r = rng(4);
  // traces
  for (let i = 0; i < 44; i++) {
    const side = i % 4, off = (Math.floor(i / 4) - 5) * 42;
    let pts;
    if (side === 0) pts = [[off, -200], [off, -280 - r() * 60], [off + (r() - 0.5) * 140, -420], [off + (r() - 0.5) * 140, -700]];
    if (side === 1) pts = [[off, 200], [off, 280 + r() * 60], [off + (r() - 0.5) * 140, 420], [off + (r() - 0.5) * 140, 700]];
    if (side === 2) pts = [[-200, off], [-280 - r() * 60, off], [-420, off + (r() - 0.5) * 140], [-700, off + (r() - 0.5) * 140]];
    if (side === 3) pts = [[200, off], [280 + r() * 60, off], [420, off + (r() - 0.5) * 140], [700, off + (r() - 0.5) * 140]];
    ctx.strokeStyle = `rgba(${GOLD_RGB},0.35)`; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach((q, j) => j ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.stroke();
    const ph = (lt * 0.7 + r()) % 1; const seg3 = Math.min(2, Math.floor(ph * 3)); const f = ph * 3 - seg3;
    const a = pts[seg3], b = pts[seg3 + 1]; glowDot(lerp(a[0], b[0], f), lerp(a[1], b[1], f), 5, GOLD_RGB, 0.9);
  }
  // package
  ctx.fillStyle = '#16140f'; ctx.fillRect(-210, -210, 420, 420);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(-210, -210, 420, 420);
  const g = ctx.createLinearGradient(-150, -150, 150, 150); g.addColorStop(0, '#2b2512'); g.addColorStop(0.5, '#3d3317'); g.addColorStop(1, '#1b170b');
  ctx.fillStyle = g; ctx.fillRect(-150, -150, 300, 300);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.25)`; ctx.lineWidth = 1;
  for (let i = -150; i <= 150; i += 20) { ctx.beginPath(); ctx.moveTo(i, -150); ctx.lineTo(i, 150); ctx.moveTo(-150, i); ctx.lineTo(150, i); ctx.stroke(); }
  const sh = (lt * 0.5) % 1; const sg = ctx.createLinearGradient(-150 + sh * 600 - 300, -150, -50 + sh * 600 - 300, 150);
  sg.addColorStop(0, 'rgba(255,240,180,0)'); sg.addColorStop(0.5, 'rgba(255,240,180,0.25)'); sg.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = sg; ctx.fillRect(-150, -150, 300, 300);
  ctx.restore();
}
S.s6b = (t, lt, d) => {
  const c1 = seg('s6b', 2).t0 - SC.s6b.start;
  if (lt < c1) {
    chip(lt, c1);
    const k = eo((lt - 0.6) / 0.3);
    if (k > 0) { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 870, W, 170); label(540, 950, '+90 %', { size: 150, color: GOLD, a: k }); }
    rotulo(lt, riskItems(['DE LOS CHIPS MÁS AVANZADOS', 'LOS FABRICA UNA EMPRESA: TSMC']));
    tag('ILUSTRACIÓN');
    return;
  }
  const l2 = lt - c1;
  bg(); tacticalGrid(t, 0.04);
  const p = globe(540, 930, 440, [-lerp(130, 100, l2 / (d - c1)), -20, 0], { hl: { TWN: `rgba(${GOLD_RGB},0.5)` } });
  const tw = [121, 23.7];
  const dests = [[139.7, 35.7], [127, 37.5], [77.2, 28.6], [103.8, 1.35], [151.2, -33.9], [-122.4, 37.8], [8.7, 50.1], [55.3, 25.2], [116.4, 39.9], [100.5, 13.75]];
  const cut = 1.1;
  dests.forEach((dd, i) => {
    const ip = d3.geoInterpolate(tw, dd); const k = eio(prog(l2, 0.05 + i * 0.05, 0.7 + i * 0.05));
    ctx.save(); ctx.lineWidth = 3.5;
    const broken = l2 > cut + i * 0.06;
    ctx.strokeStyle = broken ? `rgba(${RED_RGB},0.8)` : GOLD; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 10;
    if (broken) ctx.setLineDash([10, 14]);
    ctx.beginPath(); let started = false;
    for (let j = 0; j <= 40 * k; j++) {
      const ll = ip(j / 40); const vis = d3.geoDistance(ll, [-p.rotate()[0], -p.rotate()[1]]) < Math.PI / 2;
      const q = p(ll); if (!vis) { started = false; continue; }
      if (broken && j > 8 && j < 16) { started = false; continue; }
      started ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); started = true;
    }
    ctx.stroke(); ctx.restore();
  });
  const q = p(tw); glowDot(q[0], q[1], 14, l2 > cut ? RED_RGB : GOLD_RGB);
  if (l2 > cut) { const f = (l2 - cut) % 1; ring(q[0], q[1], 20 + f * 160, RED_RGB, 1 - f, 4); }
  label(540, 1490, 'SUMINISTRO MUNDIAL EN RIESGO', { size: 46, ls: 3, color: '#ff8a80', a: eo((l2 - cut) / 0.3) });
  rotulo(lt, riskItems(['DE LOS CHIPS MÁS AVANZADOS', 'LOS FABRICA UNA EMPRESA: TSMC']).map(o => ({ ...o, at: o.at - 10 })).concat([{ at: c1 + 0.4, text: 'BLOQUEO = CORTE GLOBAL', size: 50, color: '#ff8a80' }]));
};

S.s6c = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const p = globe(540, 960, 450, [-lerp(-178, -170, lt / d), -28, 0], { hl: { TWN: `rgba(${GOLD_RGB},0.55)`, USA: `rgba(${GOLD_RGB},0.18)` } });
  const us = [-110, 40], tw = [121, 23.7];
  const ip = d3.geoInterpolate(us, tw); const k = eio(prog(lt, 0.2, 1.4));
  ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -lt * 60; ctx.beginPath();
  for (let j = 0; j <= 50 * k; j++) { const q = p(ip(j / 50)); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  ctx.stroke(); ctx.restore();
  const u = p(us); glowDot(u[0], u[1], 12, GOLD_RGB);
  const tq = p(tw); glowDot(tq[0], tq[1], 12, GOLD_RGB);
  label(u[0] + 20, u[1] + 50, 'EE. UU.', { size: 40, ls: 4, color: '#fff' });
  label(tq[0] - 10, tq[1] + 50, 'TAIWÁN', { size: 36, ls: 4, color: '#fff' });
  const qk = eo((lt - 0.6) / 0.35);
  if (qk > 0) {
    const s = lerp(1.6, 1, qk) * (1 + 0.04 * Math.sin(lt * 6));
    ctx.save(); ctx.translate(u[0] - 40, u[1] - 170); ctx.scale(s, s); ctx.globalAlpha = qk;
    ctx.font = '700 260px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 40; ctx.fillText('?', 0, 0); ctx.restore();
  }
  rotulo(lt, [{ at: 0, text: '¿LA DEFENDERÍA EE. UU.?', color: GOLD, size: 58 }, { at: 0.5, text: 'NUNCA LO HA ACLARADO', size: 50 }]);
};

S.s7a = (t, lt, d) => {
  bg('rgba(34,20,10,1)'); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([lerp(53.5, 53.0, k), lerp(32.0, 32.4, k)], lerp(1900, 2500, k));
  drawMap(p, { hl: { IRN: `rgba(${ORANGE_RGB},0.18)`, ISR: `rgba(${GOLD_RGB},0.2)` }, hlStroke: { IRN: `rgba(${ORANGE_RGB},0.95)` } });
  geoLabel(p, 55.5, 31.5, 'IRÁN', { size: 70, ls: 10, color: 'rgba(255,200,150,0.95)' });
  geoLabel(p, 43.5, 33.3, 'IRAK', { size: 34, ls: 5, color: 'rgba(255,255,255,0.45)' });
  geoLabel(p, 45.5, 26.0, 'ARABIA SAUDÍ', { size: 30, ls: 5, color: 'rgba(255,255,255,0.4)' });
  geoLabel(p, 51.6, 26.9, 'GOLFO', { size: 28, ls: 6, color: `rgba(${GOLD_RGB},0.5)` });
  const c0 = seg('s7a', 1).t0 - SC.s7a.start;
  const hits = [[51.4, 35.7], [51.7, 32.65], [51.9, 33.7], [51.0, 34.9], [50.84, 28.97], [46.3, 38.08], [52.5, 29.6], [47.06, 34.3], [56.27, 27.18], [59.6, 36.3], [48.7, 31.3], [54.4, 36.8]];
  hits.forEach((ll, i) => {
    const at = c0 + 0.3 + i * 0.28; const kk = (lt - at); if (kk < 0) return;
    const q = p(ll);
    ring(q[0], q[1], 6 + Math.min(kk, 0.6) * 120, ORANGE_RGB, 1 - kk / 0.7, 4);
    glowDot(q[0], q[1], 10, ORANGE_RGB, 0.8 + 0.2 * Math.sin(lt * 10 + i));
    ctx.save(); ctx.strokeStyle = 'rgba(255,220,180,0.9)'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(q[0] - 20, q[1]); ctx.lineTo(q[0] - 8, q[1]); ctx.moveTo(q[0] + 8, q[1]); ctx.lineTo(q[0] + 20, q[1]);
    ctx.moveTo(q[0], q[1] - 20); ctx.lineTo(q[0], q[1] - 8); ctx.moveTo(q[0], q[1] + 8); ctx.lineTo(q[0], q[1] + 20); ctx.stroke(); ctx.restore();
  });
  if (lt > c0) {
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(300, 1100, 480, 150); ctx.strokeStyle = `rgba(${ORANGE_RGB},1)`; ctx.lineWidth = 3; ctx.strokeRect(300, 1100, 480, 150); ctx.restore();
    label(540, 1178, '28 FEB 2026', { size: 92, color: '#ffb877', a: eo((lt - c0) / 0.2) });
  }
  rotulo(lt, [{ at: 0, text: 'IRÁN', color: GOLD, size: 60 }, { at: 0.5, text: 'YA ESTÁ PASANDO', size: 50, color: '#ffb877' }, { at: c0 + 0.3, text: 'ATAQUE DE EE. UU. E ISRAEL', size: 50 }]);
  tag('UBICACIONES ILUSTRATIVAS');
};

S.s7b = (t, lt, d) => {
  bg('rgba(40,22,10,1)'); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([lerp(56.6, 56.3, k), lerp(26.3, 26.4, k)], lerp(7600, 9000, k));
  drawMap(p, { land: '#1b1610', hl: { IRN: `rgba(${ORANGE_RGB},0.12)` }, hlStroke: { IRN: `rgba(${ORANGE_RGB},0.8)` } });
  geoLabel(p, 57.0, 27.4, 'IRÁN', { size: 48, ls: 8, color: 'rgba(255,200,150,0.9)' });
  geoLabel(p, 55.3, 25.0, 'EAU', { size: 30, ls: 5, color: 'rgba(255,255,255,0.4)' });
  geoLabel(p, 55.7, 26.95, 'ESTRECHO DE ORMUZ', { size: 30, ls: 6, color: GOLD });
  const lanes = [[[54.6, 26.3], [55.6, 26.4], [56.35, 26.65], [56.9, 26.2], [57.6, 25.4]], [[54.6, 26.1], [55.6, 26.25], [56.35, 26.5], [56.8, 26.05], [57.5, 25.3]]];
  const c1 = seg('s7b', 1).t0 - SC.s7b.start;
  const brk = 2.6;
  lanes.forEach((ln, li) => {
    const pts = ln.map(ll => p(ll));
    ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = lt > brk ? `rgba(${RED_RGB},0.8)` : GOLD; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 12; ctx.setLineDash([22, 12]); ctx.lineDashOffset = -lt * 50;
    ctx.beginPath(); pts.forEach((q, i) => { if (lt > brk && i === 2 + li) { ctx.moveTo(q[0] + 30, q[1]); return; } i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore();
    // tankers along lane
    for (let s = 0; s < 3; s++) {
      let f = ((lt * 0.05 + s / 3 + li * 0.17) % 1);
      const L = pts.length - 1; const fi = f * L; const i0 = Math.floor(fi); const ff = fi - i0;
      const a = pts[i0], b = pts[Math.min(L, i0 + 1)];
      const x = lerp(a[0], b[0], ff), y = lerp(a[1], b[1], ff);
      const id = li * 3 + s; const red = lt > c1 + 0.4 + id * 0.18;
      ship(x, y, Math.atan2(b[1] - a[1], b[0] - a[0]), 62, red ? '#b8473f' : '#2a2a2a', red ? '#ff8a80' : `rgba(${GOLD_RGB},0.8)`);
    }
  });
  // smoke & explosions
  const r = rng(31);
  for (let i = 0; i < 6; i++) {
    const ll = [55.8 + r() * 1.6, 25.8 + r() * 1.0]; const at = brk - 0.4 + i * 0.5; if (lt < at) continue;
    const q = p(ll); const age = lt - at;
    if (age < 0.4) glowDot(q[0], q[1], 30 * (1 - age / 0.4) + 8, '255,170,80', 1 - age / 0.4);
    for (let j = 0; j < 5; j++) { const rr = 10 + Math.min(age, 3) * 6 + j * 4; ctx.fillStyle = 'rgba(70,64,58,0.14)'; ctx.beginPath(); ctx.arc(q[0] + j * 8 + Math.min(age, 3) * 10, q[1] - j * 14 - Math.min(age, 3) * 12, rr, 0, 7); ctx.fill(); }
  }
  // 1/5 badge
  const bk = eo((lt - 1.6) / 0.3);
  if (bk > 0) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(310, 1080, 460, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(310, 1080, 460, 170); ctx.restore();
    label(540, 1145, '1/5', { size: 96, color: GOLD, a: bk }); label(540, 1218, 'DEL PETRÓLEO MUNDIAL', { size: 32, ls: 3, color: '#fff', a: bk }); }
  rotulo(lt, [{ at: 0, text: 'ESTRECHO DE ORMUZ', color: GOLD, size: 58 }, { at: brk, text: 'ZONA DE GUERRA', size: 52, color: '#ff8a80' }, { at: c1 + 0.3, text: '+12 BARCOS ATACADOS EN 1 SEMANA', size: 44 }]);
  tag('ILUSTRACIÓN');
};

S.s7c = (t, lt, d) => {
  bg('rgba(34,12,10,1)'); tacticalGrid(t, 0.04);
  const k = eo(lt / 1.2);
  const p = merc([50.5, 26.5], lerp(4200, 2100, k));
  const list = ['KWT', 'IRQ', 'SAU', 'BHR', 'QAT', 'ARE', 'OMN'];
  const hl = { IRN: `rgba(${ORANGE_RGB},0.3)` }, hs = { IRN: `rgba(${ORANGE_RGB},1)` };
  const c1 = seg('s7c', 1).t0 - SC.s7c.start;
  list.forEach((a, i) => { const kk = eo((lt - c1 - 0.2 - i * 0.28) / 0.2); if (kk > 0) { hl[a] = `rgba(${RED_RGB},${0.4 * kk})`; hs[a] = `rgba(${RED_RGB},1)`; } });
  drawMap(p, { hl, hlStroke: hs });
  geoLabel(p, 54.5, 32.0, 'IRÁN', { size: 46, ls: 6, color: '#ffb877' });
  geoLabel(p, 45.0, 24.0, 'ARABIA SAUDÍ', { size: 34, ls: 4, color: '#fff' });
  geoLabel(p, 44.0, 33.0, 'IRAK', { size: 30, ls: 4, color: '#fff' });
  geoLabel(p, 55.5, 21.5, 'OMÁN', { size: 30, ls: 4, color: '#fff' });
  geoLabel(p, 54.0, 23.6, 'EAU', { size: 26, ls: 4, color: '#fff' });
  rotulo(lt, riskItems(['GUERRA REGIONAL', 'QUE ARRASTRE A OTRAS POTENCIAS']));
};

S.s8 = (t, lt, d) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const s = lerp(1, 1.12, eio(lt / d));
  const cx = 540, cy = 780, R = 310;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, 0, R * 0.5, 0, 0, R * 1.5); g.addColorStop(0, `rgba(${GOLD_RGB},0.07)`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 1.5, 0, 7); ctx.fill();
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.8)`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const l = i % 5 ? 14 : 34; ctx.lineWidth = i % 5 ? 2 : 5;
    ctx.strokeStyle = i % 5 ? `rgba(${GOLD_RGB},0.4)` : GOLD; ctx.beginPath(); ctx.moveTo(Math.sin(a) * (R - 12), -Math.cos(a) * (R - 12)); ctx.lineTo(Math.sin(a) * (R - 12 - l), -Math.cos(a) * (R - 12 - l)); ctx.stroke(); }
  // red zone near midnight
  ctx.strokeStyle = `rgba(${RED_RGB},0.6)`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, R + 18, -Math.PI / 2 - 0.15, -Math.PI / 2); ctx.stroke();
  ctx.font = '700 58px Osw'; ctx.fillStyle = GOLD; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('12', 0, -R + 90);
  const sec = 85 - Math.min(Math.floor(lt), 2);
  const mAng = -(sec / 3600) * Math.PI * 2, hAng = -(sec / 43200) * Math.PI * 2;
  ctx.shadowColor = GOLD; ctx.shadowBlur = 16; ctx.lineCap = 'round';
  ctx.strokeStyle = GOLD; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(Math.sin(hAng) * R * 0.55, -Math.cos(hAng) * R * 0.55); ctx.stroke();
  ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(Math.sin(mAng) * R * 0.85, -Math.cos(mAng) * R * 0.85); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill();
  ctx.restore();
  const q0 = SC.s8q ? SC.s8q.start - SC.s8.start : 99;
  label(540, 1170, '85 SEGUNDOS', { size: 96, color: GOLD, a: eo((lt - 0.2) / 0.3) });
  label(540, 1250, 'PARA LA MEDIANOCHE', { size: 40, ls: 8, color: '#fff', a: eo((lt - 0.4) / 0.3) });
  label(540, 1300, 'RELOJ DEL APOCALIPSIS · ENE 2026', { size: 24, font: 'Inter', w: 600, ls: 2, color: 'rgba(255,255,255,0.55)', a: eo((lt - 0.6) / 0.3) });
  rotulo(lt, [{ at: 0.05, text: 'NINGUNO ES INEVITABLE', color: GOLD, size: 56 }]);
};
S.s8q = (t, lt, d) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const k = eo(lt / 0.3);
  label(540, 470, '¿CUÁL TE', { size: 120, color: '#fff', a: k });
  label(540, 610, 'PREOCUPA MÁS?', { size: 120, color: GOLD, a: k });
  const opts = [['4', 'MAR DE CHINA MERIDIONAL'], ['3', 'RUSIA vs OTAN'], ['2', 'TAIWÁN'], ['1', 'IRÁN Y ORMUZ']];
  opts.forEach(([n, s], i) => {
    const kk = eo((lt - 0.15 - i * 0.1) / 0.25); if (kk <= 0) return;
    const y = 780 + i * 130; ctx.save(); ctx.globalAlpha = kk; ctx.translate((1 - kk) * 60, 0);
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(140, y, 800, 104); ctx.strokeStyle = `rgba(${GOLD_RGB},0.7)`; ctx.lineWidth = 2; ctx.strokeRect(140, y, 800, 104);
    ctx.fillStyle = GOLD; ctx.fillRect(140, y, 104, 104);
    ctx.font = '700 70px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#0a0a0a'; ctx.fillText(n, 192, y + 54);
    ctx.font = '700 46px Osw'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(s, 280, y + 54);
    ctx.restore();
  });
  label(540, 1350, 'DÉJALO EN COMENTARIOS', { size: 44, ls: 6, color: GOLD, a: eo((lt - 0.6) / 0.3) });
  label(540, 1420, 'Fuente: Council on Foreign Relations, Conflicts to Watch in 2027 (17 dic 2026)', { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.5)', a: eo((lt - 0.6) / 0.3) });
};
S.logo = (t, lt, d) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const k = eo(lt / 0.3);
  ctx.save(); ctx.globalAlpha = k; ctx.font = '700 200px Osw'; ctx.letterSpacing = '30px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = GOLD; ctx.shadowBlur = 40 * k; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 555, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = k * 0.8; ctx.fillStyle = GOLD; ctx.fillRect(390, 1040, 300, 3); ctx.restore();
};

const COUNT = { n4: 4, s4a: 4, s4b: 4, n3: 3, s5a: 3, s5b: 3, n2: 2, s6a: 2, s6b: 2, s6c: 2, n1: 1, s7a: 1, s7b: 1, s7c: 1 };
let countSince = {};
window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = 'logo', st = LOGO, en = END;
  if (t < LOGO) for (const k of order) if (t >= SC[k].start && t < SC[k].end + 0.15) { key = k; st = SC[k].start; en = SC[k].end + 0.15; }
  if (t < LOGO && t >= SC[order[order.length - 1]].start) { key = order[order.length - 1]; st = SC[key].start; en = LOGO; }
  const lt = t - st, d = en - st;
  ctx.save();
  // entry zoom (not for number cards / hard cuts)
  if (key[0] === 's' && lt < 0.3) { const z = lerp(1.08, 1, eo(lt / 0.3)); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960); }
  S[key](t, lt, d);
  ctx.restore();
  if (COUNT[key] && key[0] !== 'n') { const n = COUNT[key]; const first = ['n4', 'n3', 'n2', 'n1'][4 - n]; counter(n, t, SC[first].end + 0.15); }
  if (key !== 'logo' && key !== 's8q') subtitles(t);
  if (key[0] === 's' && lt < 0.12) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.12})`; ctx.fillRect(0, 0, W, H); }
  finish(t);
  return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
