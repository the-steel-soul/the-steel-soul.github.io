(() => {
'use strict';
const B = window.SITE_BASE || '', A = B + 'assets/img/';
// Each language has its own folder; the root is always English. The browser language is never used.
const LANGS = ['en', 'pt', 'es', 'zh', 'de', 'fr', 'ja', 'hi'];
const lang = LANGS.includes(window.FIXED_LANG) ? window.FIXED_LANG : 'en';
const t = (k, v) => { let s = I18N[lang][k] ?? I18N.en[k] ?? k; if (v) for (const [a, b] of Object.entries(v)) s = s.replace('{' + a + '}', b); return s; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const img = (n, alt = '') => `<img src="${A}${n}.png" alt="${esc(alt)}">`;

function table(id, heads, data){
  $(id).innerHTML = `<thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
    data.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(heads[i])}">${c}</td>`).join('')}</tr>`).join('') + '</tbody>';
}
function texts(){
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  const pearl = `<span>${img('ender_pearl')}1 ${esc(t('i_pearl'))}</span>`, chorus = `<span>${img('chorus_fruit')}8 ${esc(t('i_chorus'))}</span>`;
  table('rulesT', [t('th_trip'), t('th_cost'), t('th_wear'), t('th_wait'), t('th_cool')], [
    [esc(t('r_same')), `<div class="cost">${pearl}</div>`, '1 / 128', '3 s', '10 s'],
    [esc(t('r_cross')), `<div class="cost">${pearl}${chorus}</div>`, '4 / 128', '5 s', '30 s']]);
  table('cfgT', [t('th_opt'), t('th_def'), t('th_range'), t('th_what')], [
    ['<code>maxAnchors</code>', '8', '1–64', esc(t('c_max'))], ['<code>bannerRadius</code>', '2', '1–8', esc(t('c_rad'))]]);
  const all = 'Forge, Fabric, NeoForge';
  table('versT', ['Minecraft', t('th_loader'), 'Java'], [['26.2 · 26.3 · 26.4', all, '25'], ['1.21.11', all, '21'], ['1.21.3 · 1.21.4 · 1.21.5 · 1.21.8 · 1.21.10', all, '21'], ['1.21.1', all, '21'], ['1.20.6', all, '21'], ['1.20.4', all, '17'], ['1.20.1 · 1.20.2', 'Forge, Fabric', '17'], ['1.17.1 · 1.18.2 · 1.19.2 · 1.19.3 · 1.19.4', 'Forge, Fabric', '17'], ['1.14.4 · 1.15.2 · 1.16.5', 'Forge, Fabric', '8'], ['1.12.2', 'Forge', '8']]);
  document.querySelectorAll('.cf-link').forEach(a => a.href = SITE.curseforge);
  document.querySelectorAll('.patreon-link').forEach(a => a.href = SITE.patreon);
  document.querySelector('footer .ver').textContent = 'Ender Compass Waystones v' + SITE.version;
  const sel = $('langSel');
  sel.innerHTML = LANGS.map(l => `<option value="${l}">${I18N[l]._name}</option>`).join('');
  sel.value = lang;
  sel.onchange = () => { location.href = B + (sel.value === 'en' ? '' : sel.value + '/') + location.hash; };
}
function spy(){
  const links = [...document.querySelectorAll('.menu a')];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); rv.unobserve(e.target); } }), {threshold: 0.15});
  document.querySelectorAll('.reveal').forEach(el => rv.observe(el));
}

// ---------------------------------------------------------------- compass: the 32 vanilla frames
const sheet = new Image(); sheet.src = A + 'compass_sheet.png';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function needle(canvas, angle){             // angle: clockwise from straight ahead, in radians
  const x = canvas.getContext('2d'), f = (((16 + Math.round(angle / (2 * Math.PI) * 32)) % 32) + 32) % 32;
  if (canvas._f === f || !sheet.complete) return;
  canvas._f = f; x.clearRect(0, 0, 16, 16); x.drawImage(sheet, f * 16, 0, 16, 16, 0, 0, 16, 16);
}
let mouse = null;
addEventListener('pointermove', e => { mouse = [e.clientX, e.clientY]; }, {passive: true});
function pointAtMouse(c, now){
  if (calm) return needle(c, 0);
  if (!mouse) return needle(c, now / 1400);
  const r = c.getBoundingClientRect(); needle(c, Math.atan2(mouse[0] - r.left - r.width / 2, -(mouse[1] - r.top - r.height / 2)));
}

// ---------------------------------------------------------------- playable preview (rules from the mod, one map pixel = 4 blocks)
const W = 320, H = 240, SCALE = 4;
const PLACES = [
  {k: 'p_home', dim: 'ow', x: 74, y: 170, col: 'purple', type: 'lode'},
  {k: 'p_farm', dim: 'ow', x: 252, y: 62, col: 'lime', type: 'lode'},
  {k: 'p_nether', dim: 'ne', x: 206, y: 150, col: 'orange', type: 'anchor', charge: 3},
  {k: 'p_end', dim: 'end', x: 112, y: 92, col: 'cyan', type: 'lode'},
  {k: 'p_old', dim: 'ow', x: 40, y: 40, col: 'gray', type: 'lode', lost: true}];
const st = {dim: 'ow', x: 160, y: 120, to: null, pearls: 5, chorus: 16, dur: 128, active: 0, death: {dim: 'ne', x: 84, y: 66}, chan: null, cool: 0, coolMax: 1, msg: '', hurt: 0};
const same = p => p.dim === st.dim;
const dist = p => Math.round(Math.hypot(p.x - st.x, p.y - st.y) * SCALE);

const maps = {};
function rng(s){ return () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296); }
function land(dim){                          // blocky terrain from smoothed noise, drawn once
  if (maps[dim]) return maps[dim];
  const r = rng({ow: 11, ne: 27, end: 5}[dim]), gw = 22, gh = 17, g = Array.from({length: gw * gh}, r);
  const n = (x, y) => { const X = x / 16, Y = y / 16, i = X | 0, j = Y | 0, u = X - i, v = Y - j, s = q => q * q * (3 - 2 * q), a = s(u), b = s(v); return (g[j*gw+i]*(1-a)+g[j*gw+i+1]*a)*(1-b)+(g[(j+1)*gw+i]*(1-a)+g[(j+1)*gw+i+1]*a)*b; };
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const pal = {ow: [[.30,'#3f6fd0'],[.36,'#d9cf95'],[.66,'#6fa043'],[.82,'#4d7f33'],[2,'#8b8b8b']], ne: [[.28,'#d8611b'],[.36,'#4a1a1a'],[.74,'#6b2b2b'],[2,'#2a5f5c']], end: [[.40,'#15101f'],[.47,'#b9bc83'],[2,'#dfe1a5']]}[dim];
  for (let j = 0; j < H; j += 4) for (let i = 0; i < W; i += 4){
    let v = n(i, j);
    for (const p of [...PLACES, {...st.death}, {dim: 'ow', x: 160, y: 120}]) if (p.dim === dim){ const d = Math.hypot(p.x - i, p.y - j); if (d < 26) v = v + (.56 - v) * Math.min(1, (26 - d) / 12); }
    x.fillStyle = pal.find(p => v < p[0])[1]; x.fillRect(i, j, 4, 4);
    x.fillStyle = r() < .5 ? '#0000000d' : '#ffffff0d'; x.fillRect(i, j, 4, 4);
  }
  return maps[dim] = c;
}
const flags = {}; ['purple','lime','orange','cyan','gray'].forEach(c => { flags[c] = new Image(); flags[c].src = A + 'banner_' + c + '.png'; });
const deathImg = new Image(); deathImg.src = A + 'recovery_compass.png';

function target(){ return st.active === 'death' ? st.death : st.active == null ? null : PLACES[st.active]; }
function drawMap(now){
  const x = $('map').getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(land(st.dim), 0, 0);
  if (st.to){ x.fillStyle = '#fff'; x.fillRect(st.to.x - 3, st.to.y, 7, 1); x.fillRect(st.to.x, st.to.y - 3, 1, 7); }
  for (const p of PLACES) if (same(p) && !p.lost) x.drawImage(flags[p.col], p.x - 8, p.y - 14);
  if (st.death && same(st.death)) x.drawImage(deathImg, st.death.x - 8, st.death.y - 8);
  if (st.chan){ x.fillStyle = '#c77bff'; for (let i = 0; i < 14; i++){ const a = i * 2.4 + now / 260, r = 13 - (now / 60 + i * 5) % 13; x.fillRect(Math.round(st.x + Math.cos(a) * r), Math.round(st.y + Math.sin(a) * r), 2, 2); } }
  x.fillStyle = '#000'; x.fillRect(Math.round(st.x) - 4, Math.round(st.y) - 4, 9, 9);
  x.fillStyle = st.hurt > now ? '#ff5555' : '#ffffff'; x.fillRect(Math.round(st.x) - 3, Math.round(st.y) - 3, 7, 7);
  x.fillStyle = '#7a3fd0'; x.fillRect(Math.round(st.x) - 1, Math.round(st.y) - 1, 3, 3);
  const g = target();                       // up on the map is straight ahead
  needle($('hand'), g && same(g) && !g.lost ? Math.atan2(g.x - st.x, -(g.y - st.y)) : now / 420);
}
function blocker(p){
  if (p.lost) return t('d_lost');
  if (p.type === 'anchor' && !p.charge) return t('d_nocharge');
  if (st.pearls < 1) return t('d_needpearl');
  if (!same(p) && st.chorus < 8) return t('d_needchorus', {n: st.chorus});
  if (st.dur < (same(p) ? 1 : 4)) return t('d_worn');
  if (st.cool > performance.now()) return t('d_cool');
  return null;
}
const dimName = d => t({ow: 'd_ow', ne: 'd_ne', end: 'd_end'}[d]);
function render(){
  const g = target();
  $('where').textContent = dimName(st.dim);
  $('act').innerHTML = g ? `<i>${esc(t('d_active'))}</i> ${esc(st.active === 'death' ? t('d_death') : t(g.k))}` : '';
  $('dur').textContent = t('d_dur', {n: st.dur});
  $('stock').innerHTML = [['ender_pearl', st.pearls], ['chorus_fruit', st.chorus]].map(([n, c]) => `<span>${c ? img(n) + `<em>${c}</em>` : img(n).replace('<img', '<img class="none"')}</span>`).join('') + `<span>${img('recovery_compass')}</span>`;
  const list = [...(st.death ? [['death', st.death]] : []), ...PLACES.map((p, i) => [i, p])];
  $('rows').innerHTML = list.map(([id, p]) => {
    const dead = id === 'death', cross = !same(p), b = blocker(p), on = st.active === id;
    const right = p.lost ? t('d_lost') : p.type === 'anchor' ? p.charge + '/4' : cross ? dimName(p.dim) : dist(p) + ' m';
    const cost = p.lost ? '' : `<span class="c${st.pearls < 1 ? ' no' : ''}">${img('ender_pearl')}1</span>` + (cross ? `<span class="c${st.chorus < 8 ? ' no' : ''}">${img('chorus_fruit')}8</span>` : '');
    return `<div class="rowd"><div class="info${on ? ' on' : ''}${dead ? ' dead' : ''}${p.lost ? ' off' : ''}">${img(dead ? 'recovery_compass' : 'banner_' + p.col)}<span class="nm">${esc(dead ? t('d_death') : t(p.k))}<small class="rt" data-d="${id}">${esc(right)}</small></span>${cost}</div>
      <button type="button" class="mc${on ? ' on' : ''}" data-go="${id}">${esc(t('d_go'))}</button><button type="button" class="mc" data-tp="${id}"${b ? ` disabled title="${esc(b)}"` : ''}>${esc(t('d_tp'))}</button></div>`;
  }).join('');
}
const idOf = s => s === 'death' ? 'death' : +s;
function say(m){ st.msg = m; $('msg').textContent = m; }
function cancel(){ if (st.chan){ st.chan = null; $('bar').style.width = 0; say(t('d_cancel')); } }
$('rows').addEventListener('click', e => {
  const go = e.target.closest('[data-go]'), tp = e.target.closest('[data-tp]'); if (!go && !tp) return;
  const id = idOf(go ? go.dataset.go : tp.dataset.tp), p = id === 'death' ? st.death : PLACES[id];
  if (st.chan || !p) return;
  st.active = id;
  if (go){ say(p.lost ? t('d_lost') : same(p) ? t('d_follow') : t('d_other')); render(); return; }
  if (blocker(p)) return;
  const now = performance.now(), len = same(p) ? 3000 : 5000;
  st.to = null; st.chan = {id, start: now, end: now + len, x: st.x, y: st.y}; say(t('d_chan')); render();
});
function arrive(){
  const {id} = st.chan, p = id === 'death' ? st.death : PLACES[id], cross = !same(p); st.chan = null; $('bar').style.width = 0;
  st.pearls--; if (cross) st.chorus -= 8; st.dur -= cross ? 4 : 1; if (p.type === 'anchor') p.charge--;
  st.dim = p.dim; st.x = p.x + 9; st.y = p.y + 4; st.hurt = performance.now() + 500; st.coolMax = cross ? 30 : 10; st.cool = performance.now() + st.coolMax * 1000;
  if (id === 'death'){ st.death = null; st.active = null; say(t('d_deathok')); } else say(t('d_arrived', {n: st.coolMax}));
  render();
}
$('map').addEventListener('click', e => {
  const r = $('map').getBoundingClientRect(); st.to = {x: Math.round((e.clientX - r.left) / r.width * W), y: Math.round((e.clientY - r.top) / r.height * H)};
});
$('refill').onclick = () => { st.pearls = 16; st.chorus = 64; st.dur = 128; PLACES[2].charge = 4; render(); };
$('hurt').onclick = () => { st.hurt = performance.now() + 400; cancel(); };

let last = performance.now(), tick = 0, wasCool = false;
function loop(now){
  const dt = Math.min(50, now - last) / 1000; last = now;
  if (st.to){
    const dx = st.to.x - st.x, dy = st.to.y - st.y, d = Math.hypot(dx, dy), s = 34 * dt;
    if (d <= s){ st.x = st.to.x; st.y = st.to.y; st.to = null; } else { st.x += dx / d * s; st.y += dy / d * s; }
    if (st.chan && Math.hypot(st.x - st.chan.x, st.y - st.chan.y) * SCALE > 2) cancel();
    if (st.death && st.active === 'death' && same(st.death) && dist(st.death) <= 8){ st.death = null; st.active = null; say(t('d_deathok')); render(); }
    if (now - tick > 200){ tick = now; document.querySelectorAll('#rows .rt').forEach(el => { const id = idOf(el.dataset.d), p = id === 'death' ? st.death : PLACES[id]; if (p && same(p) && !p.lost && p.type !== 'anchor') el.textContent = dist(p) + ' m'; }); }
  }
  if (st.chan){ $('bar').style.width = Math.min(100, (now - st.chan.start) / (st.chan.end - st.chan.start) * 100) + '%'; if (now >= st.chan.end) arrive(); }
  const cooling = st.cool > now; if (wasCool && !cooling){ if (!st.chan) say(t('d_ready')); render(); } wasCool = cooling;
  drawMap(now); pointAtMouse($('heroCompass'), now); needle($('featCompass'), calm ? 0 : now / 900);
  requestAnimationFrame(loop);
}
texts(); render(); say(t('d_start')); spy(); requestAnimationFrame(loop);
})();
