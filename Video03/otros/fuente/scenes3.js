// ---------- Vídeo 03 · Salario mínimo ----------
const CODES = { ES: 'es', PT: 'pt', BG: 'bg', US: 'us', FR: 'fr', NL: 'nl', DE: 'de', IE: 'ie', LU: 'lu', NG: 'ng' };
const FL = {};
window.READY = Promise.all(Object.entries(CODES).map(([k, c]) => new Promise(r => { const im = new Image(); im.onload = () => { FL[k] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const A3 = { ES: 'ESP', PT: 'PRT', BG: 'BGR', US: 'USA', FR: 'FRA', NL: 'NLD', DE: 'DEU', IE: 'IRL', LU: 'LUX', NG: 'NGA' };
const NAME = { ES: 'ESPAÑA', PT: 'PORTUGAL', BG: 'BULGARIA', US: 'EE. UU.', FR: 'FRANCIA', NL: 'PAÍSES BAJOS', DE: 'ALEMANIA', IE: 'IRLANDA', LU: 'LUXEMBURGO', NG: 'NIGERIA' };
const EUR = { ES: 1425, PT: 1073, BG: 620, US: 1103, FR: 1867, NL: 2338, DE: 2343, IE: 2391, LU: 2771, NG: 47 };
const PPS = { LU: 2108, IE: 1756, DE: 2164, NL: 2023, FR: 1692, ES: 1556, US: 834, PT: 1240, BG: 993 };
const CAM = { ES: [[-3.7, 39.6], 2600], PT: [[-8.0, 39.5], 3200], BG: [[25.3, 42.5], 3300], US: [[-97, 38.5], 640], FR: [[2.4, 46.4], 2400], NL: [[5.4, 52.1], 5400], DE: [[10.4, 51.0], 2800], IE: [[-8, 53.3], 4200], LU: [[6.12, 49.75], 16000], NG: [[8.3, 9.0], 1800], EU: [[6, 47], 1000] };
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const MY = 1030;
function proj3(c, s) { return d3.geoMercator().scale(s).translate([540, MY]).center(c); }

// word times (same weighting as the subtitles)
const WT = TL.map(s => {
  const toks = s.d.split(/\s+/).map(w => w.replace(/^\*/, ''));
  const wts = toks.map(w => (SPOKEN[w] || w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0); let acc = 0;
  return toks.map((w, i) => { const t = s.t0 + (s.t1 - s.t0) * acc / tot; acc += wts[i]; return { w, t }; });
});
const wordT = (i, prefix) => (WT[i].find(o => o.w.startsWith(prefix)) || WT[i][0]).t;

// ---- events on the map (time -> camera, country, panel) ----
const EV = [];
const ev = (t, o) => EV.push({ t, ...o });
ev(0, { cam: 'ES', c: null, hook: 1 });
ev(wordT(0, 'España'), { cam: 'ES', c: 'ES', hook: 1 });
ev(wordT(0, 'Luxemburgo'), { cam: 'LU', c: 'LU', hook: 2 });
ev(TL[1].t0, { cam: 'EU', c: 'LU', hook: 3 });
ev(TL[2].t0, { cam: 'ES', c: 'ES', note: '12 PAGAS EQUIVALENTES' });
ev(TL[3].t0, { cam: 'PT', c: 'PT' });
ev(TL[4].t0, { cam: 'BG', c: 'BG' });
ev(TL[5].t0, { cam: 'BG', c: 'BG', note: 'EL MÁS BAJO DE LA UE', keep: 1 });
ev(TL[6].t0, { cam: 'US', c: 'US', note: 'MÍNIMO FEDERAL', far: 1 });
ev(TL[7].t0, { cam: 'US', c: 'US', note: 'MENOS QUE EN ESPAÑA', keep: 1, red: 1 });
ev(TL[8].t0, { cam: 'FR', c: 'FR', far: 1 });
ev(TL[9].t0, { cam: 'NL', c: 'NL' });
ev(TL[10].t0, { cam: 'DE', c: 'DE' });
ev(TL[11].t0, { cam: 'IE', c: 'IE' });
ev(wordT(12, 'Luxemburgo'), { cam: 'LU', c: 'LU' });
ev(TL[13].t0, { cam: 'LU', c: 'LU', note: 'Nº 1 DE LA UE', keep: 1 });
ev(TL[14].t0, { cam: 'NG', c: null, far: 1 });
ev(wordT(14, 'Nigeria'), { cam: 'NG', c: 'NG', approx: 1, keep: 1 });
ev(TL[15].t0, { cam: 'NG', c: 'NG', note: '30 VECES MENOS QUE EN ESPAÑA', keep: 1, red: 1, approx: 1 });
const evAt = t => { let i = 0; for (let k = 0; k < EV.length; k++) if (t >= EV[k].t) i = k; return i; };

function camAt(t) {
  const i = evAt(t); const e = EV[i];
  // find previous different camera
  let j = i - 1; while (j >= 0 && EV[j].cam === e.cam) j--;
  let i0 = i; while (i0 > 0 && EV[i0 - 1].cam === e.cam) i0--;
  const start = EV[i0].t; const prev = j >= 0 ? EV[j] : e;
  const [c1, s1] = CAM[e.cam], [c0, s0] = CAM[prev.cam];
  const dur = EV[i0].far ? 1.3 : 0.7; const k = eio((t - start) / dur);
  const dist = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]);
  const dip = clamp(dist / 50) * 1.6;
  const ls = lerp(Math.log(s0), Math.log(s1), k) - dip * Math.sin(Math.PI * k);
  const push = 1 + 0.03 * Math.min(4, t - start);
  return { c: [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k)], s: Math.exp(ls) * push };
}
function visited(t) { const v = {}; EV.forEach(e => { if (e.t <= t && e.c) v[e.c] = 1; }); return v; }

function flagImg(code, x, y, w, k = 1) {
  const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.35, 1, k);
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 25; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}

function mapBase(t, cam, act, vis, tint) {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  const p = proj3(cam.c, cam.s); const path = d3.geoPath(p, ctx);
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); path(GRAT5); ctx.strokeStyle = `rgba(${GOLD_RGB},0.05)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) {
    const a3 = f.properties.a3; ctx.beginPath(); path(f);
    ctx.fillStyle = tint || '#1A1A1A'; ctx.fill();
    const isAct = act && A3[act] === a3; const isVis = Object.keys(vis).some(k => A3[k] === a3);
    if (isVis && !isAct) { ctx.fillStyle = `rgba(${GOLD_RGB},0.13)`; ctx.fill(); }
    if (isAct) { ctx.save(); ctx.fillStyle = 'rgba(212,160,23,0.85)'; ctx.shadowColor = GOLD; ctx.shadowBlur = 40; ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = isAct ? '#fff3c4' : 'rgba(255,255,255,0.3)'; ctx.lineWidth = isAct ? 2.5 : 1.1; ctx.stroke();
  }
  ctx.restore();
  // vignette top/bottom so the panel and subtitles read well
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.32, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  return p;
}

// ---- fixed top panel: flag + country + amount ----
function panel(t) {
  const i = evAt(t), e = EV[i];
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.82)'; ctx.fillRect(40, 240, 1000, 360); ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.strokeRect(40, 240, 1000, 360);
  ctx.fillStyle = GOLD; ctx.fillRect(40, 240, 8, 360); ctx.restore();
  // when did the current country appear?
  let i0 = i; while (i0 > 0 && EV[i0 - 1].c === e.c) i0--;
  const since = EV[i0].t, kf = eo((t - since) / 0.3);
  if (e.c) flagImg(e.c, 80, 290, 220, kf);
  const tx = e.c ? 340 : 80;
  if (e.hook) {
    label(tx, 320, 'SALARIO MÍNIMO', { size: 58, color: '#fff', align: 'left' });
    if (e.hook === 1) label(tx, 420, '¿CUÁNTO COBRARÍAS?', { size: 62, color: GOLD, align: 'left', a: eo((t - 0.3) / 0.3) });
    if (e.hook === 2) { label(tx, 420, 'EN LUXEMBURGO:', { size: 50, color: '#fff', align: 'left' }); label(tx, 510, 'CASI EL DOBLE', { size: 72, color: GOLD, align: 'left', a: eo((t - since) / 0.25) }); }
    if (e.hook === 3) { label(tx, 420, 'EN LUXEMBURGO:', { size: 50, color: '#fff', align: 'left' }); label(tx, 510, 'CASI EL DOBLE', { size: 72, color: GOLD, align: 'left' }); }
    return;
  }
  if (!e.c) { label(80, 420, 'EN EL OTRO EXTREMO…', { size: 64, color: '#fff', align: 'left' }); return; }
  label(tx, 310, NAME[e.c], { size: 56, color: '#fff', align: 'left', ls: 3 });
  // amount: animate from previous country's amount
  let pv = 0; for (let k = i0 - 1; k >= 0; k--) if (EV[k].c && EV[k].c !== e.c && !EV[k].hook) { pv = EUR[EV[k].c]; break; }
  const kv = eio((t - since) / 0.7); const val = lerp(pv, EUR[e.c], kv);
  const txt = (e.approx ? '~' : '') + fmt(val) + ' €';
  label(tx, 420, txt, { size: 118, color: GOLD, align: 'left' });
  ctx.save(); ctx.font = '700 118px Osw'; const wv = ctx.measureText(txt).width; ctx.restore();
  label(tx + wv + 16, 445, '/MES', { size: 34, color: 'rgba(255,255,255,0.75)', align: 'left' });
  if (pv && kv >= 1) { const up = EUR[e.c] > pv; label(tx + wv + 140, 415, up ? '↑' : '↓', { size: 90, color: up ? GOLD : '#B03A2E', align: 'left', font: 'Inter', w: 800 }); }
  if (e.note) label(tx, 540, e.note, { size: 38, color: e.red ? '#ff8a7a' : GOLD, align: 'left', ls: 2, a: eo((t - e.t) / 0.3) });
}
function source(t, txt, y = 628) { label(1030, y, txt || 'Fuente: Eurostat, julio 2026', { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)', align: 'right' }); }

const S = {};
S.map = (t, lt, d) => {
  const cam = camAt(t); const e = EV[evAt(t)];
  const p = mapBase(t, cam, e.c, visited(t));
  if (e.c) { const f = F[A3[e.c]]; const cen = p(d3.geoCentroid(f)); if (e.c === 'US') { cen[0] = p([-98, 39])[0]; cen[1] = p([-98, 39])[1]; }
    const ph = (t * 0.8) % 1; ring(cen[0], cen[1], 30 + ph * 140, GOLD_RGB, (1 - ph) * 0.7, 3); }
  panel(t); source(t);
};

S.giro = (t, lt, d) => {
  const p = mapBase(t, { c: CAM.LU[0], s: CAM.LU[1] * (1 + 0.04 * lt) }, 'LU', {}, '#0d1118');
  ctx.fillStyle = 'rgba(5,10,25,0.55)'; ctx.fillRect(0, 0, W, H);
  const k = eo((lt - 0.15) / 0.3);
  ctx.save(); ctx.translate(540, 800); const s = lerp(1.4, 1, k); ctx.scale(s, s);
  label(0, -70, 'AHORA,', { size: 110, color: '#fff', a: k }); label(0, 70, 'EL GIRO', { size: 170, color: GOLD, a: k }); ctx.restore();
};

const BARS = ['LU', 'IE', 'DE', 'NL', 'FR', 'ES', 'US', 'PT', 'BG'];
const rankOf = (m) => { const o = [...BARS].sort((a, b) => m[b] - m[a]); const r = {}; o.forEach((c, i) => r[c] = i); return r; };
const R_EUR = rankOf(EUR), R_PPS = rankOf(PPS);
S.bars = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035);
  const st = SC.bars.start;
  const m0 = wordT(17, 'cuesta') - st, km = eio(prog(lt, m0, m0 + 1.6));
  const g18 = TL[18].t0 - st, g19 = TL[19].t0 - st, g20 = TL[20].t0 - st;
  // header
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.82)'; ctx.fillRect(40, 240, 1000, 230); ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.strokeRect(40, 240, 1000, 230); ctx.fillStyle = GOLD; ctx.fillRect(40, 240, 8, 230); ctx.restore();
  label(80, 310, km < 0.5 ? 'SALARIO MÍNIMO EN EUROS' : 'AJUSTADO AL COSTE DE VIDA', { size: 52, color: '#fff', align: 'left' });
  label(80, 400, km < 0.5 ? '€ AL MES' : 'PODER DE COMPRA', { size: 62, color: GOLD, align: 'left' });
  source(t, km < 0.5 ? 'Fuente: Eurostat, julio 2026' : 'PPS · Eurostat · julio 2026', 498);
  const y0 = 560, step = 96, bx = 430, maxW = 470, maxV = 2800;
  BARS.forEach(c => {
    const r = lerp(R_EUR[c], R_PPS[c], km); const y = y0 + r * step;
    const v = km < 1 ? lerp(EUR[c], PPS[c], km) : PPS[c]; const w = maxW * v / maxV;
    let col = GOLD, txtCol = '#fff', glow = 0;
    if (lt > g18 && c === 'DE') { col = '#ffffff'; glow = 1; }
    if (lt > g19 && lt < g20 && c === 'IE') { col = '#B03A2E'; }
    if (lt > g20 && c === 'US') { col = '#B03A2E'; }
    if (lt > g20 && c === 'BG') { col = '#ffffff'; }
    const dim = (lt > g19 && lt < g20 && c !== 'IE') || (lt > g20 && c !== 'US' && c !== 'BG') ? 0.35 : 1;
    ctx.save(); ctx.globalAlpha = dim;
    flagImg(c, 60, y - 30, 80, 1);
    label(160, y + 2, NAME[c], { size: 32, color: txtCol, align: 'left' });
    ctx.save(); if (glow) { ctx.shadowColor = 'rgba(255,255,255,0.5)'; ctx.shadowBlur = 10; } ctx.fillStyle = col; ctx.fillRect(bx, y - 26, w, 52); ctx.restore();
    label(bx + w + 12, y + 2, fmt(v) + (km < 0.5 ? ' €' : ''), { size: 34, color: col === GOLD ? GOLD : '#fff', align: 'left' });
    ctx.restore();
  });
  if (lt > g18) { const r = R_PPS.DE; label(bx + maxW * PPS.DE / maxV + 115, y0 + r * step + 2, '1.º', { size: 40, color: '#fff', align: 'left', a: eo((lt - g18) / 0.3) }); }
  if (lt > g19 && lt < g20) { const y = y0 + R_PPS.IE * step; box3(830, y - 30, 200, 60, '#B03A2E'); label(930, y + 2, '2.º → 4.º', { size: 34, color: '#ff8a7a', a: eo((lt - g19) / 0.3) }); }
  if (lt > g20) { box3(270, 1366, 540, 66, '#B03A2E'); label(540, 1400, 'EE. UU. < BULGARIA', { size: 46, color: '#fff', a: eo((lt - g20 - 0.6) / 0.3) }); }
};
function box3(x, y, w, h, stroke) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.restore(); }

S.end = (t, lt, d) => {
  const k = eio(lt / 0.9);
  const c0 = CAM.LU, c1 = CAM.ES;
  const p = mapBase(t, { c: [lerp(c0[0][0], c1[0][0], k), lerp(c0[0][1], c1[0][1], k)], s: Math.exp(lerp(Math.log(1000), Math.log(c1[1]), k)) }, 'ES', {});
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.82)'; ctx.fillRect(40, 240, 1000, 330); ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.strokeRect(40, 240, 1000, 330); ctx.fillStyle = GOLD; ctx.fillRect(40, 240, 8, 330); ctx.restore();
  label(540, 340, '¿QUÉ TRABAJO', { size: 96, color: '#fff', a: eo(lt / 0.3) });
  label(540, 470, 'COMPARAMOS?', { size: 110, color: GOLD, a: eo((lt - 0.15) / 0.3) });
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 1340, W, 260); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1470); ctx.restore(); }
};

window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = 'end'; for (const k of order) if (t >= SC[k].start) key = k;
  const st = SC[key].start, lt = t - st, d = (key === 'end' ? END : SC[key].end) - st;
  S[key](t, lt, d);
  if (key !== 'end') subtitles(t);
  finish(t);
  return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
