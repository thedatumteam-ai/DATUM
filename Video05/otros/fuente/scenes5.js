// ---------- Vídeo 05 · ¿Qué pasaría si España saliera de la UE? ----------
const FL = {};
window.READY = Promise.all(['es', 'fr', 'gb', 'eu'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#B03A2E', REDT = '#ff8a7a';
const WT = TL.map(s => {
  const toks = s.d.split(/\s+/).map(w => w.replace(/^\*/, ''));
  const wts = toks.map(w => (SPOKEN[w] || w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0); let acc = 0;
  return toks.map((w, i) => { const t = s.t0 + (s.t1 - s.t0) * acc / tot; acc += wts[i]; return { w, t }; });
});
const wordT = (i, prefix) => (WT[i].find(o => o.w.startsWith(prefix)) || WT[i][0]).t;
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const EU27 = new Set(['AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE']);

function panelBox(y, h, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgba(8,8,8,0.86)'; ctx.fillRect(40, y, 1000, h);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.strokeRect(40, y, 1000, h);
  ctx.fillStyle = GOLD; ctx.fillRect(40, y, 8, h); ctx.restore();
}
function src(txt, y = 628) { label(1030, y, txt, { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)', align: 'right' }); }
function flag(code, x, y, w, k = 1) {
  const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.3, 1, eo(k));
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function check(x, y, s, col, lw = 7) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.3, y + s * 0.7); ctx.lineTo(x + s, y - s * 0.7); ctx.stroke(); ctx.restore(); }
function cross(x, y, s, col, lw = 10, k = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * clamp(k * 2), y - s + 2 * s * clamp(k * 2)); if (k > 0.5) { const q = clamp(k * 2 - 1); ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * q, y - s + 2 * s * q); } ctx.stroke(); ctx.restore(); }
function star(x, y, r, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.42 : r; ctx.lineTo(x + rad * Math.cos(a), y + rad * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function bigBg(t) { ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); }
// "DESVENTAJA N" header
function header(kicker, title, lt, col = GOLD) {
  panelBox(240, 200, eo(lt / 0.25));
  label(80, 295, kicker, { size: 40, color: col, align: 'left', ls: 4, a: eo(lt / 0.25) });
  label(80, 375, title, { size: 86, color: '#fff', align: 'left', a: eo((lt - 0.1) / 0.25) });
}

// ---------- Europe map ----------
function euMap(t, cam, style) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y || 1030]).center(cam.c);
  const path = d3.geoPath(p, ctx);
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); path(GRAT5); ctx.strokeStyle = `rgba(${GOLD_RGB},0.05)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) {
    const a3 = f.properties.a3; const st = style(a3) || {};
    ctx.save(); if (st.dx || st.dy) ctx.translate(st.dx || 0, st.dy || 0);
    ctx.beginPath(); path(f); ctx.fillStyle = '#1A1A1A'; ctx.fill();
    if (st.fill) { ctx.save(); ctx.fillStyle = st.fill; if (st.glow) { ctx.shadowColor = st.glow; ctx.shadowBlur = 40; } ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = st.stroke || 'rgba(255,255,255,0.28)'; ctx.lineWidth = st.lw || 1.1; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.32, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  return p;
}
const EUCAM = { c: [8, 50], s: 1050 };

const S = {};
S.hook = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const tEs = wordT(0, 'España'), tUE = wordT(0, 'Unión'), tUK = wordT(0, 'Reino');
  const kUK = eio((t - tUK) / 0.8), kEs = eo((t - tEs) / 0.3), kDrift = eio((t - (TL[0].t1 - 0.2)) / 1.2);
  const cam = { c: [lerp(8, 2, kDrift), lerp(50, 47, kDrift)], s: 1050 * (1 + 0.05 * lt) };
  euMap(t, cam, a3 => {
    if (a3 === 'GBR') return t > tUK ? { fill: `rgba(140,140,140,${0.35 * kUK})`, dx: -60 * kUK, dy: -20 * kUK, stroke: 'rgba(255,255,255,0.5)' } : { fill: `rgba(212,175,55,${0.25 * eo((t - tUE) / 0.4)})` };
    if (a3 === 'ESP' && t > tEs) return { fill: 'rgba(212,160,23,0.9)', glow: GOLD, stroke: '#fff3c4', lw: 2.5, dx: -50 * kDrift, dy: 30 * kDrift };
    if (EU27.has(a3)) return { fill: `rgba(212,175,55,${0.25 * eo((t - tUE) / 0.4)})`, stroke: `rgba(${GOLD_RGB},0.5)` };
  });
  panelBox(240, 300, kEs);
  label(80, 320, '¿Y SI ESPAÑA', { size: 84, color: '#fff', align: 'left', a: kEs });
  if (t > tEs) flag('es', 860, 280, 140, kEs);
  label(80, 425, 'SALIERA DE LA UE?', { size: 84, color: GOLD, align: 'left', a: eo((t - tUE) / 0.3) });
  if (t > tUK) { flag('gb', 80, 475, 60, eo((t - tUK) / 0.3)); label(160, 497, 'COMO REINO UNIDO EN 2020', { size: 36, color: 'rgba(255,255,255,0.85)', align: 'left', a: eo((t - tUK) / 0.3) }); }
};

S.art50 = (t, lt, d) => {
  bigBg(t);
  const t2 = TL[2].t0;
  panelBox(240, 260, eo((t - wordT(1, 'artículo')) / 0.3));
  label(540, 330, 'ARTÍCULO 50', { size: 110, color: GOLD, a: eo((t - wordT(1, 'artículo')) / 0.3) });
  label(540, 440, 'TRATADO DE LA UNIÓN EUROPEA', { size: 40, color: '#fff', ls: 3, a: eo((t - wordT(1, 'artículo')) / 0.3) });
  // two timeline bars (2 años vs 3,5 años)
  const x0 = 120, perYear = 220;
  const k1 = eio((t - wordT(1, 'dos')) / 0.9);
  label(x0, 760, 'PLAZO PARA NEGOCIAR', { size: 40, color: '#fff', align: 'left', a: eo((t - wordT(1, 'dos')) / 0.3) });
  if (k1 > 0) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x0, 800, perYear * 3.6, 80); }
  ctx.save(); ctx.fillStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillRect(x0, 800, perYear * 2 * k1, 80); ctx.restore();
  if (k1 > 0) label(x0 + perYear * 2 * k1 + 20, 842, '2 AÑOS', { size: 56, color: GOLD, align: 'left' });
  if (k1 > 0) for (let y = 0; y <= 3; y++) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x0 + y * perYear - 1, 890, 2, 16); }
  if (t > t2) {
    const k2 = eio((t - wordT(2, 'tres')) / 1.1);
    flag('gb', x0, 990, 80, eo((t - t2) / 0.3));
    label(x0 + 100, 1020, 'REINO UNIDO', { size: 40, color: '#fff', align: 'left', a: eo((t - t2) / 0.3) });
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x0, 1080, perYear * 3.6, 80);
    ctx.fillStyle = '#9a9a9a'; ctx.fillRect(x0, 1080, perYear * 3.6 * k2, 80);
    label(x0, 1195, 'JUN 2016', { size: 30, color: 'rgba(255,255,255,0.6)', align: 'left', a: eo((t - t2) / 0.3) });
    label(x0 + perYear * 3.6, 1195, 'ENE 2020', { size: 30, color: 'rgba(255,255,255,0.6)', align: 'right', a: k2 });
    if (k2 >= 1) label(x0 + perYear * 3.6 - 20, 1122, '3,5 AÑOS', { size: 52, color: '#0A0A0A', align: 'right' });
    src('Del referéndum a la salida', 1240);
  }
};

function coin(x, y, r, face, flipX) {
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.02, Math.abs(flipX)), 1);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  if (face === 'euro') { g.addColorStop(0, '#f4dc8a'); g.addColorStop(1, '#a8852a'); } else { g.addColorStop(0, '#e9d7a8'); g.addColorStop(1, '#8a7038'); }
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 40; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(60,40,0,0.6)'; ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, 7); ctx.stroke();
  if (face === 'euro') {
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; star(Math.cos(a) * r * 0.74, Math.sin(a) * r * 0.74, r * 0.06, 'rgba(60,40,0,0.75)'); }
    ctx.fillStyle = 'rgba(60,40,0,0.85)'; ctx.font = `700 ${r * 0.9}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('€', 0, r * 0.04);
  } else {
    ctx.fillStyle = 'rgba(60,40,0,0.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 ${r * 0.62}px Osw`; ctx.fillText('100', 0, -r * 0.12);
    ctx.font = `700 ${r * 0.2}px Osw`; ctx.letterSpacing = (r * 0.03) + 'px'; ctx.fillText('PESETAS', 0, r * 0.38);
  }
  ctx.restore();
}
S.peseta = (t, lt, d) => {
  bigBg(t);
  const tEu = wordT(3, 'euro.'), tP = wordT(3, 'peseta.');
  const fl = eio((t - (tP - 0.35)) / 0.7); const ang = fl * Math.PI;
  const face = ang < Math.PI / 2 ? 'euro' : 'pts';
  const bob = Math.sin(t * 2) * 10;
  coin(540, 980 + bob, 260 * eo((lt) / 0.4), face, Math.cos(ang));
  panelBox(240, 240, eo(lt / 0.3));
  if (t < tP - 0.1) { label(540, 320, 'ADIÓS AL EURO', { size: 100, color: '#fff', a: eo((t - tEu + 1.0) / 0.3) }); }
  else { label(540, 320, 'VUELVE LA PESETA', { size: 100, color: GOLD }); }
  label(540, 420, 'ESCENARIO HIPOTÉTICO', { size: 34, color: 'rgba(255,255,255,0.6)', ls: 6 });
};

// ---------- trade ----------
const DEST = { FRA: [2.5, 46.6], DEU: [10.4, 51.1], ITA: [12.5, 42.8], PRT: [-8.2, 39.6], NLD: [5.3, 52.2], BEL: [4.6, 50.6], POL: [19.4, 52.1] };
S.trade = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const t62 = wordT(5, '62%'), tAd = wordT(6, 'aduanas'), tAr = wordT(6, 'aranceles'), tUK = TL[7].t0;
  const cam = { c: [4, 45.5], s: 1500, y: 1060 };
  const p = euMap(t, cam, a3 => {
    if (a3 === 'ESP') return { fill: 'rgba(212,160,23,0.9)', glow: GOLD, stroke: '#fff3c4', lw: 2.5 };
    if (EU27.has(a3)) return { fill: `rgba(212,175,55,${0.18 * eo((t - t62) / 0.4)})`, stroke: `rgba(${GOLD_RGB},0.45)` };
  });
  const es = p([-3.7, 40.3]);
  const blocked = t > tAd;
  Object.entries(DEST).forEach(([k, ll], i) => {
    const q = p(ll); const kk = eio((t - t62 - i * 0.08) / 0.7); if (kk <= 0) return;
    const c = [(es[0] + q[0]) / 2 - (q[1] - es[1]) * 0.2, (es[1] + q[1]) / 2 + (q[0] - es[0]) * 0.2];
    ctx.save(); ctx.strokeStyle = blocked ? `rgba(176,58,46,0.9)` : GOLD; ctx.lineWidth = 5; if (blocked) ctx.setLineDash([14, 12]);
    ctx.beginPath(); for (let s = 0; s <= 40 * kk; s++) { const u = s / 40; const x = (1 - u) * (1 - u) * es[0] + 2 * (1 - u) * u * c[0] + u * u * q[0], y = (1 - u) * (1 - u) * es[1] + 2 * (1 - u) * u * c[1] + u * u * q[1]; s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.restore();
    // moving dot (slower when blocked)
    const sp = blocked ? 0.15 : 0.6; const u = ((t * sp + i * 0.17) % 1) * kk;
    const x = (1 - u) * (1 - u) * es[0] + 2 * (1 - u) * u * c[0] + u * u * q[0], y = (1 - u) * (1 - u) * es[1] + 2 * (1 - u) * u * c[1] + u * u * q[1];
    ctx.fillStyle = blocked ? REDT : '#fff'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
  });
  // customs barrier at the Pyrenees
  if (blocked) {
    const a = p([-1.8, 43.3]), b = p([3.2, 42.45]); const k = eo((t - tAd) / 0.35);
    ctx.save(); ctx.strokeStyle = RED2; ctx.lineWidth = 10; ctx.shadowColor = RED2; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); ctx.restore();
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 70];
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = RED2; rr(m[0] - 115, m[1] - 34, 230, 68, 10); ctx.fill(); ctx.restore();
    label(m[0], m[1] + 2, 'ADUANA', { size: 44, color: '#fff', a: k });
    if (t > tAr) { const k2 = eo((t - tAr) / 0.3); ctx.save(); ctx.globalAlpha = k2; ctx.fillStyle = 'rgba(8,8,8,0.9)'; rr(m[0] - 130, m[1] + 50, 260, 60, 10); ctx.fill(); ctx.strokeStyle = REDT; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); label(m[0], m[1] + 81, '+ ARANCELES', { size: 36, color: REDT, a: k2 }); }
  }
  header('DESVENTAJA 1', 'EL COMERCIO', lt);
  if (t > t62 - 0.1 && t < tUK) {
    const k = eo((t - t62 + 0.1) / 0.3); panelBox(470, 150, k);
    label(80, 545, Math.round(62 * eio((t - t62) / 0.8)) + '%', { size: 110, color: GOLD, align: 'left', a: k });
    label(330, 525, 'DE LAS EXPORTACIONES', { size: 40, color: '#fff', align: 'left', a: k });
    label(330, 575, 'DE ESPAÑA VAN A LA UE', { size: 40, color: GOLD, align: 'left', a: k });
    src('Fuente: Ministerio de Economía, 2025', 640);
  }
  if (t > tUK) {
    const k = eo((t - tUK) / 0.3); panelBox(470, 150, k);
    flag('gb', 80, 498, 110, k);
    label(225, 545, '−15%', { size: 100, color: REDT, align: 'left', a: k });
    label(470, 525, 'COMERCIO DE REINO UNIDO', { size: 36, color: '#fff', align: 'left', a: k });
    label(470, 572, 'A LARGO PLAZO', { size: 36, color: REDT, align: 'left', a: k });
    src('Fuente: OBR (Reino Unido), estimación', 640);
  }
};

// ---------- money ----------
function euFlag(cx, cy, w, t, gone) {
  const h = w * 2 / 3;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = '#003399'; ctx.fillRect(cx - w / 2, cy - h / 2, w, h); ctx.restore();
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + i / 12 * Math.PI * 2; let x = cx + Math.cos(a) * h * 0.33, y = cy + Math.sin(a) * h * 0.33;
    const g = clamp((gone - i * 0.06) / 0.5); let al = 1;
    if (g > 0) { x += Math.cos(a) * g * 500; y += Math.sin(a) * g * 500 + g * g * 400; al = 1 - g; }
    ctx.save(); ctx.globalAlpha = al; star(x, y, h * 0.055, '#FFCC00'); ctx.restore();
  }
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.8)`; ctx.lineWidth = 3; ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
}
S.money = (t, lt, d) => {
  bigBg(t);
  header('DESVENTAJA 2', 'EL DINERO', lt);
  const tA = wordT(9, 'Adiós'), t100 = wordT(9, '100.000'), t5 = wordT(10, '5.000');
  euFlag(540, 690, 420, t, (t - tA) / 1.2);
  const row = (y, ts, val, l1, l2, srcTxt) => {
    if (t < ts - 0.15) return; const k = eo((t - ts + 0.15) / 0.3);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(176,58,46,0.12)'; ctx.fillRect(80, y - 90, 920, 180); ctx.strokeStyle = RED2; ctx.lineWidth = 3; ctx.strokeRect(80, y - 90, 920, 180); ctx.restore();
    label(110, y - 10, val, { size: 90, color: REDT, align: 'left', a: k });
    label(110, y + 55, l1, { size: 34, color: '#fff', align: 'left', a: k });
    label(970, y + 55, l2, { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)', align: 'right', a: k });
    if (srcTxt) {} };
  row(1010, t100, '−' + fmt(100000 * eio((t - t100) / 0.8)) + ' M€', 'PLAN DE RECUPERACIÓN (FONDOS UE)', 'Hacienda, 2026');
  row(1230, t5, '−' + fmt(4808 * eio((t - t5) / 0.8)) + ' M€/AÑO', 'AYUDAS DIRECTAS DE LA PAC', 'MAPA, campaña 2025');
};

// ---------- people ----------
function capIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(0, -40); ctx.lineTo(60, -10); ctx.lineTo(0, 20); ctx.closePath(); ctx.fill(); ctx.fillRect(-32, 5, 64, 30); ctx.fillRect(48, -10, 5, 45); ctx.beginPath(); ctx.arc(50, 40, 7, 0, 7); ctx.fill(); ctx.restore(); }
function phoneIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; rr(-30, -50, 60, 100, 10); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-22, -38, 44, 70); ctx.strokeStyle = col; ctx.lineWidth = 5; for (let i = 1; i <= 2; i++) { ctx.beginPath(); ctx.arc(0, -52, 14 * i + 8, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke(); } ctx.restore(); }
function docIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-40, -50); ctx.lineTo(20, -50); ctx.lineTo(40, -30); ctx.lineTo(40, 50); ctx.lineTo(-40, 50); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.45)'; for (let i = 0; i < 4; i++) ctx.fillRect(-26, -24 + i * 18, 52, 6); ctx.restore(); }
S.people = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const tFr = wordT(12, 'Francia.'), tP = TL[13].t0, tE = wordT(14, 'Erasmus'), tR = wordT(14, 'roaming');
  const late = t > tE - 0.3;
  const p = euMap(t, { c: [0.5, 44.5], s: 2300, y: 1080 }, a3 => {
    if (a3 === 'ESP') return { fill: 'rgba(212,160,23,0.9)', glow: GOLD, stroke: '#fff3c4', lw: 2.5 };
    if (a3 === 'FRA' && t > tFr) return { fill: 'rgba(212,175,55,0.35)', stroke: `rgba(${GOLD_RGB},0.9)`, lw: 2 };
  });
  if (!late) {
    // people dots crossing Spain -> France
    const a = p([-3.7, 40.4]), b = p([2.3, 47.0]); const kk = eo((t - TL[12].t0) / 0.5);
    for (let i = 0; i < 18; i++) { const u = (t * 0.25 + i / 18) % 1; const stop = t > tP && u > 0.48 && u < 0.6; const uu = stop ? 0.5 : u;
      ctx.save(); ctx.globalAlpha = kk * (stop ? 1 : Math.sin(Math.PI * u)); ctx.fillStyle = stop ? REDT : '#fff'; ctx.beginPath(); ctx.arc(lerp(a[0], b[0], uu) + Math.sin(i * 7) * 30, lerp(a[1], b[1], uu) + Math.cos(i * 5) * 20, 7, 0, 7); ctx.fill(); ctx.restore(); }
    if (t > tP) { const q1 = p([-1.8, 43.3]), q2 = p([3.2, 42.45]); const k = eo((t - tP) / 0.35); ctx.save(); ctx.strokeStyle = RED2; ctx.lineWidth = 10; ctx.shadowColor = RED2; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(lerp(q1[0], q2[0], k), lerp(q1[1], q2[1], k)); ctx.stroke(); ctx.restore();
      const kd = eo((t - wordT(13, 'permisos')) / 0.3); if (kd > 0) { ctx.save(); ctx.globalAlpha = kd; ctx.fillStyle = 'rgba(8,8,8,0.9)'; rr(560, 760, 420, 120, 14); ctx.fill(); ctx.strokeStyle = REDT; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); docIcon(625, 820, 80, REDT); label(690, 805, 'PERMISO DE', { size: 34, color: '#fff', align: 'left', a: kd }); label(690, 850, 'RESIDENCIA Y TRABAJO', { size: 34, color: REDT, align: 'left', a: kd }); }
    }
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
    const items = [[tE, 'ERASMUS', capIcon], [tR, 'ROAMING GRATIS', phoneIcon]];
    items.forEach(([ts, name, ic], i) => { const x = 290 + i * 500, y = 1000; const k = eo((t - ts + 0.2) / 0.3); if (k <= 0) return;
      ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(255,255,255,0.05)'; rr(x - 210, y - 210, 420, 420, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      ic(x, y - 30, 200, GOLD); label(x, y + 150, name, { size: 46, color: '#fff', a: k }); cross(x, y - 30, 130, RED2, 16, (t - ts - 0.15) / 0.4); });
  }
  header('DESVENTAJA 3', 'LAS PERSONAS', lt);
  if (t > tFr - 0.1 && !late) {
    const k = eo((t - tFr + 0.1) / 0.3); panelBox(470, 150, k); flag('fr', 80, 498, 110, k);
    label(225, 545, fmt(329548 * eio((t - tFr) / 0.9)), { size: 96, color: GOLD, align: 'left', a: k });
    label(590, 525, 'ESPAÑOLES', { size: 38, color: '#fff', align: 'left', a: k }); label(590, 572, 'VIVEN EN FRANCIA', { size: 38, color: GOLD, align: 'left', a: k });
    src('Fuente: INE, PERE 2026', 640);
  }
};

function barrel(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; rr(-45, -60, 90, 120, 14); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-45, -25, 90, 8); ctx.fillRect(-45, 17, 90, 8); ctx.restore(); }
S.pes2 = (t, lt, d) => {
  bigBg(t);
  header('DESVENTAJA 4', 'LA NUEVA PESETA', lt);
  const tV = wordT(16, 'perdiera'), tPe = wordT(16, 'petróleo,'), tC = wordT(16, 'caro.');
  const sh = lerp(1, 0.6, eio((t - tV) / 0.8));
  coin(320, 900, 190 * sh * eo(lt / 0.4), 'pts', 1);
  if (t > tV) { const k = eo((t - tV) / 0.3); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = RED2; ctx.beginPath(); ctx.moveTo(560, 760); ctx.lineTo(560, 960); ctx.lineTo(520, 960); ctx.lineTo(590, 1050); ctx.lineTo(660, 960); ctx.lineTo(620, 960); ctx.lineTo(620, 760); ctx.closePath(); ctx.fill(); ctx.restore(); label(820, 900, 'PIERDE', { size: 56, color: REDT, a: k }); label(820, 965, 'VALOR', { size: 56, color: REDT, a: k }); }
  if (t > tPe - 0.1) { const k = eo((t - tPe + 0.1) / 0.3); barrel(380, 1260, 150, `rgba(150,150,150,${k})`); label(380, 1265, 'PETRÓLEO', { size: 26, color: '#0A0A0A', a: k });
    if (t > tC - 0.2) { const k2 = eo((t - tC + 0.2) / 0.3); ctx.save(); ctx.globalAlpha = k2; ctx.fillStyle = RED2; ctx.beginPath(); ctx.moveTo(560, 1340); ctx.lineTo(560, 1220); ctx.lineTo(520, 1220); ctx.lineTo(590, 1130); ctx.lineTo(660, 1220); ctx.lineTo(620, 1220); ctx.lineTo(620, 1340); ctx.closePath(); ctx.fill(); ctx.restore(); label(820, 1235, 'MÁS CARO', { size: 56, color: REDT, a: k2 }); } }
  label(540, 500, 'ESCENARIO HIPOTÉTICO', { size: 30, color: 'rgba(255,255,255,0.55)', ls: 6 });
};

S.giro = (t, lt, d) => {
  ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.04);
  const k = eo((lt - 0.05) / 0.3), k2 = eo((t - wordT(17, 'Sí.')) / 0.2);
  ctx.save(); ctx.translate(540, 860); ctx.scale(lerp(1.4, 1, k), lerp(1.4, 1, k));
  label(0, -90, '¿Y ALGUNA VENTAJA?', { size: 100, color: '#fff', a: k });
  ctx.save(); ctx.scale(lerp(1.6, 1, k2), lerp(1.6, 1, k2)); label(0, 80, 'SÍ', { size: 220, color: GOLD, a: k2 }); ctx.restore();
  ctx.restore();
};

function fishIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(-5, 0, 40, 22, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(55, -22); ctx.lineTo(55, 22); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(-28, -5, 5, 0, 7); ctx.fill(); ctx.restore(); }
function coinIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.font = '700 52px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('€', 0, 2); ctx.restore(); }
function dealIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 18, 40, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.stroke(); ctx.restore(); }
function tagIcon(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-40, -25); ctx.lineTo(20, -25); ctx.lineTo(45, 0); ctx.lineTo(20, 25); ctx.lineTo(-40, 25); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(18, 0, 6, 0, 7); ctx.fill(); ctx.restore(); }
S.pros = (t, lt, d) => {
  bigBg(t);
  panelBox(240, 180, eo(lt / 0.25)); label(80, 330, 'VENTAJAS', { size: 100, color: GOLD, align: 'left' });
  const rows = [[TL[18].t0, coinIcon, 'SIN CUOTA A BRUSELAS', '+10.000 M€ AL AÑO', 'Comisión Europea'], [TL[19].t0, dealIcon, 'ACUERDOS COMERCIALES', 'PROPIOS, CON QUIEN QUIERA', ''], [TL[20].t0, tagIcon, 'MONEDA MÁS BARATA', 'EXPORTAR Y ATRAER TURISTAS', ''], [TL[21].t0, fishIcon, 'SUS AGUAS DE PESCA', 'BAJO CONTROL PROPIO', '']];
  rows.forEach(([ts, ic, a, b, s], i) => {
    if (t < ts - 0.1) return; const k = eo((t - ts + 0.1) / 0.35); const y = 580 + i * 195;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(lerp(60, 0, k), 0); ctx.fillStyle = 'rgba(212,175,55,0.1)'; ctx.fillRect(60, y, 960, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(60, y, 960, 170);
    ic(150, y + 85, 120, GOLD); ctx.restore();
    label(240 + lerp(60, 0, k), y + 60, a, { size: 52, color: '#fff', align: 'left', a: k });
    label(240 + lerp(60, 0, k), y + 120, b, { size: 38, color: GOLD, align: 'left', a: k });
    if (s) label(1000, y + 150, s, { size: 20, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.5)', align: 'right', a: k });
    const kc = eo((t - ts - 0.3) / 0.25); if (kc > 0) { ctx.save(); ctx.globalAlpha = kc; check(950, y + 70, 26, GOLD, 8); ctx.restore(); }
  });
};

S.balance = (t, lt, d) => {
  bigBg(t);
  const tUK = wordT(22, 'Reino'), t4 = wordT(22, '4%');
  panelBox(240, 260, eo(lt / 0.3));
  label(80, 320, 'PERO OJO', { size: 90, color: '#fff', align: 'left' });
  if (t > tUK) { flag('gb', 80, 380, 110, eo((t - tUK) / 0.3)); label(225, 420, 'PRODUCTIVIDAD DE REINO UNIDO', { size: 42, color: GOLD, align: 'left', a: eo((t - tUK) / 0.3) }); label(225, 470, 'A LARGO PLAZO', { size: 32, color: 'rgba(255,255,255,0.7)', align: 'left', a: eo((t - tUK) / 0.3) }); }
  src('Fuente: OBR (Reino Unido), estimación de 2024', 525);
  const base = 1300, hMax = 560, k = eio((t - (t4 - 1.0)) / 1.0);
  const bars = [[300, 'SI SE HUBIERA QUEDADO', 100, '#7a7a7a', '#fff'], [780, 'CON EL BREXIT', 100 - 4 * eio((t - t4) / 0.6), RED2, REDT]];
  bars.forEach(([x, name, v, col, tc]) => { const h = hMax * (v / 100) * k; ctx.fillStyle = col; ctx.fillRect(x - 140, base - h, 280, h);
    if (k > 0.3) label(x, base - h - 45, v === 100 ? '100' : Math.round(v), { size: 64, color: tc, a: eo((k - 0.3) / 0.3) });
    label(x, base + 45, name, { size: 32, color: '#fff', a: k }); });
  // the gap
  if (t > t4) { const gk = eo((t - t4 - 0.3) / 0.3); const yTop = base - hMax; ctx.save(); ctx.globalAlpha = gk; ctx.setLineDash([10, 8]); ctx.strokeStyle = REDT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300, yTop); ctx.lineTo(950, yTop); ctx.stroke(); ctx.restore(); label(540, 1000, '−4%', { size: 92, color: REDT, a: gk }); }
  label(540, 1395, 'ÍNDICE: SEGUIR EN LA UE = 100', { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.5)', a: k });
};

S.vote = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  euMap(t, { c: [6, 48], s: 1100 }, a3 => { if (a3 === 'ESP') return { fill: 'rgba(212,160,23,0.7)', stroke: '#fff3c4', lw: 2 }; if (EU27.has(a3)) return { fill: 'rgba(212,175,55,0.12)', stroke: `rgba(${GOLD_RGB},0.35)` }; });
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H);
  panelBox(240, 230, eo(lt / 0.3));
  label(540, 320, '¿TÚ QUÉ VOTARÍAS?', { size: 96, color: '#fff' });
  label(540, 410, 'TE LEO EN COMENTARIOS', { size: 44, color: GOLD, ls: 4, a: eo((t - wordT(23, 'Te')) / 0.3) });
  const tQ = wordT(23, 'quedarte'), tS = wordT(23, 'salir?');
  const btn = (y, ts, txt, fill) => { if (t < ts - 0.1) return; const k = eo((t - ts + 0.1) / 0.3); const pul = 1 + 0.03 * Math.sin(t * 6);
    ctx.save(); ctx.globalAlpha = k; ctx.translate(540, y); ctx.scale(lerp(0.7, 1, k) * pul, lerp(0.7, 1, k) * pul); ctx.fillStyle = fill ? GOLD : 'rgba(8,8,8,0.9)'; rr(-330, -80, 660, 160, 80); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    label(540, y + 4, txt, { size: 80, color: fill ? '#0A0A0A' : GOLD, a: k }); };
  btn(800, tQ, 'QUEDARSE', true); btn(1040, tS, 'SALIR', false);
  if (t > tQ) flag('eu', 120, 760, 100, eo((t - tQ) / 0.3));
  if (t > tS) flag('es', 860, 1000, 100, eo((t - tS) / 0.3));
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(0, 1220, W, 220); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1330); ctx.restore(); }
};

window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = order[0]; for (const k of order) if (t >= SC[k].start) key = k;
  const st = SC[key].start, lt = t - st, d = SC[key].end - st;
  S[key](t, lt, d);
  if (t < LOGO) subtitles(t);
  finish(t);
  return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
