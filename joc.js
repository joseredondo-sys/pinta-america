{
/* ---------- Dades: noms exactament com a la llista de classe ---------- */
// id: [nom, zona, capital, pista, altres formes que es reconeixen en escriure]
const D = {
  ag: ['Antiga i Barbuda', 'carib', "Saint John's", "Dues illes petites a l'est del Carib.", ['antigua y barbuda', 'antigua i barbuda']],
  ar: ['Argentina', 'sud', 'Buenos Aires', "Llarga i gran, al costat de Xile. Baixa fins a la Terra del Foc.", []],
  bs: ['Bahames', 'carib', 'Nassau', 'Moltes illes davant de Florida, al nord de Cuba.', ['bahamas']],
  bb: ['Barbados', 'carib', 'Bridgetown', "L'illa que queda més a l'est de totes les del Carib.", []],
  bz: ['Belize', 'central', 'Belmopan', 'Petit i estret: enganxat a Guatemala, sota Mèxic i de cara al Carib.', ['belice']],
  bo: ['Bolívia', 'sud', 'Sucre / La Paz', 'Al cor de Sud-amèrica i sense mar. Sucre és la capital i La Paz, la seu del govern.', []],
  br: ['Brasil', 'sud', 'Brasília', 'El més gran de Sud-amèrica. Toca tots els altres països del sud, menys Xile i Equador.', []],
  ca: ['Canadà', 'nord', 'Ottawa', 'A dalt de tot, al nord dels Estats Units.', []],
  co: ['Colòmbia', 'sud', 'Bogotà', "L'únic país de Sud-amèrica amb costa al Pacífic i al Carib.", []],
  cr: ['Costa Rica', 'central', 'San José', 'Entre Nicaragua i Panamà.', []],
  cu: ['Cuba', 'carib', "l'Havana", "L'illa més gran del Carib: llarga i estreta, al sud de Florida.", []],
  sv: ['El Salvador', 'central', 'San Salvador', "El més petit de l'Amèrica Central i l'únic que no toca el Carib.", ['salvador']],
  ec: ['Equador', 'sud', 'Quito', "A la costa del Pacífic, entre Colòmbia i Perú. Hi passa la línia de l'equador.", ['ecuador']],
  us: ['Estats Units', 'nord', 'Washington DC', 'Entre Canadà i Mèxic. Alaska també en forma part.', ['estados unidos', 'eua', 'usa', "estats units d'america"]],
  gd: ['Grenada', 'carib', "Saint George's", 'Illa petita al nord de Trinitat i Tobago.', ['granada']],
  gt: ['Guatemala', 'central', 'Ciutat de Guatemala', 'Just al sud de Mèxic, amb Belize al costat.', []],
  gf: ['Guyana francesa', 'sud', 'Caiena', 'Entre Surinam i Brasil. No és un estat independent: és territori de França.', ['guayana francesa', 'guaiana francesa']],
  ht: ['Haití', 'carib', 'Port-au-Prince', "La part oest d'una illa compartida amb la República Dominicana.", []],
  hn: ['Hondures', 'central', 'Tegucigalpa', 'Entre Guatemala, El Salvador i Nicaragua, amb molta costa al Carib.', ['honduras']],
  jm: ['Jamaica', 'carib', 'Kingston', 'Illa just al sud de Cuba.', []],
  mx: ['Mèxic', 'nord', 'Ciutat de Mèxic', 'A sota dels Estats Units i a sobre de Guatemala.', ['mexico', 'mejico']],
  ni: ['Nicaragua', 'central', 'Managua', "Entre Hondures i Costa Rica. El més gran de l'Amèrica Central.", []],
  pa: ['Panamà', 'central', 'Ciutat de Panamà', "El pont estret cap a Colòmbia. Hi ha el canal que uneix dos oceans.", []],
  py: ['Paraguai', 'sud', 'Asunción', 'Sense mar, entre Bolívia, Brasil i Argentina.', ['paraguay']],
  pe: ['Perú', 'sud', 'Lima', 'A la costa del Pacífic, entre Equador i Xile.', []],
  do: ['República Dominicana', 'carib', 'Santo Domingo', "La part est d'una illa compartida amb Haití.", []],
  sr: ['Surinam', 'sud', 'Paramaribo', 'Al nord de Brasil, entre Guyana i la Guyana francesa.', ['suriname']],
  tt: ['Trinitat i Tobago', 'carib', 'Port of Spain', 'Dues illes a tocar de la costa de Veneçuela.', ['trinidad y tobago', 'trinidad i tobago']],
  uy: ['Uruguai', 'sud', 'Montevideo', "Petit, entre Brasil i Argentina, a l'Atlàntic.", ['uruguay']],
  ve: ['Veneçuela', 'sud', 'Caracas', 'Al nord de Sud-amèrica, entre Colòmbia i Guyana, de cara al Carib.', ['venezuela']],
  cl: ['Xile', 'sud', 'Santiago', 'Estret i llarguíssim, entre els Andes i el Pacífic.', ['chile']],
};
const IDS = Object.keys(D), nom = i => D[i][0], zona = i => D[i][1];
const Z = {
  tot: ['Tots', [20, 70, 1010, 1546]], nord: ['Nord', [-230, 0, 700, 745]], central: ['Central', [335, 690, 520, 832]],
  carib: ['Carib', [420, 590, 730, 795]], sud: ['Sud', [480, 765, 1005, 1546]],
};
const ALTRES = { gy: 'Guyana', gl: 'Groenlàndia', pr: 'Puerto Rico' };
const ILLES = ['ag', 'bb', 'gd', 'tt'];
const $ = s => document.querySelector(s), panel = $('#panel'), svg = $('#svg'), g = $('#g'), info = $('#info');
const quiet = matchMedia('(prefers-reduced-motion:reduce)');
const barreja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pla = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`´.\-]/g, ' ').replace(/\s+/g, ' ').trim();
const temps = s => (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0');

/* ---------- Progrés (en aquest dispositiu) ---------- */
const CLAU = 'pinta-america-1';
let P = { punts: {}, rec: {}, so: true, z: 'tot' };
try { const r = JSON.parse(localStorage.getItem(CLAU)); if (r && r.punts) P = { ...P, ...r }; } catch (e) {}
if (!Z[P.z]) P.z = 'tot';
const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify(P)); } catch (e) {} };
const punts = i => P.punts[i] || 0;
const suma = (i, n) => { P.punts[i] = Math.max(0, Math.min(3, punts(i) + n)); desa(); };
const ambit = () => P.z === 'tot' ? IDS : IDS.filter(i => zona(i) === P.z);

/* ---------- So ---------- */
let ac;
const nota = (f, t, d = .14, tipus = 'triangle') => {
  if (!P.so) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), v = ac.createGain(), n = ac.currentTime + t;
    o.type = tipus; o.frequency.value = f; v.gain.setValueAtTime(.16, n); v.gain.exponentialRampToValueAtTime(.001, n + d);
    o.connect(v).connect(ac.destination); o.start(n); o.stop(n + d);
  } catch (e) {}
};
const soBe = () => { nota(660, 0); nota(990, .09, .2); }, soMal = () => nota(190, 0, .25, 'sine'), soFi = () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .11, .25));
const pintaSo = () => { $('#so').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.500 9.500z" fill="currentColor"/>${P.so ? '<path d="M16 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`; $('#so').setAttribute('aria-pressed', P.so); };

/* ---------- Mapa ---------- */
const zk = ['nord', 'central', 'carib', 'sud'];
$('#defs').innerHTML = zk.map(z => [1, 2].map(n => `<pattern id="t-${z}${n}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-38) scale(${z === 'carib' || z === 'central' ? .4 : 1.500})"><rect width="9" height="9" fill="var(--land)"/><rect width="9" height="${n === 1 ? 3.2 : 6.2}" fill="var(--${z})"/></pattern>`).join('')).join('');
const ona = (x, y, s = 1) => `<path class="ona" d="M${x} ${y}q${11 * s} ${-12 * s} ${22 * s} 0t${22 * s} 0t${22 * s} 0"/>`;
g.innerHTML = [[60, 880], [210, 1010], [330, 1180], [130, 1290], [300, 1420], [860, 560], [760, 470], [960, 700], [880, 1400], [960, 1300], [-60, 700], [20, 1080]].map(p => ona(...p)).join('')
  + `<g transform="translate(150 1440)" opacity=".85"><circle r="52" fill="none" stroke="#fff" stroke-width="4"/><path d="M0-72L13 0H-13Z" fill="#fff"/><path d="M0 72L13 0H-13Z" fill="#10263f"/><path d="M-72 0L0-9V9ZM72 0L0-9V9Z" fill="#fff" opacity=".7"/><text y="-82" class="mar" font-size="34" style="font-style:normal;opacity:1">N</text></g>`
  + `<text class="mar" x="215" y="930" font-size="44">Oceà Pacífic</text><text class="mar" x="860" y="640" font-size="44">Oceà Atlàntic</text><text class="mar" x="600" y="738" font-size="15">Mar Carib</text>`
  + Object.keys(ENTORN).map(k => `<path class="cx" data-cx="${k}" d="${ENTORN[k]}"/>`).join('')
  + IDS.map(i => `<path class="p" data-id="${i}" d="${MAPA[i].d}"/>`).join('')
  + ILLES.map(i => `<circle class="p" data-id="${i}" data-il cx="${MAPA[i].c[0]}" cy="${MAPA[i].c[1]}"/>`).join('') + '<g id="tags"></g>';
const els = {}; g.querySelectorAll('[data-id]').forEach(e => (els[e.dataset.id] ||= []).push(e));
const illes = [...g.querySelectorAll('[data-il]')], tags = $('#tags');
let W = 1, H = 1, V = { k: .3, x: 0, y: 0 }, caixa = Z.tot[1], marge = 0, anim = 0;
const posa = () => {
  g.setAttribute('transform', `translate(${V.x} ${V.y}) scale(${V.k})`);
  illes.forEach(c => c.setAttribute('r', Math.max(3, Math.min(9, 13 * V.k)) / V.k));
  for (const t of tags.children) t.setAttribute('transform', `translate(${t.dataset.x} ${t.dataset.y}) scale(${1 / V.k})`);
};
const calc = (b, pb) => { const p = Math.min(26, W * .05), k = Math.max(.05, Math.min((W - 2 * p) / (b[2] - b[0]), (H - 2 * p - pb) / (b[3] - b[1]), 7)); return { k, x: W / 2 - k * (b[0] + b[2]) / 2, y: (H - pb) / 2 - k * (b[1] + b[3]) / 2 }; };
const ves = (to, dur = 480) => {
  cancelAnimationFrame(anim); if (quiet.matches || document.hidden) dur = 0;
  const f = { ...V }, t0 = performance.now();
  const c0 = [(W / 2 - f.x) / f.k, (H / 2 - f.y) / f.k], c1 = [(W / 2 - to.x) / to.k, (H / 2 - to.y) / to.k];
  const pas = n => { const u = dur ? Math.min(1, (n - t0) / dur) : 1, e = 1 - Math.pow(1 - u, 3), k = f.k * Math.pow(to.k / f.k, e);
    V = { k, x: W / 2 - k * (c0[0] + (c1[0] - c0[0]) * e), y: H / 2 - k * (c0[1] + (c1[1] - c0[1]) * e) }; if (u === 1) V = { ...to }; posa(); if (u < 1) anim = requestAnimationFrame(pas); };
  dur ? anim = requestAnimationFrame(pas) : pas(t0);
};
const mira = (b, pb = 0, dur) => { caixa = b; marge = pb; ves(calc(b, pb + solap()), dur); };
const costat = matchMedia('(min-width:860px),(min-width:620px) and (max-height:520px)'), solap = () => costat.matches ? 0 : 18;
const capsa = i => { const min = zona(i) === 'sud' || zona(i) === 'nord' ? 620 : 180; // el país amb els veïns al voltant
  const [a, b, c, d] = i === 'us' ? [-60, 280, 585, 620] : MAPA[i].b, m = Math.max(min, (c - a) * 1.5, (d - b) * 1.3), x = (a + c) / 2, y = (b + d) / 2; return [x - m / 2, y - m / 2, x + m / 2, y + m / 2];
};
const ro = new ResizeObserver(() => { const w = W, h = H; W = svg.clientWidth || 1; H = svg.clientHeight || 1; if (caixa) ves(calc(caixa, marge + solap()), 0); else { V.x += (W - w) / 2; V.y += (H - h) / 2; posa(); } });
ro.observe(svg);
const limit = () => { const cx = Math.max(-300, Math.min(1050, (W / 2 - V.x) / V.k)), cy = Math.max(0, Math.min(1560, (H / 2 - V.y) / V.k)); V.x = W / 2 - cx * V.k; V.y = H / 2 - cy * V.k; };
const zoom = (f, x = W / 2, y = H / 2) => { const kmin = calc(Z.tot[1], 0).k * .85, k = Math.max(kmin, Math.min(8, V.k * f)), r = k / V.k; return { k, x: x - (x - V.x) * r, y: y - (y - V.y) * r }; };
const color = (i, c) => els[i].forEach(e => e.style.fill = c);
const nivell = i => { const n = punts(i); return n >= 3 ? `var(--${zona(i)})` : n ? `url(#t-${zona(i)}${n})` : 'var(--land)'; };
const VIU = '#4a2fd0', plena = i => `var(--${zona(i)})`;
const net = () => { IDS.forEach(i => color(i, 'var(--land)')); tags.innerHTML = ''; };
const etiqueta = (i, txt = nom(i)) => { const [x, y] = MAPA[i].c; tags.insertAdjacentHTML('beforeend', `<g data-x="${x}" data-y="${y}"><text class="tag" y="${ILLES.includes(i) || Math.sqrt(MAPA[i].a) * V.k < 40 ? -20 : 6}">${txt}</text></g>`); posa(); };
const anella = i => { const [x, y] = MAPA[i].c; if (MAPA[i].a < 400) { tags.insertAdjacentHTML('beforeend', `<g data-x="${x}" data-y="${y}"><circle class="ring" r="20"/></g>`); posa(); } };
const encen = i => { color(i, VIU); anella(i); mira(capsa(i)); };

// Quin país hi ha sota el dit (amb marge per als petits)
const toca = (cx, cy) => {
  const r = svg.getBoundingClientRect(), x = (cx - r.left - V.x) / V.k, y = (cy - r.top - V.y) / V.k;
  const il = ILLES.map(i => [i, Math.hypot(MAPA[i].c[0] - x, MAPA[i].c[1] - y) * V.k]).sort((a, b) => a[1] - b[1])[0];
  if (il[1] < 18) return { id: il[0], x, y };
  let cxm;
  for (const d of [0, 7, 14]) for (const a of d ? [0, 1, 2, 3, 4, 5, 6, 7] : [0]) {
    const e = document.elementFromPoint(cx + d * Math.cos(a * Math.PI / 4), cy + d * Math.sin(a * Math.PI / 4));
    if (e?.dataset?.id) { if (d && cxm) break; return { id: e.dataset.id, x, y }; }
    if (!d && e?.dataset?.cx) cxm = e.dataset.cx;
  }
  return { cx: cxm, x, y };
};
const dits = new Map(); let mogut = 0, pin = null;
svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); dits.set(e.pointerId, [e.offsetX, e.offsetY]); if (dits.size === 1) mogut = 0; else mogut = 99; pin = null; });
svg.addEventListener('pointermove', e => {
  const a = dits.get(e.pointerId); if (!a) return; const n = [e.offsetX, e.offsetY];
  if (dits.size === 1) { mogut += Math.hypot(n[0] - a[0], n[1] - a[1]); if (mogut > 9) { cancelAnimationFrame(anim); caixa = null; V.x += n[0] - a[0]; V.y += n[1] - a[1]; limit(); posa(); } }
  dits.set(e.pointerId, n);
  if (dits.size === 2) { const [p, q] = [...dits.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if (pin) { cancelAnimationFrame(anim); caixa = null; V = zoom(d / pin.d, ...m); V.x += m[0] - pin.m[0]; V.y += m[1] - pin.m[1]; limit(); posa(); } pin = { d, m }; }
});
const amunt = e => { const era = dits.delete(e.pointerId); pin = null; if (era && e.type === 'pointerup' && !dits.size && mogut <= 9) tocat(toca(e.clientX, e.clientY)); };
svg.addEventListener('pointerup', amunt); svg.addEventListener('pointercancel', amunt);
svg.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(anim); caixa = null; V = zoom(Math.exp(-e.deltaY * .0016), e.offsetX, e.offsetY); limit(); posa(); }, { passive: false });

/* ---------- Personatge: en Fluo, el retolador ---------- */
const fluo = (c = 'var(--sud)', m = '') => `<svg class="fluo ${m}" viewBox="0 0 100 130" aria-hidden="true"><ellipse cx="50" cy="124" rx="30" ry="5" fill="#10263f" opacity=".18"/><g class="bo"><g stroke="#10263f" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"><path d="M24 78Q8 ${m === 'mal' ? 92 : 62} 6 ${m === 'mal' ? 100 : 50}M76 78Q92 ${m === 'mal' ? 92 : 62} 94 ${m === 'mal' ? 100 : 50}" fill="none" style="stroke:var(--ink)"/><path d="M40 22L58 10V28H40Z" fill="${c}"/><path d="M34 28H66L72 46H28Z" fill="#fff"/><rect x="24" y="46" width="52" height="74" rx="9" fill="${c}"/></g><path d="M62 49h6q5 0 5 6v54q0 8-6 8h-5z" fill="#10263f" opacity=".14"/><path d="M31 54v34" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="41" cy="72" r="7.500" fill="#fff"/><circle cx="60" cy="72" r="7.500" fill="#fff"/><circle cx="42" cy="${m === 'mal' ? 75 : 72}" r="3.800" fill="#10263f"/><circle cx="59" cy="${m === 'mal' ? 75 : 72}" r="3.800" fill="#10263f"/><path d="${m === 'mal' ? 'M43 93Q50 86 58 93' : 'M41 86Q50 98 60 86Z'}" fill="${m === 'mal' ? 'none' : '#10263f'}" stroke="#10263f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;

/* ---------- Inici ---------- */
const ic = d => `<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const M = {
  targetes: ['Targetes', 'Mira, pensa i gira', 'nord', '<rect x="4" y="9" width="18" height="21" rx="3"/><path d="M11 5h14a4 4 0 0 1 4 4v15"/>'],
  troba: ["Troba'l", "Toca'l al mapa", 'sud', '<path d="M17 31S6 20 6 13a11 11 0 0 1 22 0c0 7-11 18-11 18z"/><circle cx="17" cy="13" r="3.500"/>'],
  quin: ['Quin és?', 'Tria entre quatre', 'central', '<rect x="4" y="5" width="11" height="10" rx="2.500"/><rect x="19" y="5" width="11" height="10" rx="2.500" fill="currentColor"/><rect x="4" y="19" width="11" height="10" rx="2.500"/><rect x="19" y="19" width="11" height="10" rx="2.500"/>'],
  escriu: ['Escriu-lo', 'Amb accents i tot', 'carib', '<path d="M6 28l2-7L23 6l5 5-15 15zM19 10l5 5"/>'],
  memoria: ['Tots de memòria', 'Contra rellotge', 'sud', '<circle cx="17" cy="19" r="11"/><path d="M17 13v6l4 3M13 3h8"/>'],
  capitals: ['Capitals', 'Fes les parelles', 'nord', '<path d="M17 4l3.500 8 8.500.8-6.500 5.700 2 8.500-7.500-4.500L9.500 27l2-8.500L5 12.800l8.500-.8z"/>'],
};
let S = null, vez = 0, rellotge = 0;   // S: ronda en joc (JSON pla)
const marca = k => k === 'memoria' ? (P.rec['memoria-' + P.z] ? 'Rècord: ' + P.rec['memoria-' + P.z] : '') : (P.rec[k] ? `Millor ronda: ${P.rec[k]} %` : '');
const inici = () => {
  vez++; clearInterval(rellotge); S = null; info.hidden = true; net(); IDS.forEach(i => color(i, nivell(i)));
  const fets = IDS.filter(i => punts(i) >= 3).length;
  panel.innerHTML = `<div><div class="cap"><div><h1>Pinta Amèrica</h1><p>Encerta un país tres cops i quedarà pintat del tot. Toca el mapa per estudiar-lo.</p></div>${fluo()}</div>
  <div class="bar" aria-hidden="true">${zk.map(z => `<i style="width:${IDS.filter(i => zona(i) === z && punts(i) >= 3).length / 31 * 100}%;background:var(--${z})"></i>`).join('')}</div><p class="bt">${fets === 31 ? 'Els tens tots 31. Amèrica pintada!' : `${fets} de 31 països apresos`}</p>
  <div class="zones" role="group" aria-label="Zona que vols estudiar"><span id="pill"></span>${Object.keys(Z).map(z => `<button id="z-${z}" data-a="zona" data-v="${z}" aria-pressed="${P.z === z}">${Z[z][0]}</button>`).join('')}</div>
  <div class="modes">${Object.keys(M).map(k => `<button id="m-${k}" data-a="joc" data-v="${k}" style="--m:var(--${M[k][2]})">${ic(M[k][3])}<span><b>${M[k][0]}</b><span>${marca(k) || M[k][1]}</span></span></button>`).join('')}</div>
  <details class="llista"><summary>La llista dels 31 països</summary>${zk.map(z => `<h3><mark style="--m:var(--${z})">${{ nord: 'Amèrica del Nord', central: 'Amèrica Central', carib: 'Carib', sud: 'Amèrica del Sud' }[z]}</mark></h3><div>${IDS.filter(i => zona(i) === z).map(i => `<button data-a="veu" data-v="${i}">${nom(i)}</button>`).join('')}</div>`).join('')}</details>
  <div class="peu"><span>El progrés es desa en aquest dispositiu.</span><button data-a="esborra">Esborra'l</button></div></div>`;
  panel.scrollTop = 0; pindola(); mira(Z[P.z][1]);
};
const pindola = () => { const b = $('.zones [aria-pressed=true]'), p = $('#pill'); if (b) Object.assign(p.style, { width: b.offsetWidth + 'px', transform: `translateX(${b.offsetLeft}px)`, background: P.z === 'tot' ? '#fff' : `var(--${P.z})`, boxShadow: P.z === 'tot' ? 'inset 0 0 0 2.5px #10263f' : 'none' }); };
const fitxa = i => {
  net(); IDS.forEach(j => color(j, nivell(j))); color(i, VIU); anella(i); info.hidden = false;
  info.innerHTML = `<b><mark style="--m:${plena(i)}">${nom(i)}</mark></b><p><strong>Capital:</strong> ${D[i][2]}</p><p>${D[i][3]}</p><button data-a="tanca" aria-label="Tanca la fitxa">×</button>`;
  mira(capsa(i), info.offsetHeight + 12);
};
const tancaFitxa = () => { info.hidden = true; net(); IDS.forEach(i => color(i, nivell(i))); mira(Z[P.z][1]); };

/* ---------- Rondes ---------- */
const tria = (n = 10) => barreja(ambit()).sort((a, b) => punts(a) - punts(b)).slice(0, n);
const comenca = (m, llista) => {
  vez++; clearInterval(rellotge); info.hidden = true;
  const q = barreja(llista || (m === 'memoria' ? ambit() : tria()));
  S = { m, z: P.z, q, n: q.length, i: 0, mal: [], fet: [], ve: 0, err: 0, t: 0, rep: !!llista };
  mostra();
};
const mostra = () => ({ targetes, troba, quin, escriu, memoria, capitals })[S.m]();
const barra = extra => `<div class="top"><button data-a="surt" aria-label="Surt del joc">×</button><div class="bar" aria-hidden="true"><i style="width:${S.fet.length / S.n * 100}%;background:var(--acc)"></i></div><output>${extra || S.fet.length + ' / ' + S.n}</output></div>`;
const vista = html => { panel.innerHTML = `<div>${html}</div>`; panel.scrollTop = 0; };
const digues = (t, mal, petit) => { const m = $('#msg'); m.className = 'msg' + (mal ? ' no' : ''); m.textContent = t; if (petit) { const s = document.createElement('small'); s.textContent = petit; m.append(s); } };
const cara = m => { const f = $('.fluo'); if (f) f.outerHTML = fluo(plena(S.q[S.i] || 'br'), m); };
const pintats = () => { net(); S.fet.forEach(i => color(i, plena(i))); };
const seguent = (ms = 0) => { const v = vez; setTimeout(() => { if (v !== vez || !S) return; S.i++; S.err = 0; S.i >= S.q.length ? final() : mostra(); }, ms); };
const encert = i => { soBe(); if (!S.fet.includes(i)) S.fet.push(i); if (!S.mal.includes(i)) suma(i, 1); };
const falla = i => { soMal(); if (!S.mal.includes(i)) { S.mal.push(i); suma(i, -1); } };
const torna = i => { if (S.q.filter(x => x === i).length < 3) S.q.push(i); else if (!S.fet.includes(i)) S.fet.push(i); };
const continua = '<button class="b f" id="cont" data-a="cont">Continua</button>';

/* 1. Targetes */
const targetes = () => {
  const i = S.q[S.i]; net(); encen(i); S.ve = 0;
  vista(`${barra()}<button class="carta" id="carta" data-a="gira"><h2>Quin país és?</h2><span>Digues-lo i després gira la targeta</span></button><div class="row" id="peu"><button class="b f" data-a="gira">Gira la targeta</button></div>`);
};
const gira = () => {
  if (S.ve) return; S.ve = 1; const i = S.q[S.i], c = $('#carta'); c.disabled = true; c.classList.add('gir'); c.style.setProperty('--m', plena(i));
  c.innerHTML = `<strong><mark>${nom(i)}</mark></strong><span><b>Capital:</b> ${D[i][2]}</span><span>${D[i][3]}</span>`;
  $('#peu').innerHTML = '<button class="b" data-a="nose">Encara no</button><button class="b f" data-a="jase">Ja el sé</button>'; nota(520, 0, .08);
};

/* 2. Troba'l */
const troba = () => {
  const i = S.q[S.i]; pintats(); mira(Z[S.z][1]); S.ve = 0;
  vista(`${barra()}<div class="cap"><h2>Toca <mark style="--m:${plena(i)}">${nom(i)}</mark> al mapa</h2>${fluo(plena(i))}</div><p class="msg" id="msg" aria-live="polite"></p><div class="row" id="peu"><button class="b" data-a="pista">Una pista</button><button class="b" data-a="rendeix">No ho sé</button></div>`);
};
const trobaToc = t => {
  if (S.ve) return; const i = S.q[S.i];
  const need = t.id ? (ILLES.includes(t.id) ? 1.5 : Math.min(1.5, 18 / Math.sqrt(MAPA[t.id].a))) : 0;
  if (t.id && V.k < need) { const k = Math.max(.8, need * 1.2), w = W / k / 2, h = H / k / 2; mira([t.x - w, t.y - h, t.x + w, t.y + h]); digues("M'hi acosto perquè hi vegis bé. Ara torna a tocar."); return; }
  if (t.cx && !t.id) { digues(`Això ${ALTRES[t.cx] ? 'és ' + ALTRES[t.cx] + ', que' : ''} no és a la teva llista. Torna-ho a provar.`); return; }
  if (!t.id) return;
  if (t.id === i) { S.ve = 1; encert(i); color(i, plena(i)); tags.innerHTML = ''; etiqueta(i); cara('be'); digues(S.err ? 'Ara sí!' : ['Exacte!', 'Perfecte!', 'Molt bé!', 'Clavat!'][S.fet.length % 4]); $('#peu').innerHTML = ''; if (S.err) torna2(i); seguent(1250); return; }
  if (S.fet.includes(t.id)) { digues(`Has tocat ${nom(t.id)}, que ja el tens.`); return; }
  falla(i); S.err++; cara('mal'); const e = t.id; color(e, 'var(--bad)'); tags.innerHTML = ''; etiqueta(e); const v = vez, n = S.i; setTimeout(() => { if (v === vez && S && S.i === n && e !== i) color(e, 'var(--land)'); }, 900);
  if (S.err >= 2) revela(`Has tocat ${nom(e)}.`); else digues(`Has tocat ${nom(e)}.`, 1, 'Pista: ' + D[i][3]);
};
const torna2 = i => { S.fet = S.fet.filter(x => x !== i); torna(i); };
const revela = pre => { const i = S.q[S.i]; S.ve = 1; falla(i); torna(i); tags.innerHTML = ''; encen(i); etiqueta(i); digues(`${pre} Aquí ho tens: ${nom(i)}.`.trim(), 1, D[i][3]); cara('mal'); $('#peu').innerHTML = continua; $('#cont').focus({ preventScroll: true }); };

/* 3. Quin és? */
const quin = () => {
  const i = S.q[S.i], [x, y] = MAPA[i].c; pintats(); encen(i); S.ve = 0;
  const prop = IDS.filter(j => j !== i).sort((a, b) => Math.hypot(MAPA[a].c[0] - x, MAPA[a].c[1] - y) - Math.hypot(MAPA[b].c[0] - x, MAPA[b].c[1] - y)).slice(0, 7);
  const o = barreja([i, ...barreja(prop).slice(0, 3)]);
  vista(`${barra()}<div class="cap"><h2>Quin és el país marcat en lila?</h2>${fluo('#8d78f0')}</div><div class="op" style="--m:${plena(i)}">${o.map((j, n) => `<button id="o${n}" data-a="opcio" data-v="${j}">${nom(j)}</button>`).join('')}</div><p class="msg" id="msg" aria-live="polite"></p><div class="row" id="peu"></div>`);
};
const opcio = b => {
  if (S.ve) return; S.ve = 1; const i = S.q[S.i], ok = b.dataset.v === i;
  panel.querySelectorAll('.op button').forEach(x => { x.disabled = true; if (x.dataset.v === i) x.classList.add('ok'); });
  tags.innerHTML = ''; etiqueta(i);
  if (ok) { encert(i); color(i, plena(i)); cara('be'); digues(['Exacte!', 'Perfecte!', 'Molt bé!', 'Clavat!'][S.fet.length % 4]); seguent(1150); }
  else { b.classList.add('ko'); falla(i); torna(i); cara('mal'); digues(`És ${nom(i)}.`, 1, D[i][3]); $('#peu').innerHTML = continua; $('#cont').focus({ preventScroll: true }); }
};

/* 4. Escriu-lo */
const escriu = () => {
  const i = S.q[S.i]; pintats(); encen(i); S.ve = 0;
  vista(`${barra()}<h2>Escriu el nom del país marcat en lila</h2><form id="f"><input id="txt" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Nom del país" placeholder="Escriu-lo en català"></form><p class="msg" id="msg" aria-live="polite"></p><div class="row" id="peu"><button class="b" data-a="lletra">Una pista</button><button class="b" data-a="rendeix">No ho sé</button><button class="b f" data-a="comprova">Comprova</button></div>`);
  $('#txt').focus({ preventScroll: true });
};
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
const comprova = () => {
  if (S.ve) return; const i = S.q[S.i], v = $('#txt').value.trim(); if (!v) return; const a = pla(v), b = pla(nom(i));
  if (a === b) {
    S.ve = 1; encert(i); color(i, plena(i)); tags.innerHTML = ''; etiqueta(i); $('#txt').readOnly = true;
    const net1 = v.toLowerCase().replace(/’/g, "'") === nom(i).toLowerCase();
    if (S.err) torna2(i);
    if (net1) { digues('Perfecte, ben escrit!'); $('#peu').innerHTML = ''; seguent(1200); } else { digues(`Molt bé! Fixa't com s'escriu: ${nom(i)}`); $('#peu').innerHTML = continua; $('#cont').focus({ preventScroll: true }); }
    return;
  }
  if (D[i][4].includes(a)) { digues("Aquest és el país, però a la llista de classe s'escriu diferent. Prova-ho!", 1); return; }
  if (b.length > 4 && lev(a, b) <= 2 && !IDS.some(j => pla(nom(j)) === a)) { digues('Gairebé! Repassa les lletres.', 1); return; }
  falla(i); S.err++; const al = IDS.find(j => pla(nom(j)) === a);
  if (S.err >= 2) revela('No.'); else digues(al ? `No, no és ${nom(al)}.` : 'No és aquest.', 1, 'Pista: ' + D[i][3]);
};
const lletra = () => { const n = nom(S.q[S.i]); digues(n.split(' ').map(w => w[0] + ' _'.repeat(w.length - 1)).join('   ')); if (!S.mal.includes(S.q[S.i])) S.mal.push(S.q[S.i]); $('#txt').focus({ preventScroll: true }); };

/* 5. Tots de memòria */
const memoria = () => {
  pintats(); mira(Z[S.z][1]); S.ve = 0;
  vista(`${barra(temps(S.t))}<h2 id="quants"></h2><form id="f"><input id="txt" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-label="Nom d'un país" placeholder="Escriu un país"></form><p class="msg" id="msg" aria-live="polite">Escriu tots els que recordis, en l'ordre que vulguis.</p><div class="zc" id="zc"></div><div class="row"><button class="b" data-a="pistam">Una pista</button><button class="b" data-a="acaba">Ja no en sé més</button></div>`);
  compte(); $('#txt').focus({ preventScroll: true }); clearInterval(rellotge);
  rellotge = setInterval(() => { if (!S) return; S.t++; const o = $('.top output'); if (o) o.textContent = temps(S.t); }, 1000);
};
const compte = () => {
  $('#quants').textContent = `${S.fet.length} de ${S.n} països`; $('.top .bar i').style.width = S.fet.length / S.n * 100 + '%';
  $('#zc').innerHTML = zk.filter(z => S.q.some(i => zona(i) === z)).map(z => `<span><mark style="--m:var(--${z})">${Z[z][0]}</mark> ${S.fet.filter(i => zona(i) === z).length}/${S.q.filter(i => zona(i) === z).length}</span>`).join('');
};
const memo = enter => {
  const t = $('#txt'), a = pla(t.value); if (!a || S.ve) return; const i = IDS.find(j => pla(nom(j)) === a);
  if (i && S.fet.includes(i)) { if (enter) { digues(`${nom(i)} ja el tens.`); t.value = ''; } return; }
  if (i && !S.q.includes(i)) { if (enter) { digues(`${nom(i)}: ara no toca aquesta zona.`, 1); t.value = ''; } return; }
  if (i) { encert(i); color(i, plena(i)); tags.innerHTML = ''; etiqueta(i); t.value = ''; digues(nom(i) + '!'); compte(); if (S.fet.length === S.n) { S.ve = 1; clearInterval(rellotge); const v = vez; setTimeout(() => v === vez && S && final(), 900); } return; }
  if (!enter) return;
  const es = IDS.find(j => D[j][4].includes(a)), q = IDS.find(j => pla(nom(j)).length > 4 && lev(a, pla(nom(j))) <= 2);
  digues(es ? "Aquest hi és, però a la llista de classe s'escriu diferent." : q ? 'Gairebé! Repassa les lletres.' : 'Aquest no és a la llista.', 1);
};
const pistam = () => { const f = S.q.filter(i => !S.fet.includes(i)); if (!f.length) return; const i = f[Math.random() * f.length | 0]; if (!S.mal.includes(i)) S.mal.push(i); digues(`En falta un que comença per ${nom(i)[0]}…`, 0, D[i][3]); $('#txt').focus({ preventScroll: true }); };

/* 6. Capitals */
const capitals = () => {
  if (!S.ps) { S.ps = S.q.slice(0, 5); S.dr = barreja(S.ps); } S.sel = null; net(); S.fet.forEach(i => color(i, plena(i))); mira(Z[S.z][1]);
  vista(`${barra()}<h2>Uneix cada país amb la capital</h2><div class="op cp">${S.ps.map((i, n) => [['pais', i, nom(i)], ['capi', S.dr[n], D[S.dr[n]][2]]].map(([a, j, t]) => `<button data-a="${a}" data-v="${j}" style="--m:${plena(j)};min-height:46px"${S.fet.includes(j) ? ' disabled class="ok fet"' : ''}>${t}</button>`).join('')).join('')}</div><p class="msg" id="msg" aria-live="polite">Toca un país i després la seva capital.</p>`);
};
const parella = b => {
  const tipus = b.dataset.a, i = b.dataset.v; if (S.ve) return;
  if (!S.sel || S.sel[0] === tipus) {
    panel.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); S.sel = [tipus, i];
    if (tipus === 'pais') { net(); S.fet.forEach(j => color(j, plena(j))); encen(i); } return;
  }
  const p = tipus === 'pais' ? i : S.sel[1], c = tipus === 'capi' ? i : S.sel[1]; S.sel = null; panel.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
  if (p === c) {
    soBe(); S.fet.push(p); panel.querySelectorAll(`[data-v="${p}"]`).forEach(x => { x.disabled = true; x.classList.add('ok', 'fet'); });
    tags.innerHTML = ''; color(p, plena(p)); etiqueta(p); digues(`${nom(p)}: ${D[p][2]}`); $('.top output').textContent = `${S.fet.length} / ${S.n}`; $('.top .bar i').style.width = S.fet.length / S.n * 100 + '%';
    if (S.ps.every(x => S.fet.includes(x))) { S.ve = 1; const v = vez; setTimeout(() => { if (v !== vez || !S) return; S.ve = 0; const r = S.q.filter(x => !S.fet.includes(x)); if (!r.length) return final(); S.ps = r.slice(0, 5); S.dr = barreja(S.ps); capitals(); }, 1100); }
  } else { soMal(); if (!S.mal.includes(p)) S.mal.push(p); digues(`${D[c][2]} no fa parella amb ${nom(p)}.`, 1); net(); S.fet.forEach(j => color(j, plena(j))); }
};

/* ---------- Final ---------- */
const final = () => {
  vez++; clearInterval(rellotge); const tots = [...new Set(S.q)], m = S.m, falten = m === 'memoria' ? tots.filter(i => !S.fet.includes(i)) : S.mal, be = tots.length - falten.length, pc = Math.round(be / tots.length * 100);
  let extra = '';
  if (m === 'memoria') { if (!falten.length) { const k = 'memoria-' + S.z, ant = P.rec[k], s = t => t ? t.split(':').reduce((a, b) => a * 60 + +b, 0) : 1e9; if (S.t < s(ant)) { P.rec[k] = temps(S.t); extra = 'Nou rècord!'; } } }
  else if (m !== 'targetes' && !S.rep && pc > (P.rec[m] || 0)) { P.rec[m] = pc; extra = 'La teva millor ronda!'; }
  desa(); soFi(); net(); tots.forEach(i => color(i, falten.includes(i) ? VIU : plena(i))); mira(Z[S.z][1]); S.ve = 2; S.falten = falten;
  const t = { targetes: 'conegudes a la primera', memoria: `recordats en ${temps(S.t)}`, capitals: 'parelles sense cap error' }[m] || 'encertats a la primera';
  vista(`<div class="cap"><div><p class="gran">${be} de ${tots.length}</p><h2>${t}</h2>${extra ? `<p><mark>${extra}</mark></p>` : ''}</div>${fluo('var(--sud)', 'be')}</div>
  ${falten.length ? `<p style="margin-top:14px;font-weight:600">Per repassar, en lila al mapa:</p><div class="rev">${falten.map(i => `<button data-a="veuf" data-v="${i}">${nom(i)}</button>`).join('')}</div>` : '<p style="margin-top:12px">Cap error. Prova una altra manera de jugar o una altra zona.</p>'}
  <div class="row">${falten.length ? `<button class="b f" data-a="repassa">Repassa ${falten.length === 1 ? 'aquest' : 'aquests ' + falten.length}</button>` : ''}<button class="b${falten.length ? '' : ' f'}" data-a="altra">Una altra ronda</button><button class="b" data-a="surt">Tria un altre joc</button></div>`);
};

/* ---------- Accions ---------- */
const tocat = t => {
  if (!S) { if (t.id) fitxa(t.id); else if (t.cx) { info.hidden = false; info.innerHTML = `<b>${ALTRES[t.cx] || 'Una altra illa'}</b><p>No és a la teva llista.</p><button data-a="tanca" aria-label="Tanca la fitxa">×</button>`; } else if (!info.hidden) tancaFitxa(); return; }
  if (S.ve === 2) { if (t.id) { tags.innerHTML = ''; etiqueta(t.id); } return; }
  if (S.m === 'troba') trobaToc(t);
};
const A = {
  so: () => { P.so = !P.so; desa(); pintaSo(); if (P.so) soBe(); },
  mes: () => { caixa = null; ves(zoom(1.7), 250); }, menys: () => { caixa = null; ves(zoom(1 / 1.7), 250); },
  zona: b => { P.z = b.dataset.v; desa(); panel.querySelectorAll('.zones button').forEach(x => x.setAttribute('aria-pressed', x === b)); pindola(); Object.keys(M).forEach(k => $(`#m-${k} span span`).textContent = marca(k) || M[k][1]); info.hidden = true; net(); IDS.forEach(i => color(i, nivell(i))); mira(Z[P.z][1]); },
  joc: b => comenca(b.dataset.v), veu: b => fitxa(b.dataset.v), tanca: tancaFitxa, surt: inici, cont: () => seguent(),
  gira, nose: () => { const i = S.q[S.i]; if (!S.mal.includes(i)) S.mal.push(i); torna(i); seguent(); }, jase: () => { const i = S.q[S.i]; if (!S.fet.includes(i)) S.fet.push(i); nota(660, 0); seguent(); },
  pista: () => { const i = S.q[S.i]; if (!S.mal.includes(i)) S.mal.push(i); digues('Pista', 0, D[i][3]); }, rendeix: () => revela(''), opcio, comprova, lletra, pistam,
  acaba: () => final(), pais: parella, capi: parella, repassa: () => comenca(S.m, S.falten), altra: () => comenca(S.m),
  veuf: b => { tags.innerHTML = ''; etiqueta(b.dataset.v); anella(b.dataset.v); mira(capsa(b.dataset.v)); },
  esborra: b => { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = "Segur? Toca per esborrar-ho tot"; return; } P.punts = {}; P.rec = {}; desa(); inici(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b); });
document.addEventListener('submit', e => { e.preventDefault(); if (!S) return; S.m === 'escriu' ? (S.ve ? $('#cont') && seguent() : comprova()) : memo(true); });
document.addEventListener('input', e => { if (S && S.m === 'memoria' && e.target.id === 'txt') memo(false); });
document.addEventListener('keydown', e => { if (S && S.m === 'quin' && !S.ve && /^[1-4]$/.test(e.key)) $('#o' + (e.key - 1)).click(); if (e.key === 'Escape') { if (S) inici(); else if (!info.hidden) tancaFitxa(); } });
addEventListener('resize', pindola); document.fonts?.ready.then(pindola);

const engega = d => { pintaSo(); inici(); if (d && d.S && d.S.ve !== 2 && d.S.q && M[d.S.m]) { S = d.S; mostra(); } };
window.claude?.hot?.snapshot?.(() => ({ S }));
window.claude?.hot?.ready ? window.claude.hot.ready(engega) : engega(window.claude?.hot?.data);
}
