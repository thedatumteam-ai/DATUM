// ---------- Vídeo 11 · ¿Y si volviera la mili a España? ----------
const FL = {};
window.READY = Promise.all(['es', 'fr', 'de', 'dk', 'hr'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#B03A2E', REDT = '#ff8a7a', OLIVE = '#7C8C3F', OLIVET = '#C3D67A';
const WT = TL.map(s => s.d.split(/\s+/).map((w, i) => ({ w: w.replace(/^\*/, ''), t: s.w[i] })));
const W_ = (i, p) => { const o = WT[i].find(o => o.w.startsWith(p)); if (!o) throw new Error('palabra ' + i + ' ' + p); return o.t; };
const MILI = new Set(['AUT', 'CYP', 'HRV', 'DNK', 'EST', 'FIN', 'GRC', 'LVA', 'LTU', 'SWE']);

function panelBox(y, h, a = 1, col = GOLD) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgba(8,8,8,0.88)'; ctx.fillRect(40, y, 1000, h); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(40, y, 1000, h); ctx.fillStyle = col; ctx.fillRect(40, y, 8, h); ctx.restore(); }
function src(txt, y) { label(1030, y, txt, { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.65)', align: 'right' }); }
function flag(code, x, y, w, k = 1) { const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75; ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.3, 1, eo(k)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function cross(x, y, s, col, lw, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore(); }
function bigBg(t) { ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); }
function stamp(x, y, txt, k, col, rot = -0.06, size = 90) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.7, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2); ctx.font = `700 ${size}px Osw`; const w = ctx.measureText(txt).width + 60, h = size * 1.45; ctx.fillStyle = col; rr(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, size * 0.04); ctx.restore(); }
function header(k1, title, lt, col = GOLD) { panelBox(240, 200, eo(lt / 0.2), col); label(80, 295, k1, { size: 40, color: col, align: 'left', ls: 4 }); label(80, 375, title, { size: 80, color: '#fff', align: 'left' }); }
function person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -24, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-36, 44); ctx.quadraticCurveTo(-36, 4, 0, 4); ctx.quadraticCurveTo(36, 4, 36, 44); ctx.closePath(); ctx.fill(); ctx.restore(); }
function euMap(cam, style) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y]).center(cam.c), path = d3.geoPath(p, ctx);
  ctx.save(); ctx.lineJoin = 'round'; for (const f of FEATS) { if (!visible(p, f)) continue; const st = style(f.properties.a3) || {}; ctx.beginPath(); path(f); ctx.fillStyle = '#1A1A1A'; ctx.fill(); if (st.fill) { ctx.fillStyle = st.fill; ctx.fill(); } ctx.strokeStyle = st.stroke || 'rgba(255,255,255,0.28)'; ctx.lineWidth = st.lw || 1.2; ctx.stroke(); } ctx.restore();
  return p;
}
function txt(x, y, s, size, col, a = 1, align = 'center') { ctx.save(); ctx.globalAlpha = clamp(a); ctx.font = `700 ${size}px Osw`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }


function helmet(x, y, s, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100);
  ctx.strokeStyle = '#2b3115'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-40, 14); ctx.quadraticCurveTo(-30, 52, 0, 56); ctx.quadraticCurveTo(30, 52, 40, 14); ctx.stroke();
  const dome = () => { ctx.beginPath(); ctx.moveTo(-56, 20); ctx.quadraticCurveTo(-54, -14, -46, -24); ctx.quadraticCurveTo(-30, -50, 0, -50); ctx.quadraticCurveTo(30, -50, 46, -24); ctx.quadraticCurveTo(54, -14, 56, 20); ctx.quadraticCurveTo(0, 2, -56, 20); ctx.closePath(); };
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 25; dome(); ctx.fillStyle = OLIVE; ctx.fill(); ctx.shadowBlur = 0;
  ctx.save(); dome(); ctx.clip(); ctx.fillStyle = '#4c5726'; for (const [a, b, r1, r2, k] of [[-28, -22, 17, 10, .4], [12, -34, 20, 9, -.3], [34, -6, 14, 9, .5], [-8, -4, 15, 7, .1], [-46, 4, 10, 6, 0]]) { ctx.beginPath(); ctx.ellipse(a, b, r1, r2, k, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.beginPath(); ctx.ellipse(-16, -40, 24, 8, -.3, 0, 7); ctx.fill(); ctx.restore();
  dome(); ctx.strokeStyle = '#e9f0c4'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function woman(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-25, 2); ctx.quadraticCurveTo(-32, -50, 0, -50); ctx.quadraticCurveTo(32, -50, 25, 2); ctx.closePath(); ctx.globalAlpha *= .6; ctx.fill(); ctx.globalAlpha /= .6; ctx.restore(); person(x, y, s, col); }
function spain(cy, scale, a = 1, col = 'rgb(200,155,35)') { const p = d3.geoMercator().scale(scale).translate([540, cy]).center([-3.6, 40.1]); const path = d3.geoPath(p, ctx); ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); path(F.ESP); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function titulo() { panelBox(240, 270, 1); label(540, 320, '¿Y SI VOLVIERA LA MILI', { size: 88, color: '#fff' }); label(540, 435, 'OBLIGATORIA?', { size: 112, color: GOLD }); }
function card(x, y, w, h, col, k, fill = 'rgba(255,255,255,0.05)') { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = fill; rr(x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
const kk = (t, ts, d = 0.3) => eo((t - ts + 0.1) / d);

const S = {};
S.hook = (t, lt) => {
  bigBg(t); const t1 = TL[1].t0 - 0.1, tm = W_(0, 'mili'), tF = W_(1, 'franceses'), tD = W_(1, 'alemanes'), tE = W_(1, 'España'), t42 = W_(1, '42%'), t53 = W_(1, '53%');
  const out = eio((t - t1) / 0.4);
  if (out < 1) { spain(960, 3300 * (1 + 0.02 * Math.min(t, 3)), 1 - out); const f = clamp((t - tm + 0.25) / 0.45), b = f < 1 ? f * f : 1; const sq = t > tm + 0.2 ? Math.exp(-(t - tm - 0.2) * 7) * Math.sin((t - tm) * 28) * 0.05 : 0; helmet(540, lerp(640, 930, b), 480, sq + 0.03 * Math.sin(t * 2), Math.min(1 - out, 0.25 + f * 2 + (t < tm ? 0.75 : 0))); }
  titulo();
  if (t > t1) {
    const row = (y, c, ts, name, yes, no, tn) => { const k = kk(t, ts); if (k <= 0) return; flag(c, 60, y + 8, 150, k); label(240, y + 22, name, { size: 42, color: '#fff', align: 'left', a: k });
      const g = eio((t - ts) / 0.7), w1 = 760 * yes / 100 * g; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(240, y + 52, 760, 72); ctx.fillStyle = GOLD; ctx.fillRect(240, y + 52, w1, 72); txt(258, y + 90, Math.round(yes * g) + '% A FAVOR', 46, '#0a0a0a', k, 'left');
      const g2 = eio((t - tn) / 0.6); if (g2 > 0) { const w2 = 760 * no / 100 * g2; ctx.fillStyle = RED2; ctx.fillRect(1000 - w2, y + 52, w2, 72); if (w2 > 170) txt(984, y + 90, no + '%', 46, '#fff', g2, 'right'); } };
    row(580, 'fr', tF, 'FRANCIA', 68, 24, tF + 0.4); row(790, 'de', tD, 'ALEMANIA', 58, 34, tD + 0.4);
    const k = kk(t, tE); if (k > 0) { panelBox(1000, 290, k); flag('es', 75, 1020, 150, k); label(255, 1075, 'ESPAÑA', { size: 72, color: '#fff', align: 'left', a: k }); const g = eio((t - t42) / 0.6), g2 = eio((t - t53) / 0.6); const X = 75, L = 930;
      if (g > 0) { ctx.fillStyle = GOLD; ctx.fillRect(X, 1155, L * 0.42 * g, 105); if (g > .6) txt(X + 20, 1210, '42% SÍ', 74, '#0a0a0a', 1, 'left'); } if (g2 > 0) { ctx.fillStyle = RED2; ctx.fillRect(X + L - L * 0.53 * g2, 1155, L * 0.53 * g2, 105); if (g2 > .6) txt(X + L - 20, 1210, '53% NO', 74, '#fff', 1, 'right'); } }
    src('YouGov, marzo de 2025. El resto no sabe o no contesta', 1335);
  }
};

S.susp = (t, lt) => {
  bigBg(t); header('OJO', 'NO ESTÁ ELIMINADA', lt, REDT); const tE = W_(2, 'eliminada'), tS = W_(2, 'suspendida'), t25 = W_(2, '25');
  helmet(540, 690, 330, 0.03 * Math.sin(t * 2));
  if (t < tS - 0.1) { if (t > tE - 0.1) { label(540, 1000, 'ELIMINADA', { size: 150, color: 'rgba(255,255,255,0.75)', a: kk(t, tE) }); ctx.fillStyle = REDT; ctx.fillRect(250, 992, 580 * eio((t - tE - 0.15) / 0.3), 16); } }
  else stamp(540, 1000, 'SUSPENDIDA', kk(t, tS), RED2, -0.05, 150);
  const g = eio((t - t25 + 0.3) / 0.7); if (t > t25 - 0.4) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(140, 1262, 800, 10); ctx.fillStyle = GOLD; ctx.fillRect(140, 1262, 800 * g, 10); glowDot(140, 1267, 12, GOLD_RGB); glowDot(140 + 800 * g, 1267, 12, GOLD_RGB); label(140, 1325, '2001', { size: 56, color: '#fff' }); label(940, 1325, '2026', { size: 56, color: '#fff', a: g }); label(540, 1205, Math.round(25 * g) + ' AÑOS', { size: 90, color: GOLD, a: g }); }
  src('Real Decreto 247/2001, de 9 de marzo', 1395);
};

S.quien = (t, lt) => {
  bigBg(t); const b = t > TL[4].t0 - 0.1; header(b ? 'SI VOLVIERA HOY' : 'ANTES', '¿A QUIÉN LE TOCARÍA?', b ? 1 : lt);
  const tH = W_(3, 'hombres'), tN = W_(3, 'nueve'), tM = W_(4, 'mujeres'), tD = W_(4, 'Dinamarca'), tS = W_(4, 'sorteo');
  const kh = kk(t, tH); card(60, 490, 460, 500, GOLD, kh); if (kh > 0) { ctx.save(); ctx.globalAlpha = kh; person(290, 760, 270, GOLD); helmet(290, 672, 170); ctx.restore(); label(290, 935, 'HOMBRES', { size: 70, color: '#fff', a: kh }); }
  card(560, 490, 460, 500, b ? OLIVET : 'rgba(255,255,255,0.25)', kh); if (kh > 0) { const on = eio((t - tM + 0.1) / 0.3); ctx.save(); ctx.globalAlpha = kh * lerp(0.22, 1, on); woman(790, 760, 270, on > 0.5 ? OLIVET : '#888'); ctx.restore(); label(790, 935, 'MUJERES', { size: 70, color: '#fff', a: kh * lerp(0.35, 1, on) }); if (on > 0) label(960, 560, '?', { size: 130, color: GOLD, a: on }); else if (kh > .9) cross(790, 720, 95, REDT, 16, (t - tH - 0.2) / 0.4); }
  if (!b) { const k = kk(t, tN); if (k > 0) { label(540, 1130, '9 MESES', { size: 190, color: GOLD, a: k }); src('Ley Orgánica 13/1991', 1290); } }
  else { const k = kk(t, tD); if (k > 0) { panelBox(1040, 290, k, OLIVET); flag('dk', 80, 1075, 240, k); label(360, 1100, 'DINAMARCA', { size: 76, color: '#fff', align: 'left', a: k }); label(360, 1185, 'HOMBRES Y MUJERES', { size: 50, color: OLIVET, align: 'left', a: k }); label(360, 1262, 'EN EL SORTEO · 11 MESES', { size: 50, color: GOLD, align: 'left', a: kk(t, tS) }); src('Solo se sortea si faltan voluntarios', 1372); } }
};

S.ley = (t, lt) => {
  bigBg(t); header('LO QUE POCA GENTE SABE', 'LA LEY YA LO PREVÉ', lt);
  const tG = W_(6, 'Gobierno'), tC = W_(6, 'Congreso'), tR = W_(6, 'reservistas'), t19 = W_(6, '19'), t25 = W_(6, '25'), tO = W_(7, 'objetor');
  if (t < tG - 0.1) { const s = 1 + 0.03 * Math.sin(t * 5); ctx.save(); ctx.translate(540, 900); ctx.scale(s, s); label(0, 0, '¿?', { size: 420, color: GOLD, a: eo(lt / 0.4) }); ctx.restore(); return; }
  const box = (x, ts, n, a, c) => { const k = kk(t, ts); card(x, 490, 460, 190, c, k); label(x + 230, 545, n, { size: 40, color: c, a: k }); label(x + 230, 620, a, { size: 72, color: '#fff', a: k }); };
  box(60, tG, 'LO PIDE EL', 'GOBIERNO', GOLD); box(560, tC, 'LO AUTORIZA EL', 'CONGRESO', GOLD);
  const ka = kk(t, tC - 0.2); if (ka > 0) label(540, 585, '→', { size: 60, color: GOLD, a: ka, font: 'Inter', w: 800 });
  const k = kk(t, tR); if (k > 0) { panelBox(730, 440, k, REDT); label(540, 795, 'RESERVISTAS OBLIGATORIOS', { size: 74, color: REDT, a: k }); for (let i = 0; i < 7; i++) { const ki = kk(t, tR + i * 0.09); if (ki <= 0) continue; const x = 150 + i * 130; ctx.save(); ctx.globalAlpha = ki; person(x, 925, 85, 'rgba(255,255,255,0.35)'); helmet(x, 897, 55); ctx.restore(); } }
  if (t > t19 - 0.1) { label(300, 1080, '19', { size: 170, color: '#fff', a: kk(t, t19) }); label(420, 1090, 'A', { size: 70, color: GOLD, a: kk(t, t25) }); label(540, 1080, '25', { size: 170, color: '#fff', a: kk(t, t25) }); label(765, 1090, 'AÑOS', { size: 110, color: GOLD, a: kk(t, t25) }); }
  const ko = kk(t, tO); if (ko > 0) { card(60, 1200, 960, 130, OLIVET, ko, 'rgba(124,140,63,0.25)'); label(540, 1266, '✓ PUEDES SER OBJETOR DE CONCIENCIA', { size: 58, color: OLIVET, a: ko }); }
  src('Ley 39/2007 de la carrera militar · Solo en situaciones de crisis', 1390);
};

S.eu = (t, lt) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); const t10 = W_(8, '10'), tC = W_(9, 'Croacia'), tM = W_(9, 'dos'), tE = W_(9, '1.100'), z = eio((t - tC + 0.3) / 1.0);
  const ord = ['FIN', 'SWE', 'EST', 'LVA', 'LTU', 'DNK', 'AUT', 'HRV', 'GRC', 'CYP'];
  euMap({ c: [lerp(14, 16.4, z), lerp(53.5, 43.6, z)], s: lerp(880, 3300, z), y: 1000 }, a => { if (a === 'ESP') return { fill: 'rgba(255,255,255,0.28)', stroke: '#fff', lw: 2 }; if (MILI.has(a)) { const k = clamp((t - t10 + 0.1 - ord.indexOf(a) * 0.08) / 0.3); return { fill: `rgba(${a === 'HRV' && z > 0 ? '176,58,46' : '124,140,63'},${0.95 * k * (a === 'HRV' ? 1 : lerp(1, 0.45, z))})`, stroke: k > 0.5 ? '#e9f0c4' : 'rgba(255,255,255,0.28)', lw: 1.8 }; } });
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  header('EN EUROPA', z > 0.5 ? 'CROACIA LA RECUPERA' : 'YA ESTÁ PASANDO', lt, OLIVET);
  if (z < 0.5 && t > t10 - 0.1) { const k = kk(t, t10) * (1 - 2 * z); panelBox(465, 150, k, OLIVET); label(80, 543, Math.round(10 * eio((t - t10) / 0.7)) + ' DE 27', { size: 100, color: OLIVET, align: 'left', a: k }); label(460, 522, 'PAÍSES DE LA UE CON', { size: 42, color: '#fff', align: 'left', a: k }); label(460, 574, 'SERVICIO OBLIGATORIO', { size: 42, color: OLIVET, align: 'left', a: k }); }
  if (z > 0.4) { flag('hr', 440, 480, 200, (z - 0.4) / 0.4); const c = (x, ts, a, b) => { const k = kk(t, ts); card(x, 1130, 460, 215, GOLD, k, 'rgba(8,8,8,0.9)'); label(x + 230, 1210, a, { size: 104, color: GOLD, a: k }); label(x + 230, 1300, b, { size: 46, color: '#fff', a: k }); }; c(60, tM, '2 MESES', 'SOLO HOMBRES'); c(560, tE, '1.100 €', 'AL MES'); }
  src(z > 0.5 ? 'Agencia EFE, marzo de 2026. Las mujeres pueden ir voluntarias' : 'European Newsroom y prensa, 2026', 1392);
};

S.din = (t, lt) => {
  bigBg(t); header('LA FACTURA', '¿CUÁNTO COSTARÍA?', lt); const tA = W_(10, 'Alemania'), tT = W_(10, 'todos'), t7 = W_(10, '70.000');
  const k = kk(t, tA); if (k > 0) { flag('de', 60, 490, 220, k); label(315, 535, 'EL CÁLCULO DE ALEMANIA', { size: 66, color: '#fff', align: 'left', a: k }); label(315, 612, 'SI LLAMARA A TODOS LOS JÓVENES', { size: 46, color: GOLD, align: 'left', a: kk(t, tT) }); }
  for (let i = 0; i < 40; i++) { const ki = kk(t, tT + (i % 10) * 0.04 + Math.floor(i / 10) * 0.08); if (ki <= 0) continue; ctx.save(); ctx.globalAlpha = ki; person(120 + (i % 10) * 93, 745 + Math.floor(i / 10) * 92, 74, i % 2 ? OLIVET : GOLD); ctx.restore(); }
  const g = eio((t - t7) / 0.8); if (t > t7 - 0.1) { panelBox(1105, 230, kk(t, t7), REDT); label(540, 1190, '−' + Math.round(70 * g) + '.000 M€', { size: 150, color: REDT, a: kk(t, t7) }); label(540, 1295, 'PARA SU ECONOMÍA', { size: 48, color: '#fff', a: kk(t, t7 + 0.2) }); }
  src('Instituto ifo, 2024. Alemania tiene más población que España', 1385);
};

S.args = (t, lt) => {
  bigBg(t); const tN = TL[12].t0 - 0.1, n = t > tN; header('EL DEBATE', '¿POR QUÉ SÍ O NO?', lt);
  const col = (x, c, tc, title, items, act) => { const k = eo((t - tc) / 0.35); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * (act ? 1 : 0.45); card(x, 490, 465, 850, c, k * (act ? 1 : 0.45)); ctx.fillStyle = c; rr(x, 490, 465, 170, 18); ctx.fill(); txt(x + 232, 580, title, 130, c === GOLD ? '#0a0a0a' : '#fff'); ctx.restore();
    items.forEach(([ts, a, b], i) => { const ki = kk(t, ts) * (act ? 1 : 0.45); if (ki <= 0) return; const y = 750 + i * 210; label(x + 232, y, a, { size: 62, color: '#fff', a: ki }); label(x + 232, y + 66, b, { size: 38, color: c === GOLD ? GOLD : REDT, a: ki }); if (i < 2) { ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(x + 60, y + 118, 345, 2); } }); };
  col(60, GOLD, TL[11].t0 - 0.1, 'SÍ', [[W_(11, 'disciplina'), 'DISCIPLINA', 'Y COMPAÑERISMO'], [W_(11, 'igualdad'), 'IGUALDAD', 'TODOS POR IGUAL'], [W_(11, 'preparados'), 'PREPARADOS', 'ANTE UNA CRISIS']], !n);
  col(555, RED2, tN, 'NO', [[W_(12, 'estudios'), 'ESTUDIOS', 'MESES PERDIDOS'], [W_(12, 'sueldo'), 'SUELDO', 'MESES SIN TRABAJAR'], [W_(12, 'profesionales'), 'PROFESIONALES', 'NO RECLUTAS']], true);
};

S.gob = (t, lt) => {
  bigBg(t); header('¿Y EL GOBIERNO?', 'YA HA CONTESTADO', lt); const tR = W_(13, 'rotundamente'), tN = W_(13, 'no');
  helmet(540, 685, 330, 0.03 * Math.sin(t * 2)); const k = kk(t, tR); if (k > 0) { label(540, 985, '«ROTUNDAMENTE', { size: 130, color: '#fff', a: k }); } if (t > tN - 0.1) stamp(540, 1185, 'NO»', kk(t, tN), RED2, -0.05, 170);
  src('Margarita Robles, ministra de Defensa, julio de 2026', 1350);
};

S.vol = (t, lt) => {
  bigBg(t); const tV = W_(14, 'voluntaria'), t57 = W_(14, '57%'), tJ = W_(14, 'jóvenes'), t64 = W_(14, '64%'); header('¿Y SI FUERA...', 'VOLUNTARIA?', lt, OLIVET);
  const bar = (y, ts, a, v, c) => { const k = kk(t, ts); if (k <= 0) return; const g = eio((t - ts) / 0.7); label(70, y, a, { size: 54, color: '#fff', align: 'left', a: k }); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(70, y + 45, 940, 130); ctx.fillStyle = c; ctx.fillRect(70, y + 45, 940 * v / 100 * g, 130); txt(95, y + 113, Math.round(v * g) + '%', 110, '#0a0a0a', k, 'left'); };
  bar(545, tV - 0.2, 'OBLIGATORIA: A FAVOR', 42, GOLD); bar(810, t57, 'VOLUNTARIA: A FAVOR', 57, OLIVET); bar(1075, t64 - 0.3, 'VOLUNTARIA, DE 18 A 29 AÑOS', 64, OLIVET);
  src('YouGov 2025 y GAD3 para TEDAE (patronal de defensa), 2026', 1325); src('Son encuestas distintas: la comparación es orientativa', 1363);
};

S.vote = (t, lt) => {
  bigBg(t); spain(900, 3300, 0.22); panelBox(240, 230, 1); label(540, 320, '¿TÚ QUÉ VOTARÍAS?', { size: 100, color: '#fff' }); label(540, 415, 'TE LEO EN COMENTARIOS', { size: 46, color: GOLD, ls: 3 });
  const btn = (y, ts, s, col, fg) => { const k = eo((t - ts + 0.15) / 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(540, y); const z = lerp(0.7, 1, k) * (1 + 0.02 * Math.sin(t * 6 + y)); ctx.scale(z, z); ctx.fillStyle = col; rr(-400, -88, 800, 176, 88); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); txt(0, 4, s, 98, fg); ctx.restore(); };
  btn(640, W_(15, 'obligatoria'), 'OBLIGATORIA', GOLD, '#0a0a0a'); btn(860, W_(15, 'voluntaria'), 'VOLUNTARIA', OLIVET, '#0a0a0a'); btn(1080, W_(15, 'ninguna'), 'NINGUNA', RED2, '#fff');
  const lk = eo((t - LOGO) / 0.3); if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1330); ctx.restore(); }
};

window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = order[0]; for (const k of order) if (t >= SC[k].start) key = k;
  S[key](t, t - SC[key].start);
  if (t < LOGO) subtitles(t);
  finish(t); return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
