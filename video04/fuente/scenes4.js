// ---------- Vídeo 04 · ¿Y si la IA hiciera tu trabajo mañana? ----------
const FL = {};
window.READY = Promise.all(['us', 'es'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#B03A2E';
const WT = TL.map(s => {
  const toks = s.d.split(/\s+/).map(w => w.replace(/^\*/, ''));
  const wts = toks.map(w => (SPOKEN[w] || w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0); let acc = 0;
  return toks.map((w, i) => { const t = s.t0 + (s.t1 - s.t0) * acc / tot; acc += wts[i]; return { w, t }; });
});
const wordT = (i, prefix) => (WT[i].find(o => o.w.startsWith(prefix)) || WT[i][0]).t;
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function panelBox(y, h, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(8,8,8,0.84)'; ctx.fillRect(40, y, 1000, h);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; ctx.strokeRect(40, y, 1000, h);
  ctx.fillStyle = GOLD; ctx.fillRect(40, y, 8, h); ctx.restore();
}
function src(txt, y = 628) { label(1030, y, txt, { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)', align: 'right' }); }
function flag(code, x, y, w, k = 1) {
  const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5); const s = lerp(1.3, 1, eo(k));
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.drawImage(im, -w / 2, -h / 2, w, h);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function check(x, y, s, col, lw = 6) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.3, y + s * 0.7); ctx.lineTo(x + s, y - s * 0.7); ctx.stroke(); ctx.restore(); }
// typed text lines on a screen
function typing(x, y, w, h, t, speed = 40, seed = 1, a = 1) {
  const lh = Math.max(10, h / 10), n = Math.floor(h / lh) - 1; const per = [];
  let total = 0; for (let i = 0; i < 400; i++) { const lw = (0.35 + 0.6 * hash(seed * 31 + i)) * w; per.push(lw); total += lw; }
  let typed = (t * speed * w / 30) % (total);
  const lines = []; let k = 0; while (typed > 0) { const l = Math.min(per[k], typed); lines.push([l, per[k]]); typed -= per[k]; k++; }
  const vis = lines.slice(-n);
  ctx.save(); ctx.globalAlpha = a;
  vis.forEach(([l], i) => { ctx.fillStyle = `rgba(${GOLD_RGB},${i === vis.length - 1 ? 0.95 : 0.55})`; ctx.fillRect(x, y + i * lh, l, lh * 0.45); });
  if (vis.length && Math.floor(t * 3) % 2 === 0) { const [l] = vis[vis.length - 1]; ctx.fillStyle = '#fff'; ctx.fillRect(x + l + 4, y + (vis.length - 1) * lh - 2, lh * 0.4, lh * 0.6); }
  ctx.restore();
}

// ---------- the desk (hook and closing) ----------
function desk(t, warm, person, zoom) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, warm ? '#1d150b' : '#05060a'); g.addColorStop(1, warm ? '#0c0905' : '#020203');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.translate(540, 900); ctx.scale(zoom, zoom); ctx.translate(-540, -900);
  if (warm) { // daylight window on the left
    ctx.save(); ctx.fillStyle = 'rgba(255,214,140,0.07)'; ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(260, 340); ctx.lineTo(260, 900); ctx.lineTo(0, 960); ctx.fill();
    const lg = ctx.createLinearGradient(0, 0, 900, 900); lg.addColorStop(0, 'rgba(255,200,120,0.16)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  // light from the screen
  const lg = ctx.createRadialGradient(540, 870, 60, 540, 900, 760);
  lg.addColorStop(0, `rgba(${GOLD_RGB},0.30)`); lg.addColorStop(1, `rgba(${GOLD_RGB},0)`); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  // floor line
  ctx.fillStyle = warm ? '#120d07' : '#060606'; ctx.fillRect(0, 1260, W, H);
  // desk
  ctx.fillStyle = warm ? '#2a2015' : '#141210'; ctx.beginPath(); ctx.moveTo(170, 1110); ctx.lineTo(910, 1110); ctx.lineTo(990, 1190); ctx.lineTo(90, 1190); ctx.fill();
  ctx.fillStyle = warm ? '#1b140c' : '#0b0a09'; ctx.fillRect(90, 1190, 900, 40); ctx.fillRect(120, 1230, 26, 280); ctx.fillRect(934, 1230, 26, 280);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.35)`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(170, 1110); ctx.lineTo(910, 1110); ctx.stroke();
  // monitor
  ctx.fillStyle = '#050505'; ctx.fillRect(520, 1040, 40, 75); ctx.fillRect(460, 1104, 160, 12);
  ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 90; ctx.fillStyle = '#030303'; ctx.fillRect(270, 690, 540, 360); ctx.restore();
  const sg = ctx.createLinearGradient(0, 705, 0, 1035); sg.addColorStop(0, '#2a2208'); sg.addColorStop(1, '#120e04');
  ctx.fillStyle = sg; ctx.fillRect(285, 705, 510, 330);
  typing(310, 730, 460, 290, t, 34, warm ? 7 : 3);
  // keyboard with keys pressing by themselves
  ctx.fillStyle = '#0a0a0a'; ctx.fillRect(390, 1128, 300, 40);
  const f = Math.floor(t * 14);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 15; c++) {
    const on = !person && (hash(f * 7 + r * 15 + c) > 0.93);
    ctx.fillStyle = on ? GOLD : '#1c1c1c'; ctx.fillRect(396 + c * 19.5, 1132 + r * 12, 15, 9);
  }
  // chair (and person, seen from behind)
  if (person) {
    const lean = eo(person) * 18;
    ctx.save(); ctx.translate(0, -lean);
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(540, 1250, 210, 120, 0, Math.PI, 0); ctx.fill(); // shoulders
    ctx.fillRect(330, 1250, 420, 200);
    ctx.beginPath(); ctx.ellipse(540, 1095, 78, 92, 0, 0, 7); ctx.fill(); // head
    ctx.fillRect(505, 1150, 70, 60);
    ctx.strokeStyle = `rgba(${GOLD_RGB},0.75)`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540, 1095, 78, 92, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(540, 1250, 210, 120, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.restore();
  }
  ctx.save(); ctx.fillStyle = '#0b0b0b'; rr(390, 1250 + (person ? 60 : 0), 300, 260, 40); ctx.fill();
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.45)`; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#0b0b0b'; ctx.fillRect(525, 1510, 30, 120); ctx.fillRect(420, 1620, 240, 18);
  ctx.restore();
}

const S = {};
S.hook = (t, lt, d) => {
  desk(t, 0, 0, 1 + 0.12 * eo(lt / 3));
  const k = eo((lt - 0.1) / 0.35);
  panelBox(250, 260, k);
  label(540, 330, '¿Y SI LA IA HICIERA', { size: 78, color: '#fff', a: k });
  label(540, 435, 'TU TRABAJO MAÑANA?', { size: 92, color: GOLD, a: eo((t - wordT(0, 'tu')) / 0.25) });
};

S.alarm = (t, lt, d) => {
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0d1a2c'); g.addColorStop(1, '#04070d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // dawn light from a window
  ctx.save(); ctx.fillStyle = 'rgba(120,160,220,0.08)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(700, 0); ctx.lineTo(260, H); ctx.lineTo(0, H); ctx.fill(); ctx.restore();
  // nightstand surface
  ctx.fillStyle = '#17110b'; rr(120, 560, 840, 900, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 3; ctx.stroke();
  const off = TL[2].t0 + 0.2; const ringing = t < off;
  const sh = ringing ? Math.sin(t * 70) * 6 : 0;
  ctx.save(); ctx.translate(540 + sh, 1000); ctx.rotate(-0.06 + (ringing ? Math.sin(t * 55) * 0.015 : 0));
  if (ringing) for (let i = 0; i < 3; i++) { const ph = ((t * 1.4) + i / 3) % 1; ctx.strokeStyle = `rgba(${GOLD_RGB},${(1 - ph) * 0.6})`; ctx.lineWidth = 4; rr(-170 - ph * 140, -320 - ph * 140, 340 + ph * 280, 640 + ph * 280, 50 + ph * 40); ctx.stroke(); }
  ctx.save(); ctx.shadowColor = ringing ? GOLD : 'rgba(0,0,0,0)'; ctx.shadowBlur = 60; ctx.fillStyle = '#050505'; rr(-170, -320, 340, 640, 44); ctx.fill(); ctx.restore();
  ctx.fillStyle = ringing ? '#1f1806' : '#0c0c0c'; rr(-155, -300, 310, 600, 32); ctx.fill();
  if (ringing) {
    label(0, -150, '07:00', { size: 120, color: '#fff' });
    label(0, -60, 'ALARMA', { size: 34, color: GOLD, ls: 6 });
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, 190, 55, 0, 7); ctx.fill();
    // bell
    ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.moveTo(-22, 205); ctx.quadraticCurveTo(-22, 160, 0, 160); ctx.quadraticCurveTo(22, 160, 22, 205); ctx.closePath(); ctx.fill(); ctx.fillRect(-28, 203, 56, 6);
  } else {
    const k = eo((t - off) / 0.35);
    label(0, -150, '07:01', { size: 120, color: 'rgba(255,255,255,0.35)' });
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, lerp(-40, 0, k));
    ctx.fillStyle = 'rgba(40,34,20,0.95)'; rr(-140, -20, 280, 170, 22); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.stroke();
    label(-120, 20, 'TRABAJO', { size: 28, color: GOLD, align: 'left', ls: 3 });
    label(-120, 70, 'Ya está hecho', { size: 34, color: '#fff', align: 'left', font: 'Inter', w: 700 });
    label(-120, 115, 'No hace falta que vayas', { size: 22, color: 'rgba(255,255,255,0.7)', align: 'left', font: 'Inter', w: 600 });
    check(100, 30, 16, GOLD, 5); ctx.restore();
  }
  ctx.restore();
};

S.office = (t, lt, d) => {
  ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, W, H);
  const pan = lt * 45;
  const rows = [{ y: 720, s: 0.45 }, { y: 920, s: 0.7 }, { y: 1200, s: 1.05 }];
  rows.forEach((r, ri) => {
    const sp = 520 * r.s; const n = 6;
    for (let i = -1; i < n; i++) {
      const x = i * sp + ((-pan * r.s) % sp) + (ri % 2) * sp / 2;
      ctx.save(); ctx.translate(x, r.y); ctx.scale(r.s, r.s);
      const lg = ctx.createRadialGradient(0, -120, 20, 0, -100, 380); lg.addColorStop(0, `rgba(${GOLD_RGB},0.25)`); lg.addColorStop(1, `rgba(${GOLD_RGB},0)`); ctx.fillStyle = lg; ctx.fillRect(-400, -500, 800, 800);
      ctx.fillStyle = '#121010'; ctx.fillRect(-230, 0, 460, 30); ctx.fillRect(-215, 30, 18, 150); ctx.fillRect(197, 30, 18, 150);
      ctx.fillStyle = '#030303'; ctx.fillRect(-160, -230, 320, 205); ctx.fillRect(-12, -25, 24, 25);
      ctx.fillStyle = '#21190a'; ctx.fillRect(-150, -220, 300, 185);
      typing(-135, -205, 270, 160, t + i * 1.7 + ri, 30, i * 3 + ri * 11 + 5);
      ctx.fillStyle = '#0c0c0c'; rr(-75, 50, 150, 170, 26); ctx.fill(); ctx.strokeStyle = `rgba(${GOLD_RGB},0.25)`; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
  });
  const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,0.8)'); gr.addColorStop(0.3, 'rgba(0,0,0,0)'); gr.addColorStop(0.72, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  // stamps
  const s1 = wordT(4, 'descansos'), s2 = wordT(4, 'nómina');
  const stamp = (y, txt, ts) => { if (t < ts) return; const k = eo((t - ts) / 0.18); ctx.save(); ctx.translate(540, y); ctx.rotate(-0.05); ctx.scale(lerp(1.6, 1, k), lerp(1.6, 1, k)); ctx.globalAlpha = k;
    ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.strokeRect(-330, -62, 660, 124); label(0, 4, txt, { size: 88, color: GOLD, ls: 4 }); ctx.restore(); };
  if (t < s1) { const kp = eo((t - wordT(3, 'programa')) / 0.25); panelBox(250, 200, kp); label(540, 350, 'UN PROGRAMA, 24/7', { size: 82, color: '#fff', a: kp }); }
  stamp(330, 'SIN DESCANSOS', s1); stamp(490, 'SIN NÓMINA', s2);
};

// ---------- globe ----------
const ADV = new Set(['USA', 'CAN', 'GBR', 'IRL', 'FRA', 'DEU', 'ITA', 'ESP', 'PRT', 'NLD', 'BEL', 'LUX', 'AUT', 'CHE', 'NOR', 'SWE', 'FIN', 'DNK', 'ISL', 'JPN', 'KOR', 'AUS', 'NZL', 'ISR', 'SGP', 'TWN', 'CZE', 'SVK', 'SVN', 'EST', 'LVA', 'LTU', 'GRC', 'CYP', 'MLT', 'HRV', 'AND', 'SMR', 'HKG', 'PRI']);
S.globe = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.03);
  const t40 = wordT(6, '40%'), tAdv = TL[7].t0, tEs = wordT(7, 'española'), t60 = wordT(7, '60%.');
  const kz = eio((t - tAdv) / 1.4);
  const rot = [lerp(-20 + (t - SC.globe.start) * 14, 4, kz), lerp(-15, -38, kz)];
  const R = lerp(400, 620, kz);
  const p = d3.geoOrthographic().scale(R).translate([540, 1020]).rotate(rot).clipAngle(90);
  const path = d3.geoPath(p, ctx);
  ctx.save(); ctx.beginPath(); path({ type: 'Sphere' }); const sg = ctx.createRadialGradient(470, 900, 50, 540, 1020, R); sg.addColorStop(0, '#16140f'); sg.addColorStop(1, '#070707'); ctx.fillStyle = sg; ctx.fill(); ctx.clip();
  ctx.beginPath(); path(GRAT5); ctx.strokeStyle = `rgba(${GOLD_RGB},0.06)`; ctx.lineWidth = 1; ctx.stroke();
  const k40 = eo((t - t40) / 1.0);
  for (const f of FEATS) {
    const a3 = f.properties.a3; ctx.beginPath(); path(f);
    ctx.fillStyle = '#1d1d1d'; ctx.fill();
    // 40%: a share of countries lights up (illustrative), then advanced economies
    const h = hash(a3.charCodeAt(0) * 7 + a3.charCodeAt(1) * 13 + a3.charCodeAt(2));
    let a = 0;
    if (t < tAdv) a = h < 0.42 * k40 ? 0.55 : 0;
    else a = ADV.has(a3) ? 0.6 * eo((t - tAdv) / 0.5) : (h < 0.42 ? 0.55 * (1 - eo((t - tAdv) / 0.5)) : 0);
    if (a3 === 'ESP' && t > tEs) a = 1;
    if (a > 0) { ctx.save(); ctx.fillStyle = `rgba(212,160,23,${a})`; if (a3 === 'ESP' && t > tEs) { ctx.shadowColor = GOLD; ctx.shadowBlur = 30; } ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = a3 === 'ESP' && t > tEs ? '#fff3c4' : 'rgba(255,255,255,0.22)'; ctx.lineWidth = a3 === 'ESP' && t > tEs ? 2.5 : 0.8; ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.beginPath(); path({ type: 'Sphere' }); ctx.strokeStyle = `rgba(${GOLD_RGB},0.5)`; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // gauge ring
  const val = t < tAdv ? 40 * eio((t - t40) / 1.0) : lerp(40, 60, eio((t - t60) / 0.8));
  if (t > t40) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(540, 1020, R + 30, 0, 7); ctx.stroke();
    ctx.strokeStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(540, 1020, R + 30, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * val / 100); ctx.stroke(); ctx.restore(); }
  // panel
  panelBox(240, 360);
  if (t < t40 - 0.1) {
    label(540, 380, '¿CIENCIA FICCIÓN?', { size: 90, color: '#fff', a: eo(lt / 0.3) });
    label(540, 480, 'NO TANTO', { size: 70, color: GOLD, a: eo((t - wordT(5, 'pero')) / 0.3) });
  } else {
    const adv = t > t60 - 0.1;
    const big = (adv ? '~' : '') + Math.round(val) + '%';
    if (t > tEs) flag('es', 80, 300, 200, eo((t - tEs) / 0.3));
    const tx = t > tEs ? 330 : 80;
    label(tx, 360, big, { size: 150, color: GOLD, align: 'left' });
    label(tx, 485, !adv ? 'DE LOS EMPLEOS DEL MUNDO' : 'EN ECONOMÍAS AVANZADAS', { size: 46, color: '#fff', align: 'left' });
    label(tx, 545, !adv ? 'EXPUESTOS A LA IA' : (t > tEs ? 'COMO ESPAÑA' : 'EXPUESTOS A LA IA'), { size: 40, color: GOLD, align: 'left', ls: 2 });
    src('Fuente: FMI, enero 2024');
  }
};

// ---------- jobs ----------
function icon(kind, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  if (kind === 0) { // folder
    ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(-15, -30); ctx.lineTo(-5, -20); ctx.lineTo(50, -20); ctx.lineTo(50, 38); ctx.lineTo(-50, 38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-50, -8, 100, 4);
  } else if (kind === 1) { // cash register
    ctx.fillRect(-50, 0, 100, 40); ctx.fillRect(-30, -40, 60, 34); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-22, -32, 44, 16);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ctx.fillRect(-38 + i * 28, 6 + j * 15, 18, 9);
  } else { // agenda
    ctx.fillRect(-36, -45, 72, 90); ctx.fillStyle = 'rgba(0,0,0,0.45)';
    for (let i = 0; i < 4; i++) ctx.fillRect(-22, -28 + i * 17, 44, 6);
    ctx.fillStyle = col; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-42, -32 + i * 20, 6, 0, 7); ctx.fill(); }
  }
  ctx.restore();
}
S.jobs = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035);
  const tOf = wordT(8, 'oficina'), tMas = wordT(10, 'más');
  panelBox(240, 260, eo((t - tOf) / 0.3));
  label(540, 330, 'TRABAJOS DE OFICINA', { size: 76, color: '#fff', a: eo((t - tOf) / 0.3) });
  label(540, 430, 'LOS MÁS EXPUESTOS', { size: 68, color: GOLD, a: eo((t - tMas) / 0.3) });
  if (t > tMas) src('Fuentes: OIT y Foro Económico Mundial, 2025', 530);
  const names = ['ADMINISTRATIVOS', 'CAJEROS', 'SECRETARIOS'], tw = [wordT(9, 'Administrativos'), wordT(9, 'Cajeros'), wordT(9, 'Secretarios')];
  names.forEach((n, i) => {
    const y = 760 + i * 210; const on = t > tw[i]; const k = eo((t - tw[i]) / 0.25);
    const appear = eo((lt - 0.2 - i * 0.12) / 0.4);
    ctx.save(); ctx.globalAlpha = appear;
    ctx.fillStyle = on ? 'rgba(212,175,55,0.12)' : 'rgba(255,255,255,0.03)'; ctx.fillRect(90, y - 85, 900, 170);
    ctx.strokeStyle = on ? GOLD : 'rgba(255,255,255,0.15)'; ctx.lineWidth = on ? 3 : 2; ctx.strokeRect(90, y - 85, 900, 170);
    ctx.save(); if (on) { ctx.shadowColor = GOLD; ctx.shadowBlur = 30 * k; } icon(i, 210, y, 120 * (on ? lerp(1.25, 1, k) : 1), on ? GOLD : '#3a3a3a'); ctx.restore();
    label(320, y + 2, n, { size: 64, color: on ? '#fff' : '#555', align: 'left' });
    ctx.restore();
  });
};

// ---------- chart (Stanford) ----------
S.chart = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035);
  const tUS = wordT(11, 'Estados'), tJ = wordT(11, '22'), t11 = wordT(11, '11%'), tGPT = wordT(11, 'ChatGPT.'), tUp = wordT(12, 'subido'), t10 = wordT(12, '10%.');
  panelBox(240, 300, eo(lt / 0.3));
  label(80, 310, 'Y ALGO YA SE NOTA', { size: 64, color: '#fff', align: 'left', a: eo(lt / 0.3) });
  if (t > tUS) { flag('us', 80, 380, 150, eo((t - tUS) / 0.3)); label(260, 420, 'EE. UU.', { size: 56, color: GOLD, align: 'left', a: eo((t - tUS) / 0.3) }); }
  if (t > tJ) label(260, 480, 'EMPLEO DE JÓVENES DE 22–25 AÑOS', { size: 34, color: '#fff', align: 'left', a: eo((t - tJ) / 0.3) });
  src('Fuente: Stanford Digital Economy Lab, agosto 2026', 568);
  // axes
  const X0 = 150, X1 = 820, Y = v => 1000 - (v - 100) * 22;
  const ka = eo((lt - 0.4) / 0.5);
  ctx.save(); ctx.globalAlpha = ka; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
  ctx.setLineDash([8, 10]); ctx.beginPath(); ctx.moveTo(X0, Y(100)); ctx.lineTo(X1 + 40, Y(100)); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(X0, Y(117)); ctx.lineTo(X0, Y(84)); ctx.stroke(); ctx.restore();
  label(X0, Y(84) + 40, 'NOV 2022', { size: 28, color: 'rgba(255,255,255,0.6)', a: ka });
  label(X1, Y(84) + 40, 'JUN 2026', { size: 28, color: 'rgba(255,255,255,0.6)', a: ka });
  if (t > tGPT - 0.2) label(X0 + 10, Y(117) - 20, 'LLEGA CHATGPT', { size: 28, color: GOLD, align: 'left', a: eo((t - tGPT + 0.2) / 0.3) });
  const line = (end, k, col, glow) => {
    if (k <= 0) return [X0, Y(100)];
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
    ctx.beginPath(); let last; const N = 60;
    for (let i = 0; i <= N * k; i++) { const u = i / N; const v = 100 + (end - 100) * (u * u * (3 - 2 * u)) + Math.sin(u * 19 + end) * 0.5 * Math.sin(u * Math.PI); const x = lerp(X0, X1, u), y = Y(v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); last = [x, y]; }
    ctx.stroke(); ctx.restore(); return last;
  };
  const kd = eio((t - (t11 - 1.2)) / 1.3), ku = eio((t - TL[12].t0) / 1.2);
  const pd = line(89, kd, '#8a8a8a', false), pu = line(110, ku, GOLD, true);
  if (kd > 0) { ctx.fillStyle = '#8a8a8a'; ctx.beginPath(); ctx.arc(pd[0], pd[1], 12, 0, 7); ctx.fill(); }
  if (ku > 0) { ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(pu[0], pu[1], 12, 0, 7); ctx.fill(); }
  if (kd >= 1) { label(X1 + 40, Y(89) + 2, '−11%', { size: 72, color: '#ff8a7a', align: 'left' }); label(X0 + 20, Y(89) + 70, 'PUESTOS MÁS EXPUESTOS', { size: 32, color: '#aaa', align: 'left' }); }
  if (t > t10 - 0.3) { label(X1 + 40, Y(110) + 2, '+10%', { size: 72, color: GOLD, align: 'left', a: eo((t - t10 + 0.3) / 0.3) }); label(X0 + 20, Y(110) - 60, 'PUESTOS MENOS EXPUESTOS', { size: 32, color: GOLD, align: 'left', a: eo((t - t10 + 0.3) / 0.3) }); }
};

S.giro = (t, lt, d) => {
  ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.04);
  const k = eo((lt - 0.1) / 0.3), k2 = eo((t - wordT(13, 'giro.')) / 0.25);
  ctx.save(); ctx.translate(540, 860); const s = lerp(1.4, 1, k); ctx.scale(s, s);
  label(0, -90, 'PERO AQUÍ VIENE', { size: 90, color: '#fff', a: k });
  ctx.save(); ctx.scale(lerp(1.5, 1, k2), lerp(1.5, 1, k2)); label(0, 60, 'EL GIRO', { size: 190, color: GOLD, a: k2 }); ctx.restore();
  ctx.restore();
};

// ---------- tasks ----------
const TILES = [
  { n: 'CORREOS', ai: 1 }, { n: 'DECISIONES', ai: 0 },
  { n: 'TRATO CON PERSONAS', ai: 0 }, { n: 'INFORMES', ai: 1 },
  { n: 'DATOS', ai: 1 }, { n: 'REUNIONES', ai: 0 }];
S.tasks = (t, lt, d) => {
  const tT = wordT(14, 'tareas.'), tSplit = TL[15].t0, tTr = wordT(16, 'transforme.');
  const warm = eo((t - tSplit) / 1.5);
  ctx.fillStyle = `rgb(${lerp(6, 18, warm)},${lerp(10, 13, warm)},${lerp(20, 8, warm)})`; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035);
  const ks = eio((t - tT) / 0.6), km = eio((t - tSplit) / 1.2);
  // whole job card
  const cardA = 1 - ks;
  // destinations
  const pers = [250, 1240], core = [830, 1240];
  // person (left) and AI core (right) appear on split
  if (km > 0) {
    ctx.save(); ctx.globalAlpha = km;
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(pers[0], pers[1] + 40, 120, 70, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(pers[0] - 120, pers[1] + 40, 240, 40);
    ctx.beginPath(); ctx.ellipse(pers[0], pers[1] - 50, 48, 56, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = `rgba(${GOLD_RGB},0.8)`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(pers[0], pers[1] - 50, 48, 56, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(pers[0], pers[1] + 40, 120, 70, 0, Math.PI, 0); ctx.stroke();
    label(pers[0], pers[1] + 115, 'TÚ', { size: 44, color: '#fff' });
    const pul = 1 + 0.06 * Math.sin(t * 5);
    const cg = ctx.createRadialGradient(core[0], core[1], 5, core[0], core[1], 140 * pul); cg.addColorStop(0, 'rgba(255,240,190,1)'); cg.addColorStop(0.35, `rgba(${GOLD_RGB},0.8)`); cg.addColorStop(1, `rgba(${GOLD_RGB},0)`);
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(core[0], core[1], 140 * pul, 0, 7); ctx.fill();
    label(core[0], core[1] + 4, 'IA', { size: 70, color: '#0A0A0A' });
    ctx.restore();
  }
  if (cardA > 0.01) { ctx.save(); ctx.globalAlpha = cardA; ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.strokeRect(120, 660, 840, 560); label(540, 625, 'TU TRABAJO', { size: 52, color: GOLD }); ctx.restore(); }
  TILES.forEach((tl, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const gap = lerp(0, 1, ks);
    const x0 = 150 + col * 400 + (col ? 1 : -1) * gap * 20, y0 = 690 + row * 175 + (row - 1) * gap * 18, w0 = 380;
    const side = tl.ai ? 1 : 0; const order = TILES.filter(q => q.ai === tl.ai).indexOf(tl);
    const x1 = side ? 600 : 60, y1 = 700 + order * 140, w1 = 420;
    const x = lerp(x0, x1, km), y = lerp(y0, y1, km), w = lerp(w0, w1, km), h = lerp(150, 110, km);
    const ai = tl.ai && km > 0.5;
    ctx.save(); ctx.fillStyle = ai ? 'rgba(212,175,55,0.15)' : 'rgba(255,255,255,0.06)'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = ai ? GOLD : (km > 0.5 ? '#fff' : 'rgba(255,255,255,0.4)'); ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.restore();
    label(x + w / 2, y + h / 2 + 2, tl.n, { size: tl.n.length > 12 ? 36 : 44, color: ai ? GOLD : '#fff' });
  });
  panelBox(240, 280, 1);
  if (t < tSplit) { label(540, 330, 'LA IA NO HACE TRABAJOS', { size: 64, color: '#fff' }); label(540, 430, 'HACE TAREAS', { size: 86, color: GOLD, a: eo((t - tT) / 0.3) }); }
  else if (t < tTr - 0.2) { label(540, 330, 'LO MÁS PROBABLE (OIT):', { size: 58, color: '#fff' }); label(540, 430, 'NO DESAPARECE', { size: 86, color: GOLD, a: eo((t - wordT(15, 'desaparezca.')) / 0.3) }); }
  else { label(540, 330, 'SE TRANSFORMA', { size: 96, color: GOLD }); label(540, 440, 'NO TE QUITA EL TRABAJO · TE QUITA TAREAS', { size: 38, color: '#fff' }); }
  src('Fuente: OIT y NASK, mayo 2025', 552);
};

// ---------- balance ----------
S.scale = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035);
  const t92 = wordT(17, '92'), t170 = wordT(18, '170');
  panelBox(240, 300, eo(lt / 0.3));
  label(540, 320, 'HASTA ' + (t > wordT(17, '2030,') - 0.1 ? '2030' : '…'), { size: 84, color: '#fff' });
  if (t > t170 + 0.8) label(540, 440, 'SALDO: +78 MILLONES', { size: 64, color: GOLD, a: eo((t - t170 - 0.8) / 0.3) });
  else label(540, 440, 'EMPLEOS EN EL MUNDO', { size: 56, color: GOLD });
  src('Fuente: Foro Económico Mundial, Future of Jobs 2025', 565);
  // tilt: level -> left down (92) -> right down (170)
  let ang = 0;
  if (t > t92) ang = -0.10 * eo((t - t92) / 0.5);
  if (t > t170) { const u = t - t170; ang = lerp(-0.10, 0.17, eo(u / 0.5)) + 0.03 * Math.exp(-u * 3) * Math.sin(u * 14); }
  const cx = 540, cy = 860, L = 320;
  ctx.save(); ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 70, 1380); ctx.lineTo(cx + 70, 1380); ctx.fill();
  ctx.fillStyle = GOLD; ctx.fillRect(cx - 160, 1375, 320, 16); ctx.beginPath(); ctx.arc(cx, cy, 16, 0, 7); ctx.fill(); ctx.restore();
  const ends = [-1, 1].map(s => [cx + s * L * Math.cos(ang), cy + s * L * Math.sin(ang)]);
  ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...ends[0]); ctx.lineTo(...ends[1]); ctx.stroke(); ctx.restore();
  const pan = (p, k, txt, sub, col, size) => {
    const [x, y] = p; const py = y + 230;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 150, py); ctx.moveTo(x, y); ctx.lineTo(x + 150, py); ctx.stroke();
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(x - 170, py); ctx.lineTo(x + 170, py); ctx.lineTo(x + 120, py + 40); ctx.lineTo(x - 120, py + 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
    if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); const dy = lerp(-120, 0, eo(k));
      const bh = size; ctx.fillStyle = col === GOLD ? 'rgba(212,175,55,0.9)' : 'rgba(150,150,150,0.85)'; ctx.fillRect(x - 120, py - bh + dy, 240, bh);
      label(x, py - bh / 2 + dy, txt, { size: 66, color: '#0A0A0A' }); ctx.restore();
      label(x, py + 85, sub, { size: 36, color: col === GOLD ? GOLD : '#bbb', a: k }); }
  };
  pan(ends[0], (t - t92) / 0.4, '−92 M', 'DESTRUIDOS', '#9a9a9a', 120);
  pan(ends[1], (t - t170) / 0.4, '+170 M', 'CREADOS', GOLD, 190);
};

S.desk = (t, lt, d) => {
  desk(t, 1, eo(lt / 0.8), 1.12 - 0.08 * eio(lt / 1.2));
  const tq = TL[20].t0;
  if (t < tq) { panelBox(250, 230, eo(lt / 0.3)); label(540, 320, 'LA PREGUNTA NO ES', { size: 62, color: '#fff' }); label(540, 410, 'SI LO PIERDES', { size: 86, color: GOLD, a: eo((t - wordT(19, 'pierdes.')) / 0.3) }); }
  else { const k = eo((t - tq) / 0.3); panelBox(250, 260, k); label(540, 330, '¿QUÉ SABES HACER', { size: 80, color: '#fff', a: k }); label(540, 440, 'TÚ QUE ELLA NO?', { size: 100, color: GOLD, a: eo((t - wordT(20, 'tú')) / 0.3) }); }
};

const PROF = ['Enfermera', 'Programador', 'Camarero', 'Profesora', 'Abogado', 'Contable', 'Diseñadora', 'Electricista', 'Traductora', 'Médico'];
S.comments = (t, lt, d) => {
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.03);
  panelBox(240, 250, eo(lt / 0.3));
  label(540, 320, 'ESCRIBE TU', { size: 80, color: '#fff' });
  label(510, 420, 'PROFESIÓN', { size: 100, color: GOLD });
  // arrow down
  const bob = Math.sin(t * 8) * 8; ctx.save(); ctx.fillStyle = GOLD; ctx.translate(800, 420 + bob); ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(26, -30); ctx.lineTo(26, 0); ctx.lineTo(44, 0); ctx.lineTo(0, 44); ctx.lineTo(-44, 0); ctx.lineTo(-26, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  // comment list
  ctx.save(); ctx.fillStyle = '#141414'; rr(80, 560, 920, 830, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  label(130, 615, 'Comentarios', { size: 34, color: '#fff', font: 'Inter', w: 800, align: 'left' });
  ctx.save(); rr(80, 650, 920, 740, 0); ctx.clip();
  const step = 0.42, n = Math.min(PROF.length, Math.floor(Math.max(0, lt - 0.3) / step) + 1);
  const scroll = Math.max(0, n - 6) * 118 - 0;
  for (let i = 0; i < n; i++) {
    const k = eo((lt - 0.3 - i * step) / 0.25); const y = 720 + i * 118 - scroll * 1 + (1 - k) * 30;
    ctx.save(); ctx.globalAlpha = k;
    const hue = [GOLD, '#8fb8de', '#d98c6c', '#9fd39a', '#c9a0dc'][i % 5];
    ctx.fillStyle = hue; ctx.beginPath(); ctx.arc(150, y, 38, 0, 7); ctx.fill();
    label(150, y + 2, PROF[i][0], { size: 36, color: '#0A0A0A', font: 'Inter', w: 800 });
    label(210, y - 18, '@usuario' + (i * 37 % 90 + 10), { size: 24, color: 'rgba(255,255,255,0.5)', font: 'Inter', w: 600, align: 'left' });
    label(210, y + 20, PROF[i], { size: 40, color: '#fff', font: 'Inter', w: 700, align: 'left' });
    ctx.restore();
  }
  ctx.restore();
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(0, 1380, W, 240); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1500); ctx.restore(); }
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
