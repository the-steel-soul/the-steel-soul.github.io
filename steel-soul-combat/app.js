// Weapon builder, weapon grid, screen tabs, language switch and menu highlight.
(function(){
var $=function(s){return [].slice.call(document.querySelectorAll(s))},id=function(i){return document.getElementById(i)},base=window.SITE_BASE||'',D=window.D,X=window.TX;
var P={H:D.H,D:D.H,C:D.H,S:D.S,W:D.W,F:D.F},CHAIN=['iron','copper','gold','netherite'];
// materials that do not fit a part
var NO={wood:['rapier','heavy_rapier','short_spear','spear','dual_katars'],stone:['rapier','heavy_rapier','dual_katars'],quartz:['war_hammer','great_hammer'],bone:['war_hammer','great_hammer']};
['wood','stone','copper','bone'].forEach(function(k){NO[k]=(NO[k]||[]).concat('shield_gauntlets')}); // from iron up; only the Royal pair is netherite only
var by={};D.arms.forEach(function(a){by[a.id]=a});
var royal=function(i){return i.indexOf('royal')===0};
function mats(part,arm){if(part==='C')return CHAIN;return Object.keys(P[part]).filter(function(m){return !((part==='H'||part==='D')&&NO[m]&&NO[m].indexOf(arm)>=0)})}
function draw(c,g,m,own){var n=g.length,x=c.getContext('2d');c.width=c.height=n;g.forEach(function(r,j){[].forEach.call(r,function(q,i){if(q==='.')return;var v=q.charCodeAt(0)-256,k=D.role[Math.floor(v/7)];x.fillStyle=own?own[v]:(P[k][m[k]]||P[k][Object.keys(P[k])[0]])[v%7];x.fillRect(i,j,1,1)})})}
function icon(m){return '<i class="ic" style="--n:'+D.icon.indexOf(m)+'"></i>'}
function btn(m,on,extra){return '<button type="button" class="mat" title="'+X.mat[m]+'" aria-label="'+X.mat[m]+'" aria-pressed="'+on+'" data-m="'+m+'"'+(extra||'')+'>'+icon(m)+'</button>'}
var cur='longsword',sty='kite',m={H:'diamond',D:'netherite',C:'iron',S:'end_rod',W:'leather',F:'gold'};
function num(v){v=String(v);return X.comma?v.replace('.',','):v}
function build(){var a=by[cur],sg=cur==='shield_gauntlets',v=sg?a.sty[sty]:a,g=a.c?a.b||a.g:v.g,u={};
 if(!a.c)g.join('').replace(/[^.]/g,function(q){u[D.role[Math.floor((q.charCodeAt(0)-256)/7)]]=1});
 ['H','D','C','S','W','F'].forEach(function(k){if(u[k]){var l=mats(k,cur);if(l.indexOf(m[k])<0)m[k]=l[0]}});
 id('arm').value=cur;draw(id('big'),g,m,a.c);
 id('hand').hidden=!!a.c||!v.b;if(!a.c&&v.b){draw(id('held'),v.b,m);id('held').style.width=v.b.length*3+'px'}
 id('parts').innerHTML=(sg?'<div class="part"><h4>'+X.sty.t+': <span>'+X.sty[sty]+'</span></h4><div class="tabs">'+['tower','kite','round'].map(function(k){return '<button type="button" class="btn alt sm'+(k===sty?' on':'')+'" data-sty="'+k+'" aria-pressed="'+(k===sty)+'">'+X.sty[k]+'</button>'}).join('')+'</div></div>':'')+['H','D','C','S','W','F'].filter(function(k){return u[k]&&!royal(cur)}).map(function(k){return '<div class="part"><h4>'+X.part[k]+': <span>'+X.mat[m[k]]+'</span></h4><div class="mats">'+mats(k,cur).map(function(v){return btn(v,v===m[k],' data-k="'+k+'"')}).join('')+'</div></div>'}).join('');
 var s=sg?D.sg[sty]:D.st[cur];id('stats').innerHTML=s?s.map(function(v,i){return '<div><dt>'+X.s[i]+'</dt><dd>'+(i===6&&v>0?'+':'')+num(v)+(i>2?'%':'')+'</dd></div>'}).join(''):'';
 id('statNote').textContent=royal(cur)?X.royal:X.iron}
var fam=[D.bens.blade,D.bens.axe,D.bens.heavy,D.bens.pole,D.bens.fist,D.arms.map(function(a){return a.id}).filter(royal)];
id('arm').innerHTML=fam.map(function(l,i){return '<optgroup label="'+X.fam[i]+'">'+l.map(function(a){return '<option value="'+a+'">'+X.arms[a]+'</option>'}).join('')+'</optgroup>'}).join('');
id('arm').onchange=function(){cur=this.value;build()};
id('parts').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.sty){sty=b.dataset.sty;build();id('parts').querySelector('[data-sty="'+sty+'"]').focus({preventScroll:true});return}var k=b.dataset.k,v=b.dataset.m;m[k]=v;build();id('parts').querySelector('[data-k="'+k+'"][data-m="'+v+'"]').focus({preventScroll:true})};
id('rnd').onclick=function(){var r=function(l){return l[Math.floor(Math.random()*l.length)]},l=D.arms.filter(function(a){return !royal(a.id)});cur=r(l).id;sty=r(['tower','kite','round']);['H','D','C','S','W','F'].forEach(function(k){m[k]=r(mats(k,cur))});build()};
build();
var PAIR=['dual_daggers','dual_axes','knuckles','combat_gauntlets','dual_tonfas','dual_katars'];
id('fams').innerHTML=fam.map(function(l,i){return '<h3 class="mt-s">'+X.fam[i]+'</h3><div class="fam">'+l.map(function(a){var c='<canvas data-a="'+a+'" class="'+(by[a].c?'lg':'')+'"></canvas>';return '<button type="button" class="cel" data-go="'+a+'"><span class="pr">'+c+(PAIR.indexOf(a)>=0?c:'')+'</span>'+X.arms[a]+'</button>'}).join('')+'</div>'}).join('');
function paint(h){$('[data-a]').forEach(function(c){var a=by[c.dataset.a],s=a.id==='shield_gauntlets';draw(c,a.c?a.b||a.g:a.g,{H:s&&h==='copper'?'iron':h,D:s&&h==='copper'?'iron':h,C:'iron',S:'stick',W:'leather',F:'iron'},a.c)});$('[data-man]').forEach(function(c){var k=h==='copper'?'iron':h;draw(c,by.shield_gauntlets.sty[c.dataset.man].g,{H:k,D:k,W:'leather',F:'iron'})});id('metal').innerHTML=['iron','copper','gold','diamond','netherite','obsidian','amethyst','prismarine'].map(function(v){return btn(v,v===h)}).join('')}
paint('iron');
id('metal').onclick=function(e){var b=e.target.closest('button');if(b){var v=b.dataset.m;paint(v);id('metal').querySelector('[data-m="'+v+'"]').focus({preventScroll:true})}};
id('fams').onclick=function(e){var b=e.target.closest('[data-go]');if(b){cur=b.dataset.go;build();id('build').scrollIntoView()}};
$('[data-pick]').forEach(function(b){b.onclick=function(){cur='shield_gauntlets';sty=b.dataset.pick;build();id('build').scrollIntoView()}});
$('[data-shot]').forEach(function(b){b.onclick=function(){$('[data-shot]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});var s=id('shot');s.src=base+'assets/img/screen-'+b.dataset.shot+'-'+s.dataset.lang+'.png?v=18';s.alt=b.textContent}});
function jump(){var e=location.hash&&id(location.hash.slice(1));if(e)e.scrollIntoView({behavior:'instant'})}jump();addEventListener('load',function(){jump();if(document.fonts)document.fonts.ready.then(jump)});
var l=id('langSel');l.onchange=function(){location.href=base+(l.value==='en'?'':l.value+'/')+location.hash};
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$('.menu a').forEach(function(a){a.classList.toggle('on',a.hash==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55%'});$('section[id]').forEach(function(s){io.observe(s)})}
})();
