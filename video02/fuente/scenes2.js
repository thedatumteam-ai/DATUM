// ---------- scenes: Vídeo 02 · Liechtenstein ----------
const S = {};
const rel = (scene, n) => seg(scene, n).t0 - SC[scene].start;
const LIE = [9.55, 47.15];
function box(x, y, w, h, stroke, fill) { ctx.save(); ctx.fillStyle = fill || 'rgba(0,0,0,0.6)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = stroke || GOLD; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.restore(); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function strike(x0, y0, x1, y1, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke(); ctx.restore(); }
function mountains(baseY, col, seed, amp = 260, jag = 9) {
  const r = rng(seed); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, baseY);
  let x = 0; while (x < W + 80) { x += 60 + r() * 90; ctx.lineTo(x, baseY - r() * amp); } ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
}

S.s01 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.05);
  const k = eo(lt / 2.2);
  const emp = 43441 * k, hab = 40886 * Math.min(1, k * 1.03);
  const win = lt > 2.3; const z = win ? 1 + 0.12 * eo((lt - 2.3) / 0.3) : 1;
  // bars
  const maxH = 560, by = 1200;
  const bh1 = maxH * emp / 43441, bh2 = maxH * hab / 43441;
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(610, by - bh2, 230, bh2); ctx.restore();
  ctx.save(); const g = ctx.createLinearGradient(0, by - bh1, 0, by); g.addColorStop(0, '#f3d77a'); g.addColorStop(1, '#8f7220'); ctx.fillStyle = g; ctx.shadowColor = GOLD; ctx.shadowBlur = win ? 40 : 10; ctx.fillRect(240, by - bh1, 230, bh1); ctx.restore();
  ctx.save(); ctx.translate(355, by - bh1 - 70); ctx.scale(z, z); label(0, 0, fmt(emp), { size: 84, color: GOLD }); ctx.restore();
  label(725, by - bh2 - 70, fmt(hab), { size: 72, color: '#fff' });
  label(355, by + 50, 'EMPLEOS', { size: 44, ls: 6, color: GOLD }); label(725, by + 50, 'HABITANTES', { size: 44, ls: 6, color: '#fff' });
  label(540, by + 110, 'LIECHTENSTEIN · 2024', { size: 26, font: 'Inter', w: 600, ls: 3, color: 'rgba(255,255,255,0.55)' });
  rotulo(lt, [{ at: 0.05, text: 'MÁS EMPLEOS', color: GOLD, size: 62 }, { at: 0.25, text: 'QUE HABITANTES', size: 56 }]);
};

function icon(kind, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = GOLD; ctx.fillStyle = `rgba(${GOLD_RGB},0.15)`; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  if (kind === 'helmet') { ctx.beginPath(); ctx.arc(0, 20, 120, Math.PI, 0); ctx.lineTo(150, 20); ctx.lineTo(150, 45); ctx.lineTo(-150, 45); ctx.lineTo(-150, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(60, -60); ctx.stroke(); }
  if (kind === 'plane') { ctx.beginPath(); ctx.moveTo(170, 0); ctx.lineTo(120, -18); ctx.lineTo(10, -18); ctx.lineTo(-60, -120); ctx.lineTo(-100, -120); ctx.lineTo(-60, -18); ctx.lineTo(-130, -18); ctx.lineTo(-165, -70); ctx.lineTo(-190, -70); ctx.lineTo(-170, 0); ctx.lineTo(-190, 70); ctx.lineTo(-165, 70); ctx.lineTo(-130, 18); ctx.lineTo(-60, 18); ctx.lineTo(-100, 120); ctx.lineTo(-60, 120); ctx.lineTo(10, 18); ctx.lineTo(120, 18); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (kind === 'note') { ctx.beginPath(); ctx.rect(-180, -95, 360, 190); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 55, 0, 7); ctx.stroke(); ctx.font = '700 70px Osw'; ctx.fillStyle = GOLD; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 4); ctx.lineWidth = 5; ctx.strokeRect(-155, -70, 310, 140); }
  ctx.restore();
}
S.s02 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.05);
  const items = [['helmet', 'SIN EJÉRCITO', 'DESDE 1868', 0], ['plane', 'SIN AEROPUERTO', '', rel('s02', 1)], ['note', 'SIN MONEDA PROPIA', '', rel('s02', 2)]];
  let cur = 0; items.forEach((it, i) => { if (lt >= it[3] - 0.05) cur = i; });
  const [kind, txt, sub, at] = items[cur]; const l = lt - at;
  const z = lerp(1.25, 1, eo(l / 0.35));
  icon(kind, 540, 860, 1.5 * z);
  strike(300, 1060, 780, 660, eo((l - 0.6) / 0.25));
  label(540, 1170, txt, { size: 70, ls: 4, color: '#fff' });
  if (sub) label(540, 1245, sub, { size: 44, ls: 6, color: GOLD });
  // mini list
  items.forEach((it, i) => { if (i > cur) return; label(130 + i * 0, 0, '', {}); });
  const tags = ['SIN EJÉRCITO', 'SIN AEROPUERTO', 'SIN MONEDA'];
  rotulo(lt, tags.map((s, i) => ({ at: items[i][3] + 0.6, text: s, size: 46, color: i === cur ? GOLD : '#fff' })));
};


function lieFlag(cx, cy, w, k) {
  if (k <= 0) return; const h = w * 0.6;
  ctx.save(); ctx.translate(cx, cy); const s = lerp(1.4, 1, k); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 1.5);
  const wave = (x) => Math.sin(x / w * 6 + performance.now() * 0) * 0;
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30;
  ctx.fillStyle = '#002B7F'; ctx.fillRect(-w / 2, -h / 2, w, h / 2);
  ctx.fillStyle = '#CE1126'; ctx.fillRect(-w / 2, 0, w, h / 2); ctx.shadowBlur = 0;
  // crown (simplified) in upper hoist
  const x0 = -w / 2 + w * 0.2, y0 = -h / 4, c = w * 0.11;
  ctx.fillStyle = '#FFD83D'; ctx.strokeStyle = '#000'; ctx.lineWidth = Math.max(1.5, w * 0.006);
  ctx.beginPath(); ctx.moveTo(x0 - c, y0 + c * 0.55); ctx.lineTo(x0 + c, y0 + c * 0.55); ctx.lineTo(x0 + c * 0.95, y0 + c * 0.35);
  ctx.quadraticCurveTo(x0 + c * 1.1, y0 - c * 0.5, x0 + c * 0.35, y0 - c * 0.55); ctx.quadraticCurveTo(x0 + c * 0.15, y0 - c * 0.85, x0, y0 - c * 0.8);
  ctx.quadraticCurveTo(x0 - c * 0.15, y0 - c * 0.85, x0 - c * 0.35, y0 - c * 0.55); ctx.quadraticCurveTo(x0 - c * 1.1, y0 - c * 0.5, x0 - c * 0.95, y0 + c * 0.35); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(x0 - c, y0 + c * 0.45, c * 2, c * 0.25); ctx.strokeRect(x0 - c, y0 + c * 0.45, c * 2, c * 0.25);
  ctx.beginPath(); ctx.arc(x0, y0 - c * 1.0, c * 0.14, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillRect(x0 - c * 0.04, y0 - c * 1.35, c * 0.08, c * 0.25);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}
S.s03 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const k = eio(clamp(lt / (d * 0.75)));
  const sc = Math.exp(lerp(Math.log(1100), Math.log(52000), k));
  const p = merc([lerp(10.5, LIE[0], k), lerp(48.5, LIE[1], k)], sc);
  drawMap(p, { hl: { LIE: `rgba(${GOLD_RGB},${0.3 + 0.2 * Math.sin(lt * 4)})`, CHE: 'rgba(255,255,255,0.05)', AUT: 'rgba(255,255,255,0.05)' }, hlStroke: { CHE: 'rgba(255,255,255,0.5)', AUT: 'rgba(255,255,255,0.5)' } });
  const c = p(LIE);
  if (k < 0.85) { ring(c[0], c[1], 30 + 20 * Math.sin(lt * 5), GOLD_RGB, 0.9, 4); glowDot(c[0], c[1], 10, GOLD_RGB); }
  const zl = k > 0.6 ? 1 : 0;
  geoLabel(p, k > 0.6 ? 9.0 : 8.2, k > 0.6 ? 47.05 : 46.9, 'SUIZA', { size: 46, ls: 8, color: 'rgba(255,255,255,0.65)' });
  geoLabel(p, k > 0.6 ? 9.95 : 13.5, k > 0.6 ? 47.3 : 47.5, 'AUSTRIA', { size: 46, ls: 8, color: 'rgba(255,255,255,0.65)' });
  if (k < 0.5) { geoLabel(p, 10.4, 51.2, 'ALEMANIA', { size: 34, ls: 6, color: 'rgba(255,255,255,0.35)' }); geoLabel(p, 2.5, 46.8, 'FRANCIA', { size: 34, ls: 6, color: 'rgba(255,255,255,0.35)' }); geoLabel(p, 12.5, 43.2, 'ITALIA', { size: 34, ls: 6, color: 'rgba(255,255,255,0.35)' }); }
  lieFlag(540, 640, 300, eo((lt - 0.55) / 0.3));
  rotulo(lt, [{ at: 0.05, text: 'LIECHTENSTEIN', color: GOLD, size: 64 }, { at: rel('s03', 1) + 1.2, text: 'SOLO 160 KM²', size: 56 }]);
};

S.s04 = (t, lt, d) => {
  const c1 = rel('s04', 1); const f = eio((lt - c1 + 0.4) / 0.8); // fade B/N -> color
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  // past (sepia)
  if (f < 1) {
    ctx.save(); ctx.globalAlpha = 1 - f;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6d6556'); g.addColorStop(1, '#2b261f'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    mountains(820, '#4a4438', 3, 380); mountains(980, '#3a352c', 4, 220);
    ctx.fillStyle = '#5a5241'; ctx.fillRect(0, 1060, W, 860);
    for (let i = 0; i < 9; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 1100 + i * 70); ctx.lineTo(W, 1080 + i * 80); ctx.stroke(); }
    // barns
    [[180, 1010], [820, 1030]].forEach(([x, y]) => { ctx.fillStyle = '#2a251d'; ctx.beginPath(); ctx.moveTo(x - 80, y + 60); ctx.lineTo(x - 80, y); ctx.lineTo(x, y - 60); ctx.lineTo(x + 80, y); ctx.lineTo(x + 80, y + 60); ctx.fill(); });
    // farmers
    const off = lt * 20;
    [[360, 1210], [520, 1260], [700, 1190]].forEach(([x, y], i) => {
      const bend = Math.sin(lt * 2 + i) * 0.15; ctx.save(); ctx.translate(x - off, y); ctx.fillStyle = '#1b1813';
      ctx.beginPath(); ctx.arc(0, -120, 18, 0, 7); ctx.fill(); ctx.save(); ctx.rotate(0.3 + bend); ctx.fillRect(-16, -100, 32, 90); ctx.restore();
      ctx.fillRect(-14, -12, 10, 70); ctx.fillRect(6, -12, 10, 70); ctx.strokeStyle = '#1b1813'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(10, -80); ctx.lineTo(70, 40); ctx.stroke(); ctx.restore();
    });
    ctx.fillStyle = 'rgba(80,60,30,0.25)'; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  // present (night valley)
  if (f > 0) {
    ctx.save(); ctx.globalAlpha = f;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050913'); g.addColorStop(1, '#1b1408'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    mountains(800, '#0d1220', 3, 380); ctx.fillStyle = 'rgba(255,255,255,0.12)';
    mountains(980, '#0a0d14', 4, 220);
    ctx.fillStyle = '#07090d'; ctx.fillRect(0, 1060, W, 860);
    const r = rng(8);
    for (let i = 0; i < 160; i++) { const x = r() * W, y = 1000 + r() * 420; const on = eo((lt - c1 - r() * 1.6) / 0.2); if (on <= 0) continue;
      ctx.fillStyle = `rgba(255,${190 + r() * 40},110,${0.85 * on})`; ctx.fillRect(x, y, 6 + r() * 6, 6 + r() * 4); glowDot(x + 4, y + 3, 4, '255,200,120', 0.3 * on); }
    ctx.restore();
  }
  if (f < 0.5) label(540, 560, 'HACE UN SIGLO', { size: 60, ls: 8, color: 'rgba(255,240,210,0.9)', a: 1 - f * 2 });
  if (lt > c1) {
    const k = eo((lt - c1 - 0.3) / 0.3);
    box(330, 500, 420, 230); label(540, 600, '2.º', { size: 140, color: GOLD, a: k }); label(540, 690, 'MÁS RICO POR HABITANTE', { size: 30, ls: 3, color: '#fff', a: k });
  }
  rotulo(lt, [{ at: 0.05, text: 'DE CAMPESINOS POBRES', color: GOLD, size: 54 }, { at: c1 + 0.1, text: '2.º PAÍS MÁS RICO DEL MUNDO', size: 50 }]);
};

S.s05 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.05);
  const k = eio(prog(lt, 0.2, 1.8));
  const by = 1150, sc = 1000 / 220167;
  const h1 = 220167 * sc * k * 1.25, h2 = 35327 * sc * eio(prog(lt, 0.1, 0.8)) * 1.25;
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(640, by - h2, 220, h2); ctx.restore();
  ctx.save(); const g = ctx.createLinearGradient(0, by - h1, 0, by); g.addColorStop(0, '#f3d77a'); g.addColorStop(1, '#8f7220'); ctx.fillStyle = g; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillRect(220, by - h1, 220, h1); ctx.restore();
  label(750, by - h2 - 50, '35.327 $', { size: 56, color: '#fff' });
  label(330, Math.max(700, by - h1 - 50), fmt(220167 * k) + ' $', { size: 66, color: GOLD });
  label(330, by + 45, 'LIECHTENSTEIN', { size: 38, ls: 4, color: GOLD }); label(750, by + 45, 'ESPAÑA', { size: 38, ls: 4, color: '#fff' });
  label(540, by + 95, 'PIB POR HABITANTE · BANCO MUNDIAL 2024', { size: 24, font: 'Inter', w: 600, ls: 2, color: 'rgba(255,255,255,0.55)' });
  const c1 = rel('s05', 1);
  if (lt > c1) { const kk = eo((lt - c1) / 0.25); ctx.save(); ctx.translate(750, 690); const s = lerp(1.8, 1, kk); ctx.scale(s, s); label(0, 0, 'x6', { size: 200, color: GOLD, a: kk }); ctx.restore(); }
  rotulo(lt, [{ at: 0.05, text: '220.000 $ POR PERSONA', color: GOLD, size: 56 }, { at: c1, text: 'MÁS DE 6 VECES ESPAÑA', size: 52 }]);
};

S.s06 = (t, lt, d) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const z = 1 + 0.05 * lt / d;
  ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  label(540, 640, '?', { size: 360, color: GOLD, a: eo(lt / 0.3) });
  for (let i = 0; i < 4; i++) {
    const kk = eo((lt - 0.4 - i * 0.12) / 0.25); if (kk <= 0) continue; const x = 150 + i * 210, y = 960;
    ctx.save(); ctx.globalAlpha = kk; ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.strokeRect(x, y, 170, 200); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(x, y, 170, 200); ctx.restore();
    label(x + 85, y + 100, String(i + 1), { size: 110, color: GOLD, a: kk });
  }
  ctx.restore();
  rotulo(lt, [{ at: 0.05, text: '¿CÓMO LO CONSIGUIÓ?', color: GOLD, size: 60 }]);
};

const NUMNAME = { n1: [1, 'UNIDO A SUIZA'], n2: [2, 'IMPUESTOS BAJOS'], n3: [3, 'BANCA PRIVADA'], n4: [4, 'INDUSTRIA'] };
function numberCard(key) {
  return (t, lt, d) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const [n, name] = NUMNAME[key]; const k = eo(lt / 0.25);
    ctx.save(); ctx.translate(540, 880); const s = lerp(1.35, 1, k); ctx.scale(s, s);
    ctx.font = '700 760px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = `rgba(${GOLD_RGB},0.8)`; ctx.shadowBlur = 60; ctx.fillStyle = GOLD; ctx.fillText(String(n), 0, 0); ctx.restore();
    label(540, 380, 'CLAVE', { size: 64, ls: 14, color: 'rgba(255,255,255,0.7)' });
    label(540, 1400, name, { size: 70, ls: 6, color: '#fff', a: eo((lt - 0.1) / 0.25) });
  };
}
['n1', 'n2', 'n3', 'n4'].forEach(k => S[k] = numberCard(k));

function coin(x, y, r, spin, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.scale(Math.max(0.06, Math.abs(Math.cos(spin))), 1);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#f4e2a1'); g.addColorStop(1, '#8a6d1e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#5c4810'; ctx.lineWidth = r * 0.06; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, 7); ctx.stroke();
  ctx.fillStyle = '#5c4810'; ctx.font = `700 ${r * 0.9}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CHF', 0, r * 0.05); ctx.restore();
}
S.s07 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const k = eio(lt / d);
  const p = merc([lerp(9.0, 9.3, k), lerp(47.0, 47.1, k)], lerp(9000, 11000, k));
  const c1 = rel('s07', 1), c2 = rel('s07', 2);
  const dis = eio(prog(lt, c1 + 0.3, c1 + 2.0));
  drawMap(p, { hl: { LIE: `rgba(${GOLD_RGB},0.35)`, CHE: `rgba(${GOLD_RGB},${0.05 + 0.2 * dis})`, AUT: 'rgba(255,255,255,0.04)' }, hlStroke: { CHE: `rgba(${GOLD_RGB},${0.85})` } });
  // border LIE-CHE (Rin) dissolving
  if (dis < 1) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - dis)})`; ctx.lineWidth = 6; ctx.setLineDash([16, 10]); ctx.beginPath(); [[9.47, 47.27], [9.5, 47.2], [9.49, 47.1], [9.53, 47.05]].forEach((ll, i) => { const q = p(ll); i ? ctx.lineTo(...q) : ctx.moveTo(...q); }); ctx.stroke(); ctx.restore(); }
  geoLabel(p, 8.6, 46.85, 'SUIZA', { size: 50, ls: 8, color: '#fff' });
  geoLabel(p, 9.75, 47.17, 'LIECHTENSTEIN', { size: 30, ls: 3, color: GOLD });
  geoLabel(p, 10.0, 47.45, 'AUSTRIA', { size: 40, ls: 8, color: 'rgba(255,255,255,0.5)' });
  if (lt > c1 + 0.3) label(540, 1180, 'UNIÓN ADUANERA · 1923', { size: 44, ls: 4, color: GOLD, a: eo((lt - c1 - 0.3) / 0.3) });
  // coin falls (franco 1924)
  const ct = c1 + 2.6;
  if (lt > ct) {
    const l = lt - ct; const q = p(LIE); const fall = eio(prog(l, 0.2, 1.1));
    coin(q[0], lerp(q[1] - 520, q[1], fall), lerp(140, 70, fall), l * 7 * (1 - fall), 1);
    if (fall >= 1) { const f2 = (l - 1.1); ring(q[0], q[1], 70 + f2 * 160, GOLD_RGB, 1 - f2, 4); }
    label(540, 1250, 'FRANCO SUIZO · 1924', { size: 44, ls: 4, color: '#fff', a: eo(l / 0.3) });
  }
  rotulo(lt, [{ at: 0.05, text: '1. UNIDO A SUIZA', color: GOLD, size: 60 }, { at: c2, text: 'MERCADO SIN FRONTERAS', size: 50 }]);
};

S.s08 = (t, lt, d) => {
  bg('rgba(20,24,30,1)');
  const z = lerp(1, 1.12, eio(lt / d));
  ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  // desk
  ctx.fillStyle = '#1a1d22'; ctx.fillRect(0, 1180, W, 740); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(0, 1180, W, 6);
  // paper
  ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04);
  ctx.fillStyle = '#ece8df'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.fillRect(-290, -380, 580, 760); ctx.shadowBlur = 0;
  ctx.fillStyle = '#2a2a2a'; ctx.font = '700 34px Osw'; ctx.textAlign = 'left'; ctx.fillText('IMPUESTO DE SOCIEDADES', -240, -300);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 12; i++) ctx.fillRect(-240, -240 + i * 42, 380 + ((i * 53) % 100), 12);
  ctx.restore();
  const st = rel('s08', 1) + 1.2;
  if (lt > st) {
    const k = eo((lt - st) / 0.2); const s = lerp(1.9, 1, k);
    ctx.save(); ctx.translate(560, 1000); ctx.rotate(-0.18); ctx.scale(s, s); ctx.globalAlpha = k;
    ctx.strokeStyle = '#b8902a'; ctx.lineWidth = 12; ctx.strokeRect(-210, -95, 420, 190); ctx.lineWidth = 4; ctx.strokeRect(-190, -75, 380, 150);
    ctx.fillStyle = '#b8902a'; ctx.font = '700 120px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('12,5 %', 0, 6); ctx.restore();
  }
  ctx.restore();
  rotulo(lt, [{ at: 0.05, text: '2. IMPUESTOS BAJOS', color: GOLD, size: 60 }, { at: st, text: 'SOCIEDADES: 12,5 %', size: 52 }]);
};

S.s09 = (t, lt, d) => {
  bg('rgba(16,16,18,1)');
  const z = lerp(1, 1.18, eio(lt / d));
  ctx.save(); ctx.translate(540, 880); ctx.scale(z, z);
  // vault door
  const R = 330;
  ctx.fillStyle = '#1e2024'; ctx.beginPath(); ctx.arc(0, 0, R + 50, 0, 7); ctx.fill();
  const g = ctx.createRadialGradient(-100, -120, 30, 0, 0, R); g.addColorStop(0, '#7b7f87'); g.addColorStop(1, '#2c2f35');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.7)`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.arc(Math.cos(a) * (R - 35), Math.sin(a) * (R - 35), 12, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#3a3d43'; ctx.lineWidth = 3; for (let rr = 120; rr < R - 50; rr += 30) { ctx.beginPath(); ctx.arc(0, 0, rr, 0, 7); ctx.stroke(); }
  ctx.save(); ctx.rotate(lt * 0.6); ctx.strokeStyle = GOLD; ctx.lineWidth = 18; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -170); ctx.stroke(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, -175, 20, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#c9a43a'; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill(); ctx.restore();
  const sh = (lt * 0.4) % 1.6 - 0.3; const sg = ctx.createLinearGradient(-R + sh * 2 * R, -R, -R + sh * 2 * R + 200, R);
  sg.addColorStop(0, 'rgba(255,230,160,0)'); sg.addColorStop(0.5, 'rgba(255,230,160,0.12)'); sg.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
  ctx.restore();
  const c1 = rel('s09', 1), c2 = rel('s09', 2);
  if (lt > c1) label(540, 1300, 'LGT · BANCO DE LA FAMILIA DEL PRÍNCIPE', { size: 34, ls: 2, color: '#fff', a: eo((lt - c1) / 0.3) });
  if (lt > c2) { box(220, 1100, 640, 150); label(540, 1150, '+300.000 MILLONES', { size: 70, color: GOLD, a: eo((lt - c2) / 0.3) }); label(540, 1215, 'DE FRANCOS DE SUS CLIENTES', { size: 28, ls: 3, color: '#fff', a: eo((lt - c2) / 0.3) }); }
  rotulo(lt, [{ at: 0.05, text: '3. BANCA PRIVADA', color: GOLD, size: 60 }]);
};

S.s10 = (t, lt, d) => {
  bg('rgba(22,24,28,1)'); tacticalGrid(t, 0.03);
  // floor & conveyor
  ctx.fillStyle = '#121418'; ctx.fillRect(0, 1150, W, 770);
  ctx.fillStyle = '#2b2f36'; ctx.fillRect(0, 1080, W, 60); ctx.fillStyle = `rgba(${GOLD_RGB},0.6)`; ctx.fillRect(0, 1080, W, 4);
  for (let i = 0; i < 8; i++) { const x = ((i * 160 + lt * 120) % (W + 160)) - 80; ctx.fillStyle = '#b9bec6'; ctx.fillRect(x - 30, 1040, 60, 40); ctx.fillStyle = GOLD; ctx.fillRect(x - 12, 1050, 24, 20); }
  // robotic arm
  const base = [540, 1080]; const a1 = -Math.PI / 2 + 0.35 * Math.sin(lt * 1.6), a2 = 0.9 + 0.5 * Math.sin(lt * 1.6 + 1.2);
  const j1 = [base[0] + Math.cos(a1) * 330, base[1] + Math.sin(a1) * 330]; const j2 = [j1[0] + Math.cos(a1 + a2) * 280, j1[1] + Math.sin(a1 + a2) * 280];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#d9dde3'; ctx.lineWidth = 60; ctx.beginPath(); ctx.moveTo(...base); ctx.lineTo(...j1); ctx.stroke();
  ctx.lineWidth = 44; ctx.beginPath(); ctx.moveTo(...j1); ctx.lineTo(...j2); ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...base); ctx.lineTo(...j1); ctx.lineTo(...j2); ctx.stroke();
  [base, j1, j2].forEach(q => { ctx.fillStyle = '#2b2f36'; ctx.beginPath(); ctx.arc(q[0], q[1], 40, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke(); });
  ctx.restore(); glowDot(j2[0], j2[1], 14, GOLD_RGB, 0.7 + 0.3 * Math.sin(lt * 20));
  const c2 = rel('s10', 2);
  if (lt > c2) {
    const k = eio((lt - c2) / 1.0); const cx = 250, cy = 760, r = 110;
    ctx.save(); ctx.lineWidth = 46; ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = GOLD; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.42 * k); ctx.stroke(); ctx.restore();
    label(cx, cy, '+40 %', { size: 56, color: GOLD });
  }
  rotulo(lt, [{ at: 0.05, text: '4. INDUSTRIA', color: GOLD, size: 60 }, { at: rel('s10', 1), text: 'MUY ESPECIALIZADA', size: 50 }, { at: c2, text: '+40 % DE LA ECONOMÍA', size: 50 }]);
};

S.s11 = (t, lt, d) => {
  bg('rgba(30,24,14,1)');
  // wall + dust
  ctx.fillStyle = '#3b352c'; ctx.fillRect(760, 0, 320, H);
  const sh = Math.sin(lt * 60) * 3;
  ctx.save(); ctx.translate(430 + sh, 880); ctx.rotate(-0.02);
  ctx.fillStyle = '#16171a'; ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-300, -110, 480, 190, 40); ctx.fill(); ctx.stroke(); // body
  ctx.beginPath(); ctx.roundRect(-240, 60, 120, 320, 30); ctx.fill(); ctx.stroke(); // handle
  ctx.fillStyle = '#2a2b30'; ctx.fillRect(180, -40, 90, 60); ctx.strokeRect(180, -40, 90, 60); // chuck
  ctx.fillStyle = '#c9ccd2'; ctx.fillRect(270, -18, 70 + 20 * Math.sin(lt * 50), 16); // bit
  ctx.restore();
  const r = rng(12);
  for (let i = 0; i < 120; i++) { const ph = (lt * (0.4 + r() * 0.5) + r()) % 1; const x = 770 - ph * (200 + r() * 300), y = 880 + (r() - 0.5) * 60 - ph * (r() * 400 - 150);
    ctx.fillStyle = `rgba(240,210,150,${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 4, 0, 7); ctx.fill(); }
  const k = eo((lt - 0.4) / 0.3);
  label(540, 580, 'HILTI', { size: 150, ls: 20, color: '#fff', a: k });
  box(230, 1100, 620, 160); label(540, 1160, '+6.000 M CHF', { size: 80, color: GOLD, a: eo((lt - 1.5) / 0.3) }); label(540, 1225, 'DE VENTAS AL AÑO', { size: 30, ls: 4, color: '#fff', a: eo((lt - 1.5) / 0.3) });
  rotulo(lt, [{ at: 0.05, text: 'HECHO EN LIECHTENSTEIN', color: GOLD, size: 54 }]);
};

S.s12 = (t, lt, d) => {
  bg('rgba(28,20,10,1)'); tacticalGrid(t, 0.04);
  const p = merc([9.55, 47.17], lerp(30000, 34000, lt / d));
  drawMap(p, { hl: { LIE: `rgba(${GOLD_RGB},0.3)` } });
  geoLabel(p, 9.33, 47.02, 'SUIZA', { size: 46, ls: 8, color: 'rgba(255,255,255,0.6)' });
  geoLabel(p, 9.78, 47.35, 'AUSTRIA', { size: 46, ls: 8, color: 'rgba(255,255,255,0.6)' });
  geoLabel(p, 9.56, 47.14, 'LIECHTENSTEIN', { size: 30, ls: 3, color: GOLD });
  const c1 = rel('s12', 1);
  if (lt > c1 - 0.2) {
    const r = rng(17);
    const srcs = [[9.25, 47.0], [9.3, 47.25], [9.85, 47.33], [9.9, 47.2], [9.35, 47.12], [9.7, 47.42], [9.4, 46.95]];
    for (let i = 0; i < 60; i++) {
      const s0 = srcs[i % srcs.length]; const tgt = [9.52 + (r() - 0.5) * 0.08, 47.12 + (r() - 0.5) * 0.14];
      const ph = ((lt - c1) * 0.5 + r()) % 1; if (lt - c1 + 0.2 < r() * 1.0) continue;
      const a = p(s0), b = p(tgt); const x = lerp(a[0], b[0], ph), y = lerp(a[1], b[1], ph);
      ctx.save(); ctx.strokeStyle = `rgba(${GOLD_RGB},${0.6 * (1 - ph)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], Math.max(0, ph - 0.12)), lerp(a[1], b[1], Math.max(0, ph - 0.12))); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
      glowDot(x, y, 4, GOLD_RGB, 0.9);
    }
    const n = 25000 * eo(prog(lt, c1, c1 + 2.2));
    box(260, 1100, 560, 160); label(540, 1162, fmt(n), { size: 96, color: GOLD }); label(540, 1228, 'CRUZAN CADA DÍA', { size: 30, ls: 4, color: '#fff' });
  }
  rotulo(lt, [{ at: 0.0, text: 'PERO HAY TRUCO', box: true, punch: true, size: 66 }, { at: c1 + 0.3, text: 'TRABAJADORES DE FUERA', size: 50 }]);
};

S.s13 = (t, lt, d) => {
  bg(); tacticalGrid(t, 0.04);
  const k = eio(prog(lt, 0.1, 1.4)); const cx = 540, cy = 860, r = 300;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(lt * 0.08);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.58 * k); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#07080a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, 7); ctx.fill(); ctx.restore();
  label(cx, cy - 20, Math.round(58 * k) + ' %', { size: 110, color: GOLD }); label(cx, cy + 60, 'VIVE FUERA', { size: 36, ls: 4, color: '#fff' });
  label(cx + 230, cy + 320, '42 % RESIDENTES', { size: 32, ls: 2, color: 'rgba(255,255,255,0.75)', a: k });
  const c2 = rel('s13', 2);
  if (lt > c2) { box(200, 1215, 680, 110, RED); label(540, 1270, 'CIFRA POR PERSONA INFLADA', { size: 46, ls: 2, color: '#ff8a80', a: eo((lt - c2) / 0.3) }); }
  rotulo(lt, [{ at: 0.05, text: '6 DE CADA 10', color: GOLD, size: 62 }, { at: 0.3, text: 'VIVEN FUERA', size: 56 }, { at: rel('s13', 1), text: 'NO CUENTAN COMO HABITANTES', size: 46 }]);
};

S.s14 = (t, lt, d) => {
  bg('rgba(22,20,14,1)');
  const c1 = rel('s14', 1);
  const k = eio(prog(lt, c1 - 0.5, d - 0.3)); const tilt = 0.22 * k;
  const cx = 540, cy = 620;
  ctx.save(); ctx.strokeStyle = GOLD; ctx.fillStyle = GOLD; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 1010); ctx.stroke(); ctx.fillRect(cx - 150, 1000, 300, 24);
  const L = 330; const pl = [cx - Math.cos(tilt) * L, cy - Math.sin(tilt) * L], pr = [cx + Math.cos(tilt) * L, cy + Math.sin(tilt) * L];
  ctx.beginPath(); ctx.moveTo(...pl); ctx.lineTo(...pr); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 18, 0, 7); ctx.fill();
  [pl, pr].forEach(q => { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - 90, q[1] + 180); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 90, q[1] + 180); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(q[0] - 110, q[1] + 180); ctx.lineTo(q[0] + 110, q[1] + 180); ctx.stroke(); });
  ctx.restore();
  // coins stack on right plate
  const n = Math.floor(22 * k);
  for (let i = 0; i < n; i++) { const x = pr[0] + ((i * 37) % 3 - 1) * 4, y = pr[1] + 170 - i * 16; ctx.fillStyle = i % 2 ? '#c9a43a' : '#e2c25e'; ctx.beginPath(); ctx.ellipse(x, y, 80, 18, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#7a6018'; ctx.lineWidth = 2; ctx.stroke(); }
  label(pl[0], pl[1] + 240, 'DEUDA ≈ 0', { size: 48, color: '#fff' });
  label(pr[0], pr[1] + 240, 'PATRIMONIO', { size: 40, color: GOLD });
  if (lt > c1) { box(170, 1080, 740, 150); label(540, 1138, '247.000 CHF', { size: 82, color: GOLD, a: eo((lt - c1 - 0.8) / 0.3) }); label(540, 1202, 'POR HABITANTE (SECTOR PÚBLICO)', { size: 26, ls: 3, color: '#fff', a: eo((lt - c1 - 0.8) / 0.3) }); }
  rotulo(lt, [{ at: 0.05, text: 'CUENTAS DE ENVIDIA', color: GOLD, size: 60 }]);
};

S.s15 = (t, lt, d) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0f05'); g.addColorStop(0.45, '#7a4512'); g.addColorStop(0.6, '#d48a2c'); g.addColorStop(1, '#0a0604');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const z = lerp(1.12, 1, eio(lt / d));
  ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
  glowDot(540, 1060, 90, '255,200,120', 0.6);
  mountains(1060, '#3a1f0b', 5, 300); mountains(1180, '#1f1007', 6, 200);
  // cliff + castle
  ctx.fillStyle = '#120a05'; ctx.beginPath(); ctx.moveTo(150, H); ctx.lineTo(250, 1150); ctx.lineTo(560, 1120); ctx.lineTo(650, 1250); ctx.lineTo(700, H); ctx.fill();
  ctx.fillRect(300, 1000, 230, 130); ctx.fillRect(330, 900, 90, 110); ctx.fillRect(440, 950, 80, 60);
  for (let i = 0; i < 6; i++) ctx.fillRect(300 + i * 40, 985, 22, 18);
  ctx.beginPath(); ctx.moveTo(325, 900); ctx.lineTo(375, 840); ctx.lineTo(425, 900); ctx.fill();
  [[350, 1040], [400, 1050], [470, 1035], [360, 950]].forEach(([x, y]) => { ctx.fillStyle = 'rgba(255,200,110,0.9)'; ctx.fillRect(x, y, 12, 16); });
  // town lights
  ctx.fillStyle = '#0a0604'; ctx.fillRect(0, 1300, W, 620);
  const r = rng(21); for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(255,${180 + r() * 50},100,${0.5 + r() * 0.5})`; ctx.fillRect(r() * W, 1320 + r() * 300, 5, 5); }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 380, W, 380);
  label(540, 480, '¿TE IRÍAS', { size: 140, color: '#fff', a: eo(lt / 0.3) });
  label(540, 640, 'A VIVIR ALLÍ?', { size: 140, color: GOLD, a: eo((lt - 0.15) / 0.3) });
  label(540, 1470, 'Fuentes: Oficina de Estadística de Liechtenstein, Gobierno de Liechtenstein y Banco Mundial (2023-2024)', { size: 20, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.6)' });
};
S.logo = (t, lt, d) => {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const k = eo(lt / 0.3);
  ctx.save(); ctx.globalAlpha = k; ctx.font = '700 200px Osw'; ctx.letterSpacing = '30px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = GOLD; ctx.shadowBlur = 40 * k; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 555, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = k * 0.8; ctx.fillStyle = GOLD; ctx.fillRect(390, 1040, 300, 3); ctx.restore();
};

const COUNT = { s07: 1, s08: 2, s09: 3, s10: 4, s11: 4 };
const FIRSTCARD = { 1: 'n1', 2: 'n2', 3: 'n3', 4: 'n4' };
window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = 'logo', st = LOGO, en = END;
  if (t < LOGO) for (const k of order) if (t >= SC[k].start && t < SC[k].end + 0.15) { key = k; st = SC[k].start; en = SC[k].end + 0.15; }
  if (t < LOGO && t >= SC[order[order.length - 1]].start) { key = order[order.length - 1]; st = SC[key].start; en = LOGO; }
  const lt = t - st, d = en - st;
  ctx.save();
  if (key[0] === 's' && lt < 0.3) { const z = lerp(1.08, 1, eo(lt / 0.3)); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960); }
  S[key](t, lt, d);
  ctx.restore();
  if (COUNT[key]) { const n = COUNT[key]; counter(n, t, SC[FIRSTCARD[n]].end + 0.15); }
  if (key !== 'logo' && key !== 's15') subtitles(t);
  if (key[0] === 's' && lt < 0.12) { ctx.fillStyle = `rgba(0,0,0,${1 - lt / 0.12})`; ctx.fillRect(0, 0, W, H); }
  finish(t);
  return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
