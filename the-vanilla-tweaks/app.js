(() => {
'use strict';
const B = window.SITE_BASE || '', A = B + 'assets/img/';
// Each language has its own folder; the root is always English. The browser language is never used.
const LANGS = ['en', 'pt', 'es', 'zh', 'de', 'fr', 'ja', 'hi'];
const lang = LANGS.includes(window.FIXED_LANG) ? window.FIXED_LANG : 'en';
const t = k => I18N[lang][k] ?? I18N.en[k] ?? k;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);

// Card pictures: Minecraft 1.21.1 textures and GUI, drawn at 2x. The text inside them is English, as in the game.
const SETS = {
  combos: [['c-tinted','Beacon and Tinted Glass'], ['c-bend','Beacon and Amethyst Cluster'], ['c-haste','Haste II and Efficiency V Netherite Pickaxe on deepslate'],
    ['c-gold','Netherite tools mine as fast as gold'], ['c-elytra','Slow Falling and Elytra'], ['c-frost','Frost Walker on powder snow'],
    ['c-jump','Jump Boost and powder snow'], ['c-crops','Feather Falling and farmland'], ['c-magma','Fire Resistance and magma'],
    ['c-spawner','Silk Touch Netherite Pickaxe and spawner'], ['c-glass','Silk Touch and glass'], ['c-water','Water Breathing mining'],
    ['c-conduit','Conduit Power mining'], ['c-axe','Strength II and axes'], ['c-shield','Strength II and disabled shields']],
  ench: [['e-armor','All four Protections on one chestplate'], ['e-anvil','Anvil cost limit raised to 100'], ['e-sword','Sharpness, Smite and Bane of Arthropods'],
    ['e-bow','Infinity with Mending'], ['e-crossbow','Multishot with Piercing'], ['e-trident','Loyalty, Riptide and Channeling'],
    ['e-mace','Density with Breach'], ['e-tool','Fortune and Silk Touch on one pickaxe']],
  totems: [['t-totem','Totem of Undying in any inventory slot'], ['t-bundle','A Bundle with 4 totems']],
  mounts: [['h-pearl','Ender Pearl teleports the horse too'], ['h-leaves','Horses walk through leaves'], ['h-villager','A second rider or a Villager'], ['h-armor','Enchanted Diamond Horse Armor']],
  recipes: [['r-bell','Bell recipe'], ['r-crying','Crying Obsidian recipe'], ['r-sensor','Sculk Sensor recipe'], ['r-catalyst','Sculk Catalyst recipe'],
    ['r-blossom','Spore Blossom recipe'], ['r-bundle','Bundle recipe'], ['r-snow','Powder Snow Bucket recipe'], ['r-blaze','Blaze Powder recipe']],
  small: [['m-doors','Double doors open together'], ['m-trades','Villager trade reroll'], ['m-sort','Inventory sorting'], ['m-autotool','Automatic tool choice'], ['m-durability','Low durability warning']]
};

function table(id, heads, data){
  $(id).innerHTML = `<thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
    data.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(heads[i])}">${c}</td>`).join('')}</tr>`).join('') + '</tbody>';
}
function cards(){
  document.querySelectorAll('.cards[data-set]').forEach(el => {
    el.innerHTML = SETS[el.dataset.set].map(([f, alt]) => `<img class="px" src="${A}cards/${f}.png" alt="${esc(alt)}" loading="lazy">`).join('');
  });
}
function texts(){
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  table('evoT', [t('th_attr'), t('th_max')], [
    [esc(t('a_health')), '+100%'], [esc(t('a_damage')), '+50%'], [esc(t('a_speed')), '+30%'], [esc(t('a_follow')), '+20%'],
    [esc(t('a_kbres')), '+15%'], [esc(t('a_armor')), '+10%'], [esc(t('a_kb')), '+10%']]);
  table('cfgT', [t('th_opt'), t('th_def'), t('th_what')], [
    ['<code>worldEvolutionEnabled</code>', 'true', esc(t('c_evo'))],
    ['<code>grindstoneDisenchantingEnabled</code>', 'true', esc(t('c_grind'))],
    ['<code>silkTouchSpawnersEnabled</code>', 'true', esc(t('c_spawner'))],
    ['<code>maximumAnvilCost</code>', '100', esc(t('c_anvil'))],
    ['<code>maximumBeaconRedirects</code>', '8', esc(t('c_beacon'))],
    ['<code>durabilityWarningThreshold</code>', '0.10', esc(t('c_dur'))],
    ['<code>tamedAnimalHornRangeBlocks</code>', '128', esc(t('c_horn'))],
    ['<code>tamedAnimalHornGlowTicks</code>', '100', esc(t('c_glow'))],
    ['<code>happyGhastHornEnabled</code>', 'true', esc(t('c_ghorn'))],
    ['<code>happyGhastDoubleSpeedEnabled</code>', 'true', esc(t('c_gspeed'))]]);
  const all = 'Forge, Fabric, NeoForge', fab = ' · ' + t('v_fabapi');
  table('versT', ['Minecraft', t('th_loader'), 'Java'], [['26.4', all + fab, '25'], ['26.3', all + fab, '25'], ['26.2', all + fab, '25'],
    ['1.21.11', all + fab, '21'], ['1.21.1', 'NeoForge, Fabric' + fab, '21'], ['1.20.1', 'Forge, Fabric' + fab, '17']]);
  document.querySelectorAll('.cf-link').forEach(a => a.href = SITE.curseforge);
  document.querySelectorAll('.patreon-link').forEach(a => a.href = SITE.patreon);
  document.querySelector('footer .ver').textContent = 'The Vanilla Tweaks v' + SITE.version;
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
cards(); texts(); spy();
})();
