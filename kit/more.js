/* "More mods by The Steel Soul" block, shared by every mod site.
   Use: <script src="https://the-steel-soul.github.io/kit/more.js" defer></script>
   It finds the page language and the current mod by itself and goes before the footer.
   To add a mod or change a text, edit only this file. */
(function(){
var R='https://the-steel-soul.github.io/',C='https://www.curseforge.com/minecraft/mc-mods/';
var Y='https://www.youtube.com/channel/UCsAi4eMKfR_omAVljLK2Q7g';
var L=['en','pt','es','zh','de','fr','ja','hi'];
var T={title:['More mods by The Steel Soul','Mais mods do The Steel Soul','Más mods de The Steel Soul','The Steel Soul 的更多模组','Weitere Mods von The Steel Soul','Plus de mods de The Steel Soul','The Steel Soul のほかのMOD','The Steel Soul के और मॉड'],
all:['See all mods','Ver todos os mods','Ver todos los mods','查看全部模组','Alle Mods ansehen','Voir tous les mods','すべてのMODを見る','सभी मॉड देखें'],
yt:['Videos on YouTube', 'Vídeos no YouTube', 'Videos en YouTube', 'YouTube 视频', 'Videos auf YouTube', 'Vidéos sur YouTube', 'YouTubeの動画', 'YouTube पर वीडियो']};
var M={
'potion-belt':['Potion Belt',['Potions on your waist, one key away.','Poções na cintura, a uma tecla de distância.','Pociones en la cintura, a una tecla de distancia.','药水挂在腰间，一键即用。','Tränke am Gürtel, nur eine Taste entfernt.','Des potions à la ceinture, à une touche de distance.','ポーションを腰に。キーひとつで使える。','कमर पर पोशन, बस एक कुंजी दूर।']],
'explorers-belt':["Explorer's Belt",['Tools and throwables on your waist.','Ferramentas e arremessáveis na cintura.','Herramientas y arrojadizos en la cintura.','工具和投掷物，随身挂在腰间。','Werkzeuge und Wurfobjekte am Gürtel.','Outils et projectiles à la ceinture.','道具も投げ物も腰にまとめて。','औज़ार और फेंकने वाली चीज़ें कमर पर।']],
'inventory-remember':['Inventory Remember',['Your items go back to their original slots after you die.','Depois da morte, seus itens voltam para os slots de antes.','Al morir, tus objetos vuelven a sus espacios de antes.','死亡后捡回的物品会回到原来的格子。','Nach dem Tod kehren deine Items in ihre alten Slots zurück.','Après la mort, vos objets reprennent leur place.','死んでも、拾ったアイテムは元のスロットに戻る。','मरने के बाद आइटम अपने पुराने स्लॉट में लौटते हैं।'],1],
'ender-compass-waystones':['Ender Compass Waystones',['A waystone network inside the vanilla Compass.','Uma rede de teleporte dentro da bússola do jogo.','Una red de teletransporte dentro de la brújula del juego.','把传送网络装进原版指南针。','Ein Teleportnetz im normalen Kompass.','Un réseau de téléportation dans la boussole du jeu.','いつものコンパスがテレポート網になる。','गेम के कंपास में ही टेलीपोर्ट नेटवर्क।']],
'the-vanilla-tweaks':['The Vanilla Tweaks',['Small upgrades for things you already own.','Pequenas melhorias para o que você já tem.','Pequeñas mejoras para lo que ya tienes.','为你已有的物品带来小改进。','Kleine Verbesserungen für das, was du schon hast.','De petites améliorations pour ce que vous avez déjà.','手持ちのアイテムがちょっと便利に。','जो आपके पास है, उसमें छोटे सुधार।']],
'spawner-upgrades':['Spawner Upgrades',['Activate spawners, carry them and upgrade them with trims, mob heads and music discs.', 'Ative spawners, leve com você e melhore com moldes, cabeças de mob e discos.', 'Activa generadores, llévalos contigo y mejóralos con moldes, cabezas y discos.', '激活刷怪笼，随身带走，并用纹饰模板、生物头颅和唱片升级。', 'Spawner aktivieren, mitnehmen und mit Vorlagen, Köpfen und Schallplatten aufrüsten.', 'Activez des générateurs, emportez-les et améliorez-les avec des modèles, des têtes et des disques.', 'スポナーを起動して持ち運び、型・モブの頭・レコードで強化。', 'स्पॉनर चालू करें, साथ ले जाएँ और ट्रिम, सिर व डिस्क से बेहतर बनाएँ।']],
'craftpedia':['Craftpedia',['Recipes, drops, ores and potions in one search.','Receitas, drops, minérios e poções numa busca só.','Recetas, drops, minerales y pociones en una sola búsqueda.','配方、掉落、矿石和药水，一次搜到。','Rezepte, Drops, Erze und Tränke in einer Suche.','Recettes, butins, minerais et potions en une recherche.','レシピも戦利品も鉱石もポーションも、まとめて検索。','रेसिपी, ड्रॉप, अयस्क और पोशन एक ही खोज में।']],
'mega-shields':['Mega Shields',['A full armory of shields, each with its own power.','Um arsenal de escudos, cada um com seu poder.','Un arsenal de escudos, cada uno con su poder.','一整套盾牌，每一面都有自己的能力。','Ein Arsenal an Schilden, jeder mit eigener Kraft.','Un arsenal de boucliers, chacun avec son pouvoir.','それぞれ違う力を持つ盾がずらり。','ढालों का पूरा भंडार, हर एक की अपनी शक्ति।']],
'steel-soul-archery':['Steel Soul Archery',['Bows, arrows and quivers you build part by part.','Arcos, flechas e aljavas montados peça por peça.','Arcos, flechas y carcajs que montas pieza a pieza.','弓、箭和箭袋，由你逐件组装。','Bögen, Pfeile und Köcher, Teil für Teil gebaut.','Arcs, flèches et carquois assemblés pièce par pièce.','弓も矢も矢筒も、パーツから組み立てる。','धनुष, तीर और तरकश, हिस्सा-दर-हिस्सा बनाएँ।']],
'steel-soul-combat':['Steel Soul Combat',['Swords, axes, hammers and spears you build part by part.','Espadas, machados, martelos e lanças montados peça por peça.','Espadas, hachas, martillos y lanzas que montas pieza a pieza.','剑、斧、锤和矛，由你逐件组装。','Schwerter, Äxte, Hämmer und Speere, Teil für Teil gebaut.','Épées, haches, marteaux et lances assemblés pièce par pièce.','剣も斧もハンマーも槍も、パーツから組み立てる。','तलवार, कुल्हाड़ी, हथौड़े और भाले, हिस्सा-दर-हिस्सा बनाएँ।']],
'create-elixir-gear':['Create: Elixir Gear',['A steampunk exosuit for Create that injects potions.','Um exoesqueleto steampunk para o Create que injeta poções.','Un exoesqueleto steampunk para Create que inyecta pociones.','适用于 Create 的蒸汽朋克外骨骼，可注射药水。','Ein Steampunk-Exoskelett für Create, das Tränke injiziert.','Un exosquelette steampunk pour Create qui injecte des potions.','ポーションを注射する、Create用スチームパンク外骨格。','Create के लिए स्टीमपंक एक्सोसूट, जो पोशन इंजेक्ट करता है।']]};
var S={
'potion-belt':['explorers-belt','inventory-remember','create-elixir-gear','craftpedia'],
'explorers-belt':['potion-belt','inventory-remember','ender-compass-waystones','craftpedia'],
'ender-compass-waystones':['explorers-belt','inventory-remember','the-vanilla-tweaks','craftpedia'],
'the-vanilla-tweaks':['spawner-upgrades','ender-compass-waystones','inventory-remember','craftpedia'],
'spawner-upgrades':['the-vanilla-tweaks','inventory-remember','craftpedia','potion-belt'],
'craftpedia':['inventory-remember','potion-belt','the-vanilla-tweaks','create-elixir-gear'],
'mega-shields':['steel-soul-archery','potion-belt','explorers-belt','inventory-remember','craftpedia'],
'steel-soul-archery':['steel-soul-combat','mega-shields','potion-belt','explorers-belt'],
'steel-soul-combat':['steel-soul-archery','mega-shields','potion-belt','inventory-remember'],
'create-elixir-gear':['potion-belt','craftpedia','explorers-belt','inventory-remember'],
'steel-soul-mounts':['steel-soul-archery','mega-shields','the-vanilla-tweaks','inventory-remember'],
'villagers-kingdom':['steel-soul-archery','mega-shields','craftpedia','inventory-remember']};
function run(){
 var old=document.getElementById('tss-more');if(old){if(old.lang===(L[Math.max(0,L.indexOf((document.documentElement.lang||'en').slice(0,2)))]))return;old.remove()}
 var slug=(location.pathname.split('/')[1]||''),l=(document.documentElement.lang||'en').slice(0,2),i=Math.max(0,L.indexOf(l)),p=i?L[i]+'/':'';
 var list=S[slug]||['inventory-remember','potion-belt','ender-compass-waystones','the-vanilla-tweaks'];
 var h=document.createElement('div');h.id='tss-more';h.lang=L[i];
 var r=h.attachShadow({mode:'open'});
 r.innerHTML='<style>:host{display:block;background:#15171c;color:#eceae4;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;text-align:left}'+
 '.w{max-width:1120px;margin:0 auto;padding:56px 20px}.h{display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline;justify-content:space-between;margin:0 0 20px}h2{font-size:26px;line-height:1.25;margin:0;font-weight:700;color:inherit}'+
 '.l{display:flex;flex-wrap:wrap;gap:0 24px}'+
 'ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}a{color:inherit}.h a{color:#e8b64c;text-underline-offset:3px;padding:8px 0}'+
 'li a{display:flex;flex-direction:column;gap:6px;height:100%;box-sizing:border-box;padding:16px;background:#20232b;border:2px solid #343945;text-decoration:none}li a:hover{border-color:#e8b64c}a:focus-visible{outline:3px solid #e8b64c;outline-offset:2px}'+
 'img{width:72px;height:72px;object-fit:contain;image-rendering:auto;margin-bottom:4px}b{font-size:17px;line-height:1.3}span{font-size:15px;color:#b9bcc6}'+
 '@media(max-width:860px){ul{grid-template-columns:1fr 1fr}}@media(max-width:480px){.w{padding:40px 16px}ul{grid-template-columns:1fr}li a{display:grid;grid-template-columns:56px 1fr;column-gap:14px;row-gap:2px}img{width:56px;height:56px;grid-row:1/3;margin:0}}</style>'+
 '<div class="w"><div class="h"><h2>'+T.title[i]+'</h2><div class="l"><a href="'+R+p+'">'+T.all[i]+'</a><a href="'+Y+'">'+T.yt[i]+'</a></div></div><ul>'+list.map(function(s){var m=M[s];return '<li><a href="'+(m[2]?C+s:R+s+'/'+p)+'"><img src="'+R+'a/'+s+'.webp" alt="" width="72" height="72" loading="lazy"><b>'+m[0]+'</b><span>'+m[1][i]+'</span></a></li>'}).join('')+'</ul></div>';
 var f=[].slice.call(document.querySelectorAll('footer')).pop();
 if(f&&f.parentNode)f.parentNode.insertBefore(h,f);else document.body.appendChild(h);
}
function start(){run();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,60)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang'],childList:true,subtree:false});new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,60)}).observe(document.body,{childList:true})}
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
