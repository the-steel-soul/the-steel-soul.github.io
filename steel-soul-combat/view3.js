// 3D viewers: bosses, Royal weapons and every player move. Loads the engine only when one of them gets close to the screen.
(function(){
var base=window.SITE_BASE||'',X=window.TX,V='?v=11',boxes=[].slice.call(document.querySelectorAll('.view3')),still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,loading=null;
// boss camera: distance, height; loose weapons the same
var CAM={sentinel:[355,45],viking:[238,31],drowned:[215,29],brute:[215,26],ender:[310,39],w_sword:[200,26],w_axe:[165,15],w_spear:[205,16],w_gaunt:[118,-13],w_mace:[212,9]},YAW={w_gaunt:1.2};
var PARTS=['vendor/three.min.js','engine/bosses.js','engine/sprites.js','engine/boss-view.js','engine/boss-body.js','engine/boss-rig.js','engine/boss-chars.js','engine/boss-anim.js','engine/anims.js','engine/player.js'];
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=base+u+V;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function load(){return loading||(loading=PARTS.reduce(function(p,u){return p.then(function(){return js(u)})},Promise.resolve()))}
function $$(el,q){return [].slice.call(el.querySelectorAll(q))}
function press(l,on){l.forEach(function(b){var s=on(b);b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)})}
// shared stage: size, drag, keys, loop only while visible
// no 3D in this browser: the moves have no still picture here, so the whole section leaves
function off(el){el.classList.add('no3d');if(el.id==='moves3'){el.closest('section').hidden=true;$$(document,'nav a[href="#moves"]').forEach(function(a){a.hidden=true})}}
function stage(el,o){var cv=el.querySelector('canvas'),s={yaw:-.5,held:null,ready:false,on:false,t:0,play:!still},last=0;
 try{s.v=new BossView(cv,base+'assets/img/',function(){s.ready=true;s.frame()})}catch(e){off(el);return null}
 s.frame=function(){if(s.ready)o.draw(s)};
 function size(){var r=cv.getBoundingClientRect(),q=Math.min(2,window.devicePixelRatio||1);s.v.size(Math.round(r.width*q),Math.round(r.height*q));s.frame()}
 function loop(now){if(!s.on)return;var d=Math.min(.05,(now-last)/1000);last=now;if(s.play){s.t+=d;if(o.tick)o.tick(s,d)}s.frame();requestAnimationFrame(loop)}
 cv.addEventListener('pointerdown',function(e){s.held=[e.clientX,s.yaw];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',function(e){if(s.held){s.yaw=s.held[1]-(e.clientX-s.held[0])*.011;s.frame()}});['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){s.held=null})});
 cv.tabIndex=0;cv.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){s.yaw+=e.key==='ArrowLeft'?-.2:.2;s.frame();e.preventDefault()}});
 s.run=function(){size();addEventListener('resize',size);new IntersectionObserver(function(es){var n=es[0].isIntersecting;if(n&&!s.on){s.on=true;last=performance.now();requestAnimationFrame(loop)}else if(!n)s.on=false}).observe(cv)};
 el.view=s;return s}
function arms(el){var k,s=stage(el,{tick:function(s){if(!s.held)s.yaw+=.006},draw:function(s){var c=CAM[k];s.v.draw('idle',1,s.yaw,{d:c[0],cy:c[1],cz:.01,solo:true,nofloor:true,el:6})}});if(!s)return;
 function pick(n){k=n;s.v.set(n);s.yaw=YAW[n]===undefined?-.5:YAW[n];press($$(el,'[data-model]'),function(b){return b.dataset.model===n});$$(el,'[data-info]').forEach(function(d){d.hidden=d.dataset.info!==n});s.frame()}
 el.addEventListener('click',function(e){var b=e.target.closest('[data-model]');if(b)pick(b.dataset.model)});pick('w_sword');s.pick=pick;s.run()}
function bosses(el){var pw=JSON.parse(el.dataset.power),k,m='idle',A,T,s=stage(el,{tick:function(s){if(s.t>=T){s.t=A.loop?s.t%T:0;if(A.H){A.H.roll();T=A.H.T}}},draw:function(s){var c=A.cam||{},b=CAM[k];s.v.draw(m,Math.min(s.t,T-.001),s.yaw,{solo:true,d:(c.d||b[0])*(c.cz>30?.92:.84),cy:c.cy||b[1],cz:c.cz||8,el:13})}});if(!s)return;
 function go(n){m=n;A=ANI[k][m];if(A.H)A.H.roll();T=A.H?A.H.T:A.T;s.t=still?(A.H?A.H.hit:A.hit?A.hit[0]:0):0;var c=A.cam||{};s.v.floor=c.fl||[4,3,c.cz>30?8:5,0];s.v.set(k);press($$(el,'[data-mode]'),function(b){return b.dataset.mode===m});s.frame()}
 function pick(n){k=n;s.yaw=.7;press($$(el,'[data-model]'),function(b){return b.dataset.model===n});$$(el,'[data-info]').forEach(function(d){d.hidden=d.dataset.info!==n});$$(el,'[data-mode]').forEach(function(b){if(b.dataset.mode==='power')b.textContent=pw[n];b.hidden=!ANI[n][b.dataset.mode]});go('idle')}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.model)pick(b.dataset.model);else if(b.dataset.mode)go(b.dataset.mode)});pick('sentinel');s.pick=pick;s.go=go;s.run()}
function moves(el){var P,a,g='seals',ch='nenhum',sel=el.querySelector('select'),L={weapons:ANIMS.arma,seals:ANIMS.selo,royal:ANIMS.royal},s=stage(el,{tick:function(s){if(s.t>=a.t)s.t%=a.t},draw:function(s){P.draw(a,s.t,s.yaw,{el:ch,pitch:13,zoom:1})}});if(!s)return;P=new Player(s.v);
 function name(x,i){return g==='weapons'?X.arms[x.id]:g==='seals'?X.seals[i][0]:X.roy[i][0]}
 function show(i){a=L[g][i];sel.value=i;s.t=still?(a.hits[0]||a.t*.4):0;s.yaw=-1;P.show(a);var d=g==='seals'?X.seals[i]:g==='royal'?X.roy[i]:null;el.querySelector('h3').textContent=name(a,i);el.querySelector('.mvd').textContent=d?d[1]:'';el.querySelector('.els2').hidden=g==='royal';s.frame()}
 function group(n){g=n;press($$(el,'[data-g]'),function(b){return b.dataset.g===n});sel.innerHTML=L[g].map(function(x,i){return '<option value="'+i+'">'+name(x,i)+'</option>'}).join('');show(0)}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.g)group(b.dataset.g);else if(b.dataset.el){ch=b.dataset.el;press($$(el,'[data-el]'),function(q){return q===b});s.frame()}else if(b.dataset.step)show((+sel.value+ +b.dataset.step+L[g].length)%L[g].length)});
 sel.onchange=function(){show(+sel.value)};group('seals');s.group=group;s.show=show;s.run()}
if(!('IntersectionObserver' in window))return;
boxes.forEach(function(el){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();load().then(function(){({arms:arms,boss:bosses,moves3:moves})[el.id](el)}).catch(function(e){off(el);console.error(e)})}},{rootMargin:'700px 0px'});io.observe(el)})
})();
