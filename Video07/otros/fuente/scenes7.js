// ---------- Vídeo 07 · ¿Y si España y Portugal fueran un solo país? ----------
const FL = {};
window.READY = Promise.all(['es', 'pt', 'fr', 'it', 'de', 'eu'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#B03A2E', REDT = '#ff8a7a';
const WT = TL.map(s => {
  const toks = s.d.split(/\s+/).map(w => w.replace(/^\*/, ''));
  const wts = toks.map(w => (SPOKEN[w] || w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0); let acc = 0;
  return toks.map((w, i) => { const t = s.w ? s.w[i] : s.t0 + (s.t1 - s.t0) * acc / tot; acc += wts[i]; return { w, t }; });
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
const PTC = '52,150,96'; // verde Portugal
const IBW = 'rgba(255,255,255,0.95)';
// Península: ESP y PRT separados (sep 1) o fundidos en un solo país (sep 0)
function iberia(t, cam, sep, o = {}) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y || 1030]).center(cam.c);
  const path = d3.geoPath(p, ctx);
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); path(GRAT5); ctx.strokeStyle = `rgba(${GOLD_RGB},0.09)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) { const a = f.properties.a3; if (a === 'ESP' || a === 'PRT' || !visible(p, f)) continue;
    ctx.beginPath(); path(f); const st = o.style && o.style(a); ctx.fillStyle = (st && st.fill) || '#1c1d21'; ctx.fill(); ctx.strokeStyle = (st && st.stroke) || 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.2; ctx.stroke(); }
  const dE = 46 * sep, dP = -70 * sep, m = 1 - sep;
  const each = fn => { for (const [a, dx] of [['PRT', dP], ['ESP', dE]]) { ctx.save(); ctx.translate(dx + (o.shake || 0) * (a === 'PRT' ? -1 : 1), 0); ctx.beginPath(); path(F[a]); fn(a); ctx.restore(); } };
  ctx.save(); ctx.shadowColor = o.glow || GOLD; ctx.shadowBlur = o.blur == null ? 45 : o.blur; each(() => { ctx.strokeStyle = o.edge || '#fff3c4'; ctx.lineWidth = 9; ctx.stroke(); }); ctx.restore();
  each(a => { const g = a === 'PRT' ? `rgb(${[52, 150, 96].map((v, i) => Math.round(lerp(v, [212, 160, 23][i], m))).join(',')})` : 'rgb(212,160,23)';
    ctx.fillStyle = o.fill || g; ctx.fill(); ctx.strokeStyle = o.fill || g; ctx.lineWidth = lerp(1, 4, m); ctx.stroke(); });
  if (o.border) { ctx.save(); ctx.beginPath(); path(F.PRT); ctx.clip(); ctx.beginPath(); path(F.ESP); ctx.strokeStyle = o.border; ctx.lineWidth = 26; ctx.shadowColor = o.border; ctx.shadowBlur = 25; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.7)'); g.addColorStop(0.32, 'rgba(0,0,0,0)'); g.addColorStop(0.72, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  return p;
}
const CAM = { c: [-3.6, 40.0], s: 3500, y: 1010 };
function big(y, txt, size, col, k, x = 540) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = lerp(1.45, 1, eo(k)); ctx.scale(s, s); label(0, 0, txt, { size, color: col, a: clamp(k * 1.5) }); ctx.restore(); }
function kicker(txt, title, lt) { panelBox(240, 200, eo((lt + 0.1) / 0.25)); label(80, 293, txt, { size: 40, color: GOLD, align: 'left', ls: 4, a: eo((lt + 0.1) / 0.25) }); label(80, 375, title, { size: 82, color: '#fff', align: 'left', a: eo(lt / 0.25) }); }
function twoFlags(x, y, w, k) { flag('es', x, y, w, k); flag('pt', x + w * 0.62, y + w * 0.32, w, k); }
function crown(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 25; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-58, -28); ctx.lineTo(-26, 0); ctx.lineTo(0, -46); ctx.lineTo(26, 0); ctx.lineTo(58, -28); ctx.lineTo(50, 30); ctx.closePath(); ctx.fill(); ctx.fillRect(-50, 36, 100, 13); for (const [a, b] of [[-58, -33], [0, -52], [58, -33]]) { ctx.beginPath(); ctx.arc(a, b, 8, 0, 7); ctx.fill(); } ctx.restore(); }
function temple(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 25; ctx.beginPath(); ctx.moveTo(-58, -20); ctx.lineTo(0, -52); ctx.lineTo(58, -20); ctx.closePath(); ctx.fill(); for (const a of [-42, -16, 10, 36]) ctx.fillRect(a - 3, -14, 13, 46); ctx.fillRect(-56, 36, 112, 13); ctx.restore(); }

const S = {};
S.hook = (t, lt) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const tU = wordT(0, 'un'), tP = wordT(0, 'país?');
  const k = clamp((t - (tU - 0.1)) / 0.45), sep = 1 - k * k * k;
  const fl = t > tU + 0.35 ? Math.exp(-(t - tU - 0.35) / 0.18) : 0;
  iberia(t, { ...CAM, s: 3350 * (1 + 0.025 * t) }, sep, { blur: 45 + 90 * fl, shake: 0 });
  if (sep > 0.05) { const a = clamp(sep * 1.5); label(180, 1020, 'PORTUGAL', { size: 52, color: '#fff', a }); label(610, 1020, 'ESPAÑA', { size: 84, color: '#0A0A0A', a }); }
  else big(1000, 'UN SOLO PAÍS', 118, '#fff', (t - tU - 0.35) / 0.3);
  if (fl > 0.02) { ctx.fillStyle = `rgba(255,240,190,${0.65 * fl})`; ctx.fillRect(0, 0, W, H); }
  panelBox(240, 270, 1);
  label(80, 318, '¿Y SI ESPAÑA Y PORTUGAL', { size: 72, color: '#fff', align: 'left' });
  label(80, 425, 'FUERAN UN SOLO PAÍS?', { size: 90, color: GOLD, align: 'left' });
  flag('es', 872, 292, 68, 1); flag('pt', 950, 292, 68, 1);
};

function rank(t, t0, rows, y0, max, hiK) {
  rows.forEach(([codes, name, v, txt, hi], i) => {
    const k = eio((t - t0 - i * 0.08) / 0.7), y = y0 + i * 175; if (k <= 0) return;
    if (codes.length === 2) { flag('es', 70, y - 26, 74, k); flag('pt', 106, y + 2, 74, k); } else flag(codes[0], 78, y - 14, 92, k);
    label(210, y - 32, name, { size: 42, color: hi ? GOLD : '#fff', align: 'left', a: k });
    ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fillRect(210, y, 600, 74);
    ctx.save(); if (hi) { ctx.shadowColor = GOLD; ctx.shadowBlur = 28; } ctx.fillStyle = hi ? GOLD : '#77787d'; ctx.fillRect(210, y, 600 * v / max * k, 74); ctx.restore();
    label(835, y + 40, txt, { size: 60, color: hi ? GOLD : '#fff', align: 'left', a: k });
  });
}
S.pop = (t, lt) => {
  bigBg(t); const t61 = wordT(1, '61'), tI = wordT(1, 'Italia.');
  iberia(t, { c: [-3.6, 40], s: 3700 + 60 * lt, y: 1000 }, 0, { blur: 10, fill: '#3a2f10', edge: '#6b5718' });
  ctx.fillStyle = 'rgba(8,8,8,0.35)'; ctx.fillRect(0, 0, W, H);
  panelBox(240, 260, 1);
  label(80, 350, Math.round(61 * eio((t - t61 + 0.25) / 0.55)) + ' MILLONES', { size: 138, color: GOLD, align: 'left' });
  label(80, 455, 'DE HABITANTES', { size: 50, color: '#fff', align: 'left' });
  rank(t, t61 + 0.35, [[['de'], 'ALEMANIA', 83.5, '83,5 M'], [['fr'], 'FRANCIA', 69.1, '69,1 M'], [['es', 'pt'], 'ESPAÑA + PORTUGAL', 61, '61 M', 1], [['it'], 'ITALIA', 58.9, '58,9 M']], 680, 83.5);
  if (t > tI) { const k = eo((t - tI) / 0.3); ctx.save(); ctx.globalAlpha = k * (0.6 + 0.4 * Math.sin(t * 12)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.strokeRect(50, 966, 980, 330); ctx.restore(); }
  src('Fuente: Eurostat, 1 enero 2026', 530);
};
S.gdp = (t, lt) => {
  bigBg(t); const t2 = wordT(2, '2');
  panelBox(240, 260, 1);
  label(80, 350, 'CASI 2 BILLONES', { size: 128, color: GOLD, align: 'left', a: eo((lt + 0.1) / 0.3) });
  label(80, 455, 'DE EUROS DE PIB AL AÑO', { size: 50, color: '#fff', align: 'left' });
  src('Fuente: Eurostat (Destatis), 2025', 530);
  // monedas apiladas: 17 de España + 3 de Portugal (cada una, 100.000 M€)
  const n = 20 * eio(lt / 1.35);
  for (let i = 0; i < 20; i++) { const kk = clamp(n - i); if (kk <= 0) continue; const pt = i >= 17; const y = 1330 - i * 33 - (1 - eo(kk)) * 260;
    ctx.save(); ctx.globalAlpha = kk; const g = ctx.createLinearGradient(220, 0, 620, 0); const c = pt ? ['#1f6a43', '#4fc487', '#1f6a43'] : ['#8a6a14', '#f0d275', '#8a6a14']; g.addColorStop(0, c[0]); g.addColorStop(0.4, c[1]); g.addColorStop(1, c[2]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(420, y + 26, 200, 42, 0, 0, Math.PI); ctx.lineTo(220, y); ctx.ellipse(420, y, 200, 42, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(420, y, 200, 42, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  const a = eo((lt - 0.3) / 0.3), b = eo((lt - 1.15) / 0.3);
  flag('es', 680, 984, 110, a); label(680, 1140, '1,69', { size: 92, color: GOLD, align: 'left', a }); label(845, 1152, 'BILLONES', { size: 42, color: '#fff', align: 'left', a });
  flag('pt', 680, 612, 110, b); label(680, 770, '0,31', { size: 92, color: '#5fd49a', align: 'left', a: b }); label(845, 782, 'BILLONES', { size: 42, color: '#fff', align: 'left', a: b });
};
const SEATS = (() => { const rows = 14, r = []; const rad = i => 190 + i * 24; let tot = 0; for (let i = 0; i < rows; i++) tot += rad(i); let left = 720; for (let i = 0; i < rows; i++) { const n = i === rows - 1 ? left : Math.round(720 * rad(i) / tot); left -= n; for (let j = 0; j < n; j++) { const a = Math.PI * (1 - j / (n - 1)); r.push([a, rad(i)]); } } return r.sort((x, y) => y[0] - x[0] || x[1] - y[1]); })();
S.mep = (t, lt) => {
  bigBg(t); const t82 = wordT(3, '82'), tF = wordT(3, 'Francia.'), tu = wordT(3, 'uno');
  kicker('PARLAMENTO EUROPEO', '720 ESCAÑOS', lt);
  const n = 82 * eio((t - t82 + 0.35) / 0.8), nf = 81 * eio((t - tu + 0.1) / 0.6);
  SEATS.forEach(([a, r], i) => { const app = clamp((lt * 1.6 - i / 720) * 6); if (app <= 0) return; const x = 540 + Math.cos(a) * r * 0.98, y = 1010 - Math.sin(a) * r * 0.98;
    let c = '#4b4c52'; if (i < n) c = i < 61 ? GOLD : '#4fc487'; else if (i >= 720 - nf) c = '#6f9bff';
    ctx.globalAlpha = app; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, c === '#4b4c52' ? 6.5 : 9, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
  const k = eo((t - t82 + 0.3) / 0.3), kf = eo((t - tu + 0.05) / 0.3);
  twoFlags(80, 1085, 84, k); label(345, 1190, String(Math.round(n)), { size: 210, color: GOLD, a: k, align: 'center' }); label(290, 1335, 'ESPAÑA 61 + PORTUGAL 21', { size: 38, color: '#fff', a: k });
  flag('fr', 880, 1095, 104, kf); label(770, 1190, String(Math.round(nf)), { size: 210, color: '#8fb1ff', a: kf }); label(770, 1335, 'FRANCIA', { size: 38, color: '#fff', a: kf });
  src('Suma de los escaños actuales (2024-2029); el reparto se renegociaría', 490);
};
S.prob = (t, lt) => {
  const tE = wordT(4, 'España'), tR = wordT(4, 'rey;'), tP = wordT(4, 'Portugal'), tRe = wordT(4, 'república.');
  bigBg(t); const ke = eo((t - tE + 0.1) / 0.35), kp = eo((t - tP + 0.1) / 0.35);
  ctx.save(); ctx.globalAlpha = ke; ctx.fillStyle = 'rgba(212,160,23,0.16)'; ctx.fillRect(lerp(-540, 0, ke), 520, 540, 860); ctx.restore();
  ctx.save(); ctx.globalAlpha = kp; ctx.fillStyle = 'rgba(52,150,96,0.2)'; ctx.fillRect(lerp(1080, 540, kp), 520, 540, 860); ctx.restore();
  if (t > tE - 0.1) { flag('es', 170, 580, 200, ke); label(270, 800, 'ESPAÑA', { size: 70, color: '#fff', a: ke }); const k = eo((t - tR + 0.1) / 0.25); if (k > 0) { ctx.save(); ctx.globalAlpha = k; crown(270, 1000, 230 * lerp(1.5, 1, k), GOLD); ctx.restore(); label(270, 1230, 'MONARQUÍA', { size: 86, color: GOLD, a: k }); } }
  if (t > tP - 0.1) { flag('pt', 710, 580, 200, kp); label(810, 800, 'PORTUGAL', { size: 70, color: '#fff', a: kp }); const k = eo((t - tRe + 0.1) / 0.25); if (k > 0) { ctx.save(); ctx.globalAlpha = k; temple(810, 1000, 230 * lerp(1.5, 1, k), '#5fd49a'); ctx.restore(); label(810, 1230, 'REPÚBLICA', { size: 86, color: '#5fd49a', a: k }); }
    ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(540, 690, 62 * kp, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke(); label(540, 693, 'VS', { size: 60, color: '#fff', a: kp }); }
  kicker('PERO…', '¿EL PROBLEMA?', lt + 0.1);
};
S.wage = (t, lt) => {
  bigBg(t); const t3 = wordT(5, '301'), tb = wordT(5, 'bajo.');
  kicker('SALARIO MÍNIMO 2026', '14 PAGAS, BRUTO', lt); src('Fuente: Gobierno de España y Eurofound', 490);
  const base = 1330, hm = 640, k1 = eio(lt / 0.7), k2 = eio((lt - 0.2) / 0.7);
  const bar = (x, v, k, col, code, tc) => { const h = hm * v / 1221 * k; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.fillStyle = col; ctx.fillRect(x - 150, base - h, 300, h); ctx.restore(); flag(code, x - 60, base - 120, 120, k); label(x, base - h - 58, fmt(v * k) + ' €', { size: 100, color: tc, a: clamp(k * 2) }); };
  bar(290, 1221, k1, GOLD, 'es', GOLD); bar(790, 920, k2, '#349660', 'pt', '#5fd49a');
  const g = eo((t - t3 + 0.1) / 0.3); if (g > 0) { const yT = base - hm, y9 = base - hm * 920 / 1221;
    ctx.save(); ctx.globalAlpha = g; ctx.setLineDash([12, 10]); ctx.strokeStyle = REDT; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(440, yT); ctx.lineTo(1000, yT); ctx.stroke(); ctx.restore();
    big(yT - 70, '−301 €', 150, REDT, (t - t3 + 0.1) / 0.3, 770); }
};
S.hist = (t, lt) => {
  const T0 = TL[7].t0, t15 = wordT(7, '1580'), tR = wordT(7, 'rey'), t60 = wordT(7, '60'), tG = wordT(7, 'guerra.');
  ctx.fillStyle = '#0c0906'; ctx.fillRect(0, 0, W, H);
  const war = t > tG - 0.1, wk = eo((t - tG + 0.1) / 0.25);
  const sh = war ? Math.sin(t * 90) * 9 * Math.exp(-(t - tG + 0.1) / 0.25) : 0;
  iberia(t, { ...CAM, s: 3300 + 70 * lt }, war ? 0.35 * wk : 0, { fill: war ? null : '#a07a35', edge: war ? '#ff8a7a' : '#ecd9a6', glow: war ? RED : '#a07a35', shake: sh, border: war ? RED : null });
  // tono pergamino
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = war ? 'rgba(200,40,20,0.25)' : 'rgba(200,150,70,0.22)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (t < T0 - 0.1) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H); const k = (t - wordT(6, 'ya') + 0.1) / 0.25; big(830, 'ESTO', 130, '#fff', (lt - 0.15) / 0.3); big(1010, 'YA PASÓ', 250, GOLD, k); return; }
  panelBox(240, 260, 1);
  if (!war) { const y = Math.round(lerp(1580, 1640, eio((t - tR) / (t60 - tR + 0.3))));
    label(80, 350, String(y), { size: 160, color: GOLD, align: 'left', a: eo((t - t15 + 0.2) / 0.2) });
    label(440, 320, 'UN MISMO REY', { size: 68, color: '#fff', align: 'left', a: eo((t - tR + 0.1) / 0.3) }); label(440, 395, 'PARA LOS DOS REINOS', { size: 46, color: GOLD, align: 'left', a: eo((t - tR + 0.1) / 0.3) });
    label(80, 462, 'DE FELIPE II A FELIPE IV', { size: 36, color: 'rgba(255,255,255,0.75)', align: 'left', ls: 2 });
    const k = eo((t - tR + 0.15) / 0.3); if (k > 0) { ctx.save(); ctx.globalAlpha = k; crown(540, lerp(700, 940, k), 330, '#fff0c0'); ctx.restore(); }
    big(1190, '60 AÑOS', 130, '#fff', (t - t60 + 0.1) / 0.25);
  } else { label(80, 350, 'GUERRA', { size: 160, color: REDT, align: 'left' }); label(80, 462, '1640 – 1668 · PORTUGAL RECUPERA SU INDEPENDENCIA', { size: 38, color: '#fff', align: 'left' });
    const f = Math.exp(-(t - tG + 0.1) / 0.12); ctx.fillStyle = `rgba(255,120,90,${0.5 * f})`; ctx.fillRect(0, 0, W, H); }
};
function person(x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.3, s * 0.19, 0, 7); ctx.fill(); rr(x - s * 0.25, y - s * 0.07, s * 0.5, s * 0.52, s * 0.16); ctx.fill(); }
S.poll = (t, lt) => {
  bigBg(t); const t6 = wordT(8, '68%'), tU = wordT(8, 'unión');
  panelBox(240, 260, 1); const k = eio((t - t6 + 0.1) / 0.9);
  flag('pt', 80, 280, 190, 1);
  label(310, 350, k > 0 ? Math.round(68 * k) + '%' : '2016', { size: 170, color: GOLD, align: 'left' });
  label(690, 315, 'DE LOS', { size: 50, color: '#fff', align: 'left', a: clamp(k * 3) }); label(690, 383, 'PORTUGUESES', { size: 58, color: '#fff', align: 'left', a: clamp(k * 3) });
  label(80, 462, 'A FAVOR DE ALGUNA FORMA DE UNIÓN POLÍTICA', { size: 41, color: GOLD, align: 'left', a: eo((t - tU + 0.9) / 0.3) });
  src('Fuente: Barómetro del Real Instituto Elcano, 2016', 530);
  for (let i = 0; i < 100; i++) { const x = 126 + (i % 10) * 92, y = 625 + Math.floor(i / 10) * 78; const app = clamp((lt * 2.2 - i / 100) * 5); if (app <= 0) continue; ctx.globalAlpha = app; const on = i < 68 * k; person(x, y, on ? 74 : 66, on ? '#4fc487' : '#44454b'); } ctx.globalAlpha = 1;
};
S.vote = (t, lt) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const tS = wordT(9, 'sí'), tN = wordT(9, 'no?'), tC = wordT(9, 'capital:'), tM = wordT(9, 'Madrid'), tL = wordT(9, 'Lisboa?');
  const p = iberia(t, { ...CAM, y: 1090, s: 3500 + 30 * lt }, 0, { blur: 30 });
  panelBox(240, 210, 1); const two = t > tC - 0.35;
  label(540, 345, two ? '¿Y LA CAPITAL?' : '¿TÚ QUÉ VOTARÍAS?', { size: 108, color: two ? GOLD : '#fff' });
  const btn = (x, ts, txt, fill, col) => { if (t < ts - 0.1) return; const k = eo((t - ts + 0.1) / 0.25), q = lerp(0.6, 1, k) * (1 + 0.025 * Math.sin(t * 7)); ctx.save(); ctx.globalAlpha = k; ctx.translate(x, 575); ctx.scale(q, q); ctx.fillStyle = fill; rr(-215, -80, 430, 160, 80); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); label(0, 5, txt, { size: 110, color: col }); ctx.restore(); };
  btn(290, tS, 'SÍ', '#2f8a58', '#fff'); btn(790, tN, 'NO', RED2, '#fff');
  const pin = (ll, ts, txt, x, y) => { if (t < ts - 0.1) return; const k = eo((t - ts + 0.1) / 0.3), q = p(ll); const yy = q[1] - (1 - k) * 200;
    ring(q[0], q[1], 20 + ((t * 60) % 60), '10,10,10', 1 - ((t * 60) % 60) / 60, 5);
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(q[0], yy - 46, 30, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(q[0], yy); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q[0], yy - 46, 12, 0, 7); ctx.fill(); ctx.restore();
    const w = 300; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(8,8,8,0.92)'; rr(x - w / 2, y - 52, w, 104, 18); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); label(x, y + 3, txt, { size: 76, color: '#fff', a: k }); };
  const m = p([-3.7, 40.42]), l = p([-9.14, 38.72]);
  pin([-3.7, 40.42], tM, 'MADRID', m[0] + 30, m[1] + 80); pin([-9.14, 38.72], tL, 'LISBOA', l[0] + 90, l[1] + 80);
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(0, 1370, W, 220); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1482); ctx.restore(); }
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
