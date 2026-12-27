// ---------- Vídeo 10 · ¿Y si España dejara de tener rey? ----------
const FL = {};
window.READY = Promise.all(['es', 'fr', 'it', 'de', 'se', 'dk', 'no'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#B03A2E', REDT = '#ff8a7a', VIO = '#7B4BB3', VIOT = '#C9A2F2', VIO_RGB = '123,75,179';
const WT = TL.map(s => s.d.split(/\s+/).map((w, i) => ({ w: w.replace(/^\*/, ''), t: s.w[i] })));
const W_ = (i, p) => { const o = WT[i].find(o => o.w.startsWith(p)); if (!o) throw new Error('palabra ' + i + ' ' + p); return o.t; };
const MON = new Set(['ESP', 'SWE', 'DNK', 'NOR', 'NLD', 'BEL', 'LUX', 'GBR']);
const REP = new Set(['AUT', 'BGR', 'HRV', 'CYP', 'CZE', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'MLT', 'POL', 'PRT', 'ROU', 'SVK', 'SVN']);

function panelBox(y, h, a = 1, col = GOLD) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgba(8,8,8,0.88)'; ctx.fillRect(40, y, 1000, h); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(40, y, 1000, h); ctx.fillStyle = col; ctx.fillRect(40, y, 8, h); ctx.restore(); }
function src(txt, y) { label(1030, y, txt, { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.65)', align: 'right' }); }
function flag(code, x, y, w, k = 1) { const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75; ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.3, 1, eo(k)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore(); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function cross(x, y, s, col, lw, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore(); }
function bigBg(t) { ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); }
function stamp(x, y, txt, k, col, rot = -0.06, size = 90) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.7, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2); ctx.font = `700 ${size}px Osw`; const w = ctx.measureText(txt).width + 60, h = size * 1.45; ctx.fillStyle = col; rr(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, size * 0.04); ctx.restore(); }
function header(k1, title, lt, col = GOLD) { panelBox(240, 200, eo(lt / 0.2), col); label(80, 295, k1, { size: 40, color: col, align: 'left', ls: 4 }); label(80, 375, title, { size: 80, color: '#fff', align: 'left' }); }
function crown(x, y, s, col = GOLD, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100); ctx.shadowColor = col; ctx.shadowBlur = 25; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-42, 28); ctx.lineTo(-50, -22); ctx.lineTo(-25, 2); ctx.lineTo(0, -38); ctx.lineTo(25, 2); ctx.lineTo(50, -22); ctx.lineTo(42, 28); ctx.closePath(); ctx.fill(); rr(-42, 33, 84, 11, 3); ctx.fill();
  for (const [a, b] of [[-50, -26], [0, -43], [50, -26]]) { ctx.beginPath(); ctx.arc(a, b, 6.5, 0, 7); ctx.fill(); } ctx.restore();
}
function person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -24, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-36, 44); ctx.quadraticCurveTo(-36, 4, 0, 4); ctx.quadraticCurveTo(36, 4, 36, 44); ctx.closePath(); ctx.fill(); ctx.restore(); }
function ballot(x, y, s, col, drop = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.save(); ctx.beginPath(); ctx.rect(-60, -120, 120, 112); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-20, lerp(-85, -30, drop), 40, 50); ctx.restore(); ctx.fillStyle = col; rr(-48, -8, 96, 60, 5); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-28, -2, 56, 6); ctx.restore(); }

// España real (Natural Earth). split 0..1 pinta la mitad derecha de violeta
function spain(cy, scale, split = 0, gap = 0, a = 1) {
  const p = d3.geoMercator().scale(scale).translate([540, cy]).center([-3.6, 40.1]); const path = d3.geoPath(p, ctx);
  const half = (l, col, dx) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(dx, 0); ctx.beginPath(); if (l) ctx.rect(-400, 0, 940, H); else ctx.rect(540, 0, 940, H); if (split > 0) ctx.clip(); ctx.beginPath(); path(F.ESP); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
  if (split <= 0) { half(true, 'rgb(200,155,35)', 0); return p; }
  half(true, 'rgb(200,155,35)', -gap); half(false, `rgb(${Math.round(lerp(200, 123, split))},${Math.round(lerp(155, 75, split))},${Math.round(lerp(35, 179, split))})`, gap); return p;
}
function euMap(cam, style) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y]).center(cam.c), path = d3.geoPath(p, ctx);
  ctx.save(); ctx.lineJoin = 'round'; for (const f of FEATS) { if (!visible(p, f)) continue; const st = style(f.properties.a3) || {}; ctx.beginPath(); path(f); ctx.fillStyle = '#1A1A1A'; ctx.fill(); if (st.fill) { ctx.fillStyle = st.fill; ctx.fill(); } ctx.strokeStyle = st.stroke || 'rgba(255,255,255,0.28)'; ctx.lineWidth = st.lw || 1.2; ctx.stroke(); } ctx.restore();
  return p;
}
function titulo() { panelBox(240, 270, 1); label(540, 320, '¿Y SI ESPAÑA DEJARA', { size: 92, color: '#fff' }); label(540, 435, 'DE TENER REY?', { size: 108, color: GOLD }); }

const S = {};
S.hook = (t, lt) => {
  bigBg(t);
  const tR = W_(0, 'rey'), t1 = TL[1].t0, tS = W_(1, 'partido'), tM = W_(1, 'monarquía') - 0.9, tP = W_(1, 'república') - 0.9, tE = W_(1, 'Empate');
  const sp = eio((t - tS) / 0.6), z = 1 + 0.02 * Math.min(t, 3);
  spain(980, 3300 * z, sp, 28 * sp);
  // la corona cae al decir «rey»
  const f = clamp((t - tR) / 1.0); crown(540 + 260 * f, 900 + Math.sin(t * 3) * 8 - 260 * Math.sin(Math.PI * Math.min(1, f * 1.1)) + 700 * f * f, 330, '#FFE9A8', f * 2.2, 1 - clamp((f - 0.75) / 0.25));
  titulo();
  if (t > tM) { const k = eo((t - tM) / 0.3); label(300, 920, Math.round(37 * eio((t - tM) / 0.6)) + '%', { size: 190, color: '#fff', a: k }); label(300, 1050, 'MONARQUÍA', { size: 60, color: '#fff', a: k }); }
  if (t > tP) { const k = eo((t - tP) / 0.3); label(780, 920, Math.round(37 * eio((t - tP) / 0.6)) + '%', { size: 190, color: '#fff', a: k }); label(780, 1050, 'REPÚBLICA', { size: 60, color: '#fff', a: k }); }
  stamp(540, 1210, 'EMPATE', (t - tE + 0.1) / 0.3, RED2, -0.05, 110);
  if (t > t1) { src('Encuesta de Ateneo del Dato para elDiario.es, oct. 2026 (±2,6)', 1350); src('Otras encuestas dan ventaja a un lado o al otro', 1388); }
};

// hemiciclo con 350 escaños
const SEATS = (() => { const rows = 9, r0 = 170, dr = 34; const tot = d3.range(rows).reduce((s, i) => s + r0 + i * dr, 0); const o = []; let left = 350; for (let i = 0; i < rows; i++) { const r = r0 + i * dr; const n = i === rows - 1 ? left : Math.round(350 * r / tot); left -= n; for (let j = 0; j < n; j++) { const a = Math.PI * (1 - j / (n - 1)); o.push([a, r]); } } return o.sort((a, b) => b[0] - a[0] || a[1] - b[1]); })();
S.proc = (t, lt) => {
  bigBg(t); header('PASO A PASO', 'NO BASTA CON VOTAR', lt);
  const t3 = W_(3, 'Dos'), tD = W_(4, 'disuelven'), tE = W_(4, 'elecciones'), tO = W_(4, 'otra'), tV = W_(5, 'votarías');
  const again = eio((t - tO) / 0.8), on = t < tD ? 234 * eio((t - t3) / 1.1) : t < tO ? 234 * (1 - eio((t - tD) / 0.6)) : 234 * again;
  SEATS.forEach(([a, r], i) => { ctx.fillStyle = i < on ? GOLD : 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.arc(540 + r * Math.cos(a), 960 - r * Math.sin(a), 10.5, 0, 7); ctx.fill(); });
  if (t > t3) { label(540, 880, '2/3', { size: 130, color: GOLD, a: eo((t - t3) / 0.3) }); label(540, 975, '234 DE 350', { size: 40, color: '#fff', a: eo((t - t3) / 0.3) }); label(540, 1025, 'EN EL CONGRESO · Y 2/3 DEL SENADO', { size: 38, color: 'rgba(255,255,255,0.85)', a: eo((t - t3) / 0.3) }); }
  const st = [[t3, '2/3', 'A FAVOR'], [tD, 'ELECCIONES', 'CORTES DISUELTAS'], [tO, '2/3', 'OTRA VEZ'], [tV, 'VOTAS TÚ', 'REFERÉNDUM']];
  st.forEach(([ts, a, b], i) => { const x = 50 + i * 250, k = eo((t - ts + 0.1) / 0.3), act = t >= ts - 0.1, last = i === 3; ctx.save(); ctx.fillStyle = act ? (last ? GOLD : 'rgba(212,175,55,0.16)') : 'rgba(255,255,255,0.04)'; rr(x, 1110, 230, 240, 16); ctx.fill(); ctx.strokeStyle = act ? GOLD : 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    label(x + 115, 1160, String(i + 1), { size: 50, color: act ? (last ? '#0a0a0a' : GOLD) : 'rgba(255,255,255,0.4)' }); if (act) { const o = last ? { sh: 0 } : {}; txt(x + 115, 1235, a, a.length > 8 ? 42 : 54, last ? '#0a0a0a' : '#fff', k); txt(x + 115, 1300, b, 27, last ? '#0a0a0a' : 'rgba(255,255,255,0.8)', k); } });
  src('Constitución Española, artículo 168', 1395);
};
function txt(x, y, s, size, col, a = 1, align = 'center') { ctx.save(); ctx.globalAlpha = clamp(a); ctx.font = `700 ${size}px Osw`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }

S.camb = (t, lt) => {
  bigBg(t); header('SI SALIERA ADELANTE', '¿QUÉ CAMBIARÍA?', lt);
  const row = (i, ts, draw, a, b, col) => { if (t < ts - 0.15) return; const k = eo((t - ts + 0.15) / 0.35), y = 520 + i * 285; ctx.save(); ctx.globalAlpha = k; ctx.translate(lerp(80, 0, k), 0); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(60, y, 960, 255); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(60, y, 960, 255); draw(190, y + 128, k); ctx.restore(); label(340, y + 90, a, { size: 62, color: '#fff', align: 'left', a: k }); label(340, y + 172, b, { size: 40, color: col, align: 'left', a: k }); };
  const tP = W_(6, 'presidente'), tL = W_(7, 'Leonor'), tN = W_(8, 'Reino');
  row(0, tP, (x, y) => person(x, y, 170, VIOT), 'UN PRESIDENTE', 'LO ELIGE EL PUEBLO O EL PARLAMENTO', VIOT);
  row(1, tL, (x, y) => { crown(x, y, 150); cross(x, y, 75, REDT, 14, (t - W_(7, 'reina') + 0.2) / 0.4); }, 'LEONOR', 'NO SERÍA REINA', REDT);
  row(2, tN - 0.3, (x, y) => flag('es', x - 85, y - 64, 170), 'REINO DE ESPAÑA', 'CAMBIARÍA EL NOMBRE', GOLD);
  if (t > tN + 0.4) { const k = eo((t - tN - 0.4) / 0.35); ctx.fillStyle = REDT; ctx.fillRect(335, 1176, 172 * k, 9); }
};

S.band = (t, lt) => {
  bigBg(t); header('¿Y LA BANDERA?', 'PODRÍA SEGUIR IGUAL', lt);
  const tC = W_(9, 'corona'), k = eio((t - tC + 0.35) / 0.7), im = FL.es;
  const w = 960, h = 720, x = 60, y = 560; const z = lerp(1, 1.75, eio((t - tC + 1.0) / 0.8));
  const cw = w / z, sx = lerp(0, 0.375 * w - cw / 2, eio((t - tC + 1.0) / 0.8)); // zoom hacia el escudo
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-Math.max(0, sx), -lerp(0, 0.47 * h - h / z / 2, eio((t - tC + 1.0) / 0.8)));
  ctx.drawImage(im, 0, 0, w, h);
  const bx = 280, by = 212, bw = 160, bh = 110; // corona del escudo
  if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#F1BF00'; ctx.fillRect(bx, by, bw, bh); ctx.restore();
    ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.rect(bx, by - 300 * k, bw, bh); ctx.clip(); ctx.drawImage(im, 0, -300 * k, w, h); ctx.restore(); }
  ctx.restore();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  src('La corona del escudo la fija la Ley 33/1981 · Simulación', 1325);
};

S.din = (t, lt) => {
  bigBg(t); header('LA POLÉMICA', 'EL DINERO', lt);
  const t8 = W_(11, '8,4'), tF = W_(12, 'francesa'), tI = W_(12, 'italiana'), tO = W_(13, 'ojo'), tS = W_(13, 'seguridad'), tV = W_(13, 'viajes');
  const rows = [['es', 8.4, t8, 'CASA DEL REY', GOLD], ['de', 67.4, tF - 0.5, 'PRESIDENCIA ALEMANA', VIOT], ['fr', 122.6, tF, 'PRESIDENCIA FRANCESA', VIOT], ['it', 235, tI, 'PRESIDENCIA ITALIANA', VIOT]];
  rows.forEach(([c, v, ts, name, col], i) => { if (t < ts - 0.3) return; const k = eo((t - ts + 0.3) / 0.3), g = eio((t - ts) / 0.8), y = 500 + i * 160; flag(c, 60, y + 10, 130, k); label(220, y + 28, name, { size: 36, color: '#fff', align: 'left', a: k }); const w = 560 * v / 235; ctx.save(); ctx.fillStyle = col; ctx.fillRect(220, y + 58, Math.max(4, w * g), 56); ctx.restore(); label(240 + w * g, y + 88, (v % 1 ? (v * g).toFixed(1).replace('.', ',') : Math.round(v * g)) + ' M€', { size: 54, color: col, align: 'left', a: k }); });
  if (t > tO - 0.1) { const k = eo((t - tO + 0.1) / 0.3); panelBox(1150, 200, k, REDT); label(80, 1200, 'OJO: LA CIFRA ESPAÑOLA NO INCLUYE', { size: 42, color: REDT, align: 'left', a: k }); label(80, 1290, 'SEGURIDAD', { size: 66, color: '#fff', align: 'left', a: eo((t - tS + 0.1) / 0.3) }); label(425, 1290, '+ VIAJES OFICIALES', { size: 66, color: '#fff', align: 'left', a: eo((t - tV + 0.1) / 0.3) }); }
  src('Presupuestos de 2026. No se miden igual en cada país', 1392);
};

S.args = (t, lt) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const r = t > TL[15].t0 - 0.12, tN = W_(14, 'Suecia'), tD = W_(14, 'Dinamarca'), tNo = W_(14, 'Noruega'), t21 = W_(15, '21');
  const kM = eo((t - tN + 0.3) / 0.4), kR = eo((t - t21 + 0.1) / 0.5);
  const hl = { SWE: tN, DNK: tD, NOR: tNo };
  euMap({ c: [11, 54], s: 900, y: 1040 }, a => { if (MON.has(a)) { const on = hl[a] ? t > hl[a] : t > tN - 0.3; return on ? { fill: `rgba(${GOLD_RGB},${r ? 0.35 : hl[a] || a === 'ESP' ? 0.95 : 0.45})`, stroke: '#fff3c4', lw: 1.8 } : a === 'ESP' ? { fill: GOLD } : null; } if (r && REP.has(a)) return { fill: `rgba(${VIO_RGB},${0.95 * kR})`, stroke: VIOT, lw: 1.6 }; });
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const lt2 = r ? t - TL[15].t0 + 0.12 : lt; header(r ? 'LOS REPUBLICANOS DICEN' : 'LOS MONÁRQUICOS DICEN', r ? 'QUE SE PUEDA ELEGIR' : 'NO ES DE NINGÚN PARTIDO', lt2, r ? VIOT : GOLD);
  if (!r) [['se', tN], ['dk', tD], ['no', tNo]].forEach(([c, ts], i) => flag(c, 260 + i * 200, 470, 160, eo((t - ts + 0.1) / 0.3)));
  else if (t > t21 - 0.1) { panelBox(465, 150, kR, VIOT); label(80, 543, Math.round(21 * eio((t - t21) / 0.6)) + ' DE 27', { size: 100, color: VIOT, align: 'left', a: kR }); label(450, 522, 'PAÍSES DE LA UE', { size: 42, color: '#fff', align: 'left', a: kR }); label(450, 574, 'SON REPÚBLICAS', { size: 42, color: VIOT, align: 'left', a: kR }); }
};

S.hist = (t, lt) => {
  bigBg(t); const t88 = W_(16, '88%'), t2 = TL[17].t0 - 0.1, t66 = W_(17, '66'), tv = W_(17, 'votar');
  header('6 DE DICIEMBRE DE', '1978', lt); ballot(860, 370, 110, GOLD, eio(lt / 0.6));
  const g = eio((t - t88) / 0.8), up = eio((t - t2) / 0.5);
  if (t > t88 - 0.2) { const y = lerp(860, 600, up), s = lerp(300, 150, up); label(540, y, Math.round(88 * g) + '%', { size: s, color: GOLD }); label(540, y + lerp(210, 110, up), 'VOTÓ SÍ A LA CONSTITUCIÓN', { size: 50, color: '#fff' }); ctx.fillStyle = 'rgba(255,255,255,0.15)'; const by = y + lerp(270, 150, up); ctx.fillRect(140, by, 800, 36); ctx.fillStyle = GOLD; ctx.fillRect(140, by, 800 * 0.88 * g, 36); }
  if (t > t2) { const k = eo((t - t2) / 0.3); panelBox(850, 460, k, REDT); label(540, 920, '¿TIENES MENOS DE', { size: 64, color: '#fff', a: k }); label(540, 1080, '66 AÑOS?', { size: 200, color: REDT, a: eo((t - t66 + 0.1) / 0.25) }); label(540, 1245, 'TÚ NO PUDISTE VOTAR', { size: 72, color: '#fff', a: eo((t - tv + 0.5) / 0.3) }); }
  src('Se votó la Constitución entera, no solo la monarquía', 1392);
};

S.vote = (t, lt) => {
  bigBg(t); spain(960, 3300, 1, 28, 0.35);
  panelBox(240, 230, 1); label(540, 320, '¿TÚ QUÉ VOTARÍAS?', { size: 100, color: '#fff' }); label(540, 415, 'TE LEO EN COMENTARIOS 👇', { size: 46, color: GOLD, ls: 3 });
  const btn = (y, ts, s, col) => { const k = eo((t - ts + 0.15) / 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(540, y); const z = lerp(0.7, 1, k) * (1 + 0.025 * Math.sin(t * 6)); ctx.scale(z, z); ctx.fillStyle = col; rr(-390, -100, 780, 200, 100); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); txt(0, 4, s, 104, col === GOLD ? '#0a0a0a' : '#fff'); ctx.restore(); };
  btn(740, W_(18, '¿mon'), 'MONARQUÍA', GOLD); btn(1010, W_(18, 'república'), 'REPÚBLICA', VIO);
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
