// ---------- Vídeo 12 · ¿Y si España prohibiera los toros? (debate a dos voces) ----------
const FL = {};
window.READY = Promise.all(['es', 'co', 'pt', 'es-ct'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const TEAL = '#5FD6C3', RED2 = '#B03A2E', REDT = '#ff8a7a', GREY = 'rgba(255,255,255,0.35)';
const WT = TL.map(s => s.d.split(/\s+/).map((w, i) => ({ w: w.replace(/^([¿¡]?)\*/, '$1'), t: s.w[i] })));
const W_ = (i, p) => { const o = WT[i].find(o => o.w.replace(/^[¿¡]/, '').startsWith(p)); if (!o) throw new Error('palabra ' + i + ' ' + p); return o.t; };
const kk = (t, ts, d = 0.3) => eo((t - ts + 0.1) / d);
function panelBox(y, h, a = 1, col = GOLD) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgba(8,8,8,0.88)'; ctx.fillRect(40, y, 1000, h); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(40, y, 1000, h); ctx.fillStyle = col; ctx.fillRect(40, y, 8, h); ctx.restore(); }
function src(txt, y) { label(1030, y, txt, { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.65)', align: 'right' }); }
function flag(code, x, y, w, k = 1) { const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75; ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.3, 1, eo(k)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function cross(x, y, s, col, lw, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore(); }
function bigBg(t) { ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); }
function stamp(x, y, txt, k, col, rot = -0.06, size = 90) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.7, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2); ctx.font = `700 ${size}px Osw`; const w = ctx.measureText(txt).width + 60, h = size * 1.45; ctx.fillStyle = col; rr(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, size * 0.04); ctx.restore(); }
function person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -24, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-36, 44); ctx.quadraticCurveTo(-36, 4, 0, 4); ctx.quadraticCurveTo(36, 4, 36, 44); ctx.closePath(); ctx.fill(); ctx.restore(); }
function txt(x, y, s, size, col, a = 1, align = 'center') { ctx.save(); ctx.globalAlpha = clamp(a); ctx.font = `700 ${size}px Osw`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
function woman(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-25, 2); ctx.quadraticCurveTo(-32, -50, 0, -50); ctx.quadraticCurveTo(32, -50, 25, 2); ctx.closePath(); ctx.globalAlpha *= .6; ctx.fill(); ctx.globalAlpha /= .6; ctx.restore(); person(x, y, s, col); }
function spain(cy, scale, a = 1, col = 'rgb(200,155,35)') { const p = d3.geoMercator().scale(scale).translate([540, cy]).center([-3.6, 40.1]); const path = d3.geoPath(p, ctx); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); path(F.ESP); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function card(x, y, w, h, col, k, fill = 'rgba(255,255,255,0.05)') { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = fill; rr(x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function header(k1, title, lt, col = GOLD) { panelBox(265, 180, eo(lt / 0.2), col); label(80, 312, k1, { size: 38, color: col, align: 'left', ls: 4 }); label(80, 388, title, { size: title.length > 24 ? 68 : 76, color: '#fff', align: 'left' }); }
// cabeza de toro de frente, unidades de 100
function bull(x, y, s, a = 1, rot = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100); ctx.lineJoin = 'round';
  const sh = (f, st, lw, p) => { ctx.beginPath(); p(); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); if (st) { ctx.strokeStyle = st; ctx.lineWidth = lw; ctx.stroke(); } };
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 25;
  for (const m of [-1, 1]) { ctx.save(); ctx.scale(m, 1);
    sh('#EFE3C2', '#8a7440', 1.2, () => { ctx.moveTo(18, -30); ctx.bezierCurveTo(44, -36, 60, -44, 62, -76); ctx.bezierCurveTo(76, -48, 62, -18, 20, -14); });
    sh('#1a1614', 'rgba(255,255,255,0.55)', 1.2, () => { ctx.moveTo(24, -14); ctx.bezierCurveTo(40, -20, 56, -14, 62, -2); ctx.bezierCurveTo(48, 6, 34, 4, 25, -2); }); ctx.restore(); }
  sh('#211c19', 'rgba(255,255,255,0.75)', 1.6, () => { ctx.moveTo(-26, -30); ctx.quadraticCurveTo(0, -42, 26, -30); ctx.bezierCurveTo(34, -8, 25, 12, 21, 30); ctx.bezierCurveTo(22, 50, 14, 56, 0, 56); ctx.bezierCurveTo(-14, 56, -22, 50, -21, 30); ctx.bezierCurveTo(-25, 12, -34, -8, -26, -30); });
  ctx.shadowBlur = 0;
  sh('#3a312c', null, 0, () => { ctx.moveTo(-19, 32); ctx.quadraticCurveTo(0, 22, 19, 32); ctx.bezierCurveTo(19, 48, 12, 53, 0, 53); ctx.bezierCurveTo(-12, 53, -19, 48, -19, 32); });
  for (const m of [-1, 1]) { ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.ellipse(m * 9, 39, 3.6, 2.6, m * 0.5, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.ellipse(m * 17, -4, 4, 2.7, m * 0.35, 0, 7); ctx.fill(); ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.arc(m * 17, -4, 1.7, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#3a312c'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(i * 7, -31 + Math.abs(i) * 1.5, 6, 8, i * 0.25, 0, 7); ctx.fill(); }
  ctx.restore();
}
function ban(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = lerp(1.6, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2) * 0.92; ctx.strokeStyle = '#D8412F'; ctx.lineWidth = r * 0.13; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); const d = r * 0.707; ctx.beginPath(); ctx.moveTo(-d, -d); ctx.lineTo(d, d); ctx.stroke(); ctx.restore(); }
// marcador fijo: quién habla
const sideCol = p => p === 'A' ? TEAL : GOLD;
function speakers(t) {
  const cur = TL.find(s => t >= s.t0 - 0.05 && t < s.t1 + 0.05);
  const chip = (x, p, a, b) => { const on = cur && cur.sp === p, c = sideCol(p); ctx.save(); ctx.globalAlpha = on ? 1 : 0.65; ctx.fillStyle = on ? (p === 'A' ? 'rgba(95,214,195,0.2)' : 'rgba(212,175,55,0.2)') : 'rgba(10,10,10,0.8)'; rr(x, 118, 485, 118, 59); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = on ? 6 : 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(x + 62, 177, 48, 0, 7); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill(); ctx.clip(); (p === 'A' ? woman : person)(x + 62, 187, 84, c); ctx.restore();
    txt(x + 128, 158, a, 40, c, on ? 1 : 0.65, 'left'); txt(x + 128, 202, b, 32, '#fff', on ? 1 : 0.65, 'left');
    ctx.fillStyle = c; for (let i = 0; i < 5; i++) { const h = on ? 14 + 40 * Math.abs(Math.sin(t * (9 + i * 1.7) + i * 1.3)) : 8; ctx.fillRect(x + 392 + i * 13, 177 - h / 2, 7, h); } ctx.restore(); };
  chip(40, 'E', 'ÉL', 'PROHIBIRLOS'); chip(555, 'A', 'ELLA', 'NO PROHIBIRLOS');
}
function bar(y, ts, t, name, v, c, h = 130, max = 100) { const k = kk(t, ts); if (k <= 0) return; const g = eio((t - ts) / 0.7); label(70, y, name, { size: 50, color: '#fff', align: 'left', a: k }); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(70, y + 42, 940, h); ctx.fillStyle = c; ctx.fillRect(70, y + 42, 940 * v / max * g, h); return g; }

const S = {};
S.hook = (t, lt) => {
  bigBg(t); const tp = W_(0, 'prohibiera'), tt = W_(0, 'toros'), tS = W_(1, 'sí'), tN = W_(2, 'no'), t1 = TL[1].t0 - 0.1, z = eio((t - t1) / 0.4);
  spain(960, 3300 * (1 + 0.02 * Math.min(t, 3)), lerp(1, 0.25, z)); const sq = Math.exp(-t * 4) * 0.12 * Math.sin(t * 24);
  bull(540, lerp(985, 840, z), lerp(560, 400, z) * (1 + Math.exp(-t * 6) * 0.25), 1, sq + 0.02 * Math.sin(t * 2)); ban(540, lerp(965, 830, z), lerp(385, 265, z), clamp((t - tt + 0.15) / 0.3));
  panelBox(265, 250, 1); label(540, 342, '¿Y SI ESPAÑA PROHIBIERA', { size: 82, color: '#fff' }); label(540, 448, 'LOS TOROS?', { size: 112, color: GOLD });
  const side = (x, ts, a, b, c) => { const k = kk(t, ts); if (k <= 0) return; card(x, 1130, 470, 230, c, k, 'rgba(8,8,8,0.9)'); label(x + 235, 1205, a, { size: 110, color: c, a: k }); label(x + 235, 1310, b, { size: 44, color: '#fff', a: k }); };
  side(55, tS, 'SÍ', 'PROHIBIRLOS', GOLD); side(555, tN, 'NO', 'PROHIBIRLOS', TEAL);
};
S.enc = (t, lt) => {
  bigBg(t); const t7 = W_(3, '78%'), tP = W_(4, 'prohibirlos'), tQ = W_(4, 'protección'), t4 = W_(4, '48%'); const b = t > TL[4].t0; header('LA ENCUESTA', '¿QUÉ PIENSA ESPAÑA?', lt, b ? TEAL : GOLD);
  const g = bar(540, t7, t, 'NO SE CONSIDERA TAURINO', 78, GOLD); if (g) txt(95, 652, Math.round(78 * g) + '%', 112, '#0a0a0a', 1, 'left');
  const k = kk(t, tP); if (k > 0) { label(540, 855, 'NO SER TAURINO', { size: 74, color: '#fff', a: k }); label(540, 945, '≠ QUERER PROHIBIRLOS', { size: 74, color: TEAL, a: k }); }
  const g2 = bar(1085, tQ, t, 'QUITARLES LA PROTECCIÓN CULTURAL', 48, TEAL); if (g2 && t > t4 - 0.15) txt(95, 1197, Math.round(48 * eio((t - t4 + 0.15) / 0.4)) + '%', 112, '#0a0a0a', 1, 'left');
  src('Sigma Dos para El Mundo, abril de 2025', 1385);
};
S.arg = (t, lt) => {
  bigBg(t); const a = t > TL[6].t0 - 0.1; header('EL DEBATE', '¿SUFRIMIENTO O CULTURA?', lt, a ? TEAL : GOLD);
  bull(540, 715, 290, 1, 0.03 * Math.sin(t * 2));
  const col = (x, c, ts, title, items, act) => { const k = kk(t, ts) * (act ? 1 : 0.5); if (k <= 0) return; card(x, 900, 465, 440, c, k); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = c; rr(x, 900, 465, 110, 18); ctx.fill(); ctx.restore(); txt(x + 232, 958, title, 64, '#0a0a0a', k); items.forEach(([ti, s], i) => label(x + 232, 1095 + i * 130, s, { size: 70, color: '#fff', a: kk(t, ti) * (act ? 1 : 0.5) })); };
  col(60, GOLD, TL[5].t0, 'EL ANIMAL', [[W_(5, 'sufre'), 'SUFRE'], [W_(5, 'muere'), 'MUERE']], !a); col(555, TEAL, TL[6].t0, 'LA TRADICIÓN', [[W_(6, 'tradición'), 'DE SIGLOS'], [W_(6, 'ley'), 'LEY 18/2013']], a);
};
S.pub = (t, lt) => {
  bigBg(t); const t8 = W_(7, '8%'), t21 = W_(8, '21.000'), t3 = W_(8, '3%'), tP = W_(9, 'populares'); const b = t > TL[8].t0 && t < TL[9].t0; header('EL PÚBLICO', '¿A CUÁNTOS LES INTERESA?', lt, b ? TEAL : GOLD);
  const k = kk(t, t8); if (k > 0) { label(250, 610, '8%', { size: 190, color: GOLD, a: k }); label(250, 735, 'FUE EN UN AÑO', { size: 46, color: '#fff', a: k }); for (let i = 0; i < 25; i++) { ctx.save(); ctx.globalAlpha = k; person(530 + (i % 5) * 110, 530 + Math.floor(i / 5) * 62, 56, i < 2 ? GOLD : 'rgba(255,255,255,0.22)'); ctx.restore(); } }
  const k2 = kk(t, W_(8, 'festejos')); if (k2 > 0) { panelBox(845, 250, k2, TEAL); label(80, 905, 'FESTEJOS EN 2025', { size: 48, color: '#fff', align: 'left', a: k2 }); if (t > t21 - 0.1) label(80, 1010, (Math.round(21569 * eio((t - t21 + 0.1) / 0.6))).toString().replace(/(\d)(\d{3})$/, '$1.$2'), { size: 150, color: TEAL, align: 'left' }); const k3 = kk(t, t3); if (k3 > 0) stamp(830, 1000, '+3%', k3, '#1E7F71', -0.06, 110); }
  const k4 = kk(t, tP); if (k4 > 0) { ctx.save(); ctx.globalAlpha = k4; const w = 940 / 15; ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(70, 1215, w * 14 - 6, 90); ctx.fillStyle = GOLD; ctx.fillRect(70 + w * 14, 1215, w, 90); ctx.restore(); label(70, 1170, '14 POPULARES POR CADA FESTEJO CON LIDIA', { size: 46, color: '#fff', align: 'left', a: k4 }); }
  src('Ministerio de Cultura 2024-25 y ANOET (empresarios taurinos)', 1355); src('El 8% incluye corridas y otros festejos', 1390);
};
S.din = (t, lt) => {
  bigBg(t); const t5 = W_(10, '54.000'), tP = W_(11, 'público'), tM = W_(11, 'Madrid'), t7 = W_(11, '7,5'), t2 = W_(11, '2027'); const b = t < TL[11].t0; header('EL DINERO', '¿QUIÉN VIVE DE ESTO?', lt, b ? TEAL : GOLD);
  const k0 = kk(t, W_(10, 'vive')); card(60, 490, 960, 400, TEAL, k0); if (k0 > 0) { for (let i = 0; i < 9; i++) { ctx.save(); ctx.globalAlpha = kk(t, W_(10, 'vive') + i * 0.07); (i % 3 === 1 ? woman : person)(140 + i * 100, 565, 80, i % 2 ? TEAL : 'rgba(255,255,255,0.7)'); ctx.restore(); } if (t > t5 - 0.1) label(540, 720, Math.round(54 * eio((t - t5 + 0.1) / 0.5)) + '.000 EMPLEOS', { size: 128, color: TEAL }); label(540, 835, 'SEGÚN EL PROPIO SECTOR (2018)', { size: 42, color: '#fff', a: kk(t, t5) }); }
  const k = kk(t, tP); card(60, 930, 960, 400, GOLD, k); if (k > 0) { label(540, 995, 'DINERO PÚBLICO', { size: 60, color: '#fff', a: k }); label(540, 1070, 'COMUNIDAD DE MADRID', { size: 46, color: GOLD, a: kk(t, tM) }); if (t > t7 - 0.1) label(540, 1180, 'MÁS DE 7,5 M€', { size: 126, color: GOLD, a: kk(t, t7) }); label(540, 1285, 'PREVISTOS PARA 2027', { size: 42, color: '#fff', a: kk(t, t2) }); }
  src('ANOET, 2018 · elDiario.es, presupuestos de Madrid para 2027', 1385);
};
S.raza = (t, lt) => {
  bigBg(t); const tD = W_(12, 'desaparecer'), tH = W_(13, 'dehesas'); const b = t > TL[13].t0 - 0.05; header('EL TORO BRAVO', '¿QUÉ PASARÍA CON LA RAZA?', lt, b ? GOLD : TEAL);
  const f = clamp((t - tD) / 0.8), back = eio((t - tH + 0.2) / 0.5); if (back > 0) { ctx.save(); ctx.globalAlpha = back; ctx.fillStyle = '#4c5726'; ctx.beginPath(); ctx.ellipse(540, 1090, 520, 110, 0, 0, 7); ctx.fill(); for (const [x, y, s] of [[170, 960, 1], [900, 940, 1.15], [330, 900, .7], [740, 890, .7]]) { ctx.fillStyle = '#5b4326'; ctx.fillRect(x - 10 * s, y, 20 * s, 110 * s); ctx.fillStyle = '#7C8C3F'; ctx.beginPath(); ctx.ellipse(x, y - 15 * s, 105 * s, 62 * s, 0, 0, 7); ctx.fill(); } ctx.restore(); }
  bull(540, 830, 500, Math.max(lerp(1, 0.18, f), back), 0.02 * Math.sin(t * 2));
  if (!b || back < .2) { if (t > tD - 0.1) stamp(540, 1220, '¿DESAPARECERÍA?', kk(t, tD) * (1 - back), RED2, -0.04, 120); } else stamp(540, 1220, '¿EN LAS DEHESAS?', kk(t, tH), '#5d6b2c', 0.03, 120);
  src('Los expertos no se ponen de acuerdo · Maldita Ciencia, 2022', 1385);
};
S.col = (t, lt) => {
  bigBg(t); header('LA LEY YA ESTÁ APROBADA EN...', 'COLOMBIA', lt); const t2 = W_(14, '2027'), tn = W_(14, 'ni');
  flag('co', 290, 510, 500, eo(lt / 0.4)); label(540, 995, 'JULIO DE 2027', { size: 140, color: GOLD, a: kk(t, t2) }); if (t > tn - 0.1) stamp(540, 1210, 'NI UNA CORRIDA', kk(t, tn), RED2, -0.04, 130);
  src('Ley 2385 de 2024, avalada por la Corte Constitucional', 1385);
};
S.cat = (t, lt) => {
  bigBg(t); header('AQUÍ NO ES TAN FÁCIL', 'EL CASO DE CATALUÑA', lt, TEAL); const tC = W_(15, 'Cataluña'), t1 = W_(15, '2010'), tK = W_(15, 'Constitucional'), tA = W_(15, 'anuló');
  flag('es-ct', 340, 500, 400, kk(t, tC)); const c = (x, ts, a, b, col) => { const k = kk(t, ts); card(x, 860, 465, 220, col, k); label(x + 232, 935, a, { size: 100, color: col, a: k }); label(x + 232, 1030, b, { size: 46, color: '#fff', a: k }); };
  c(60, t1, '2010', 'LOS PROHÍBE', GOLD); c(555, tK, '2016', 'EL CONSTITUCIONAL', TEAL); if (t > tA - 0.1) stamp(540, 1215, 'PROHIBICIÓN ANULADA', kk(t, tA), RED2, -0.03, 96);
  src('Sentencia 177/2016 del Tribunal Constitucional', 1385);
};
S.cong = (t, lt) => {
  bigBg(t); const tE = W_(17, 'Estado'), tn = W_(17, 'ni'), tC = W_(17, 'Congreso'); const b = t > TL[17].t0 - 0.05; header('ENTONCES...', '¿QUIÉN PODRÍA PROHIBIRLOS?', lt, b ? TEAL : GOLD);
  if (!b) { label(540, 880, '¿?', { size: 420, color: GOLD, a: eo(lt / 0.3) }); return; }
  label(540, 575, 'EL ESTADO', { size: 150, color: TEAL, a: kk(t, tE) });
  const k = kk(t, tC); if (k > 0) { panelBox(690, 640, k, TEAL); label(540, 745, '¿DEBATIR QUITAR LA PROTECCIÓN?', { size: 64, color: '#fff', a: k }); [['A FAVOR', 57, GOLD], ['ABSTENCIÓN', 118, 'rgba(255,255,255,0.55)'], ['EN CONTRA', 169, REDT]].forEach(([n, v, c], i) => { const ts = tC + 0.25 + i * 0.35, q = kk(t, ts), y = 850 + i * 155; if (q <= 0) return; const g = eio((t - ts) / 0.6); label(80, y, n, { size: 42, color: '#fff', align: 'left', a: q }); ctx.fillStyle = c; ctx.fillRect(80, y + 32, 700 * v / 169 * g, 76); label(800 - 700 * (1 - v / 169), y + 72, String(Math.round(v * g)), { size: 84, color: c, align: 'left', a: q }); }); }
  src('Congreso, 7 de octubre de 2025. No votaba prohibir los toros', 1385);
};
S.pt = (t, lt) => {
  bigBg(t); header('¿UN PUNTO MEDIO?', 'EL MODELO DE PORTUGAL', lt); const tP = W_(18, 'Portugal'), tn = W_(18, 'nunca'), tm = W_(18, 'mata');
  flag('pt', 90, 520, 400, kk(t, tP)); bull(770, 700, 330, kk(t, W_(18, 'toros')), 0.03 * Math.sin(t * 2));
  label(540, 985, 'HAY TOROS', { size: 120, color: '#fff', a: kk(t, W_(18, 'toros')) }); if (t > tn - 0.1) stamp(540, 1185, 'SIN MUERTE EN LA PLAZA', kk(t, tm), '#1E7F71', -0.03, 88);
  src('Con excepciones, como Barrancos y Monsaraz · Diário de Notícias', 1385);
};
S.vote = (t, lt) => {
  bigBg(t); spain(900, 3300, 0.22); panelBox(265, 210, 1); label(540, 340, '¿TÚ QUÉ VOTARÍAS?', { size: 100, color: '#fff' }); label(540, 430, 'TE LEEMOS EN COMENTARIOS', { size: 44, color: GOLD, ls: 3 });
  const btn = (y, ts, s, col, fg) => { const k = eo((t - ts + 0.15) / 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(540, y); const z = lerp(0.7, 1, k) * (1 + 0.02 * Math.sin(t * 6 + y)); ctx.scale(z, z); ctx.fillStyle = col; rr(-440, -88, 880, 176, 88); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); txt(0, 4, s, 80, fg, k); ctx.restore(); };
  btn(640, W_(20, 'prohibirlos'), 'PROHIBIRLOS', GOLD, '#0a0a0a'); btn(860, W_(21, 'Dejarlos'), 'DEJARLOS COMO ESTÁN', TEAL, '#0a0a0a'); btn(1080, W_(22, 'O'), 'TOROS SIN MUERTE', '#F2F2F2', '#0a0a0a');
  const lk = eo((t - LOGO) / 0.3); if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1300); ctx.restore(); }
};
window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = order[0]; for (const k of order) if (t >= SC[k].start) key = k;
  S[key](t, t - SC[key].start); speakers(t);
  if (t < LOGO) subtitles(t);
  finish(t); return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
