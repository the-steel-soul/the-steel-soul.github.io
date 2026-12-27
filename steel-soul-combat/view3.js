// 3D viewers (bosses and Royal weapons). Loads three.js only when one of them gets close to the screen.
(function(){
var base=window.SITE_BASE||'',boxes=[].slice.call(document.querySelectorAll('.view3')),still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,loading=null;
var CAM={ender:[225,34],brute:[190,25],viking:[205,31],sentinel:[232,41],drowned:[195,30],w_sword:[200,26],w_axe:[170,13],w_spear:[212,16],w_gaunt:[122,-1],w_mace:[212,9]},YAW={w_gaunt:.9};
function js(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=base+u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function load(){return loading||(loading=js('vendor/three.min.js').then(function(){return js('bosses.js?v=4')}).then(function(){return js('boss-view.js?v=4')}))}
function start(el){var cv=el.querySelector('canvas'),arms=el.id==='arms',pw=arms?{}:JSON.parse(el.dataset.power),k,mode='idle',t0=performance.now(),yaw=-.5,spin=!still,on=false,held=null,ready=false,v;
 try{v=new BossView(cv,base+'assets/img/',function(){ready=true;frame()})}catch(e){el.classList.add('no3d');return}
 function size(){var r=cv.getBoundingClientRect(),q=Math.min(2,window.devicePixelRatio||1);v.size(Math.round(r.width*q),Math.round(r.height*q))}
 function frame(){if(!ready)return;var t=(performance.now()-t0)/1000,c=CAM[k],m=arms&&k==='w_gaunt'?'power':mode;if(still&&m==='idle')t=1;var far=k==='ender'&&m==='power';v.draw(m,t,far?yaw-.6:yaw,{d:far?380:c[0],cz:far?40:undefined,cy:c[1],solo:arms,nofloor:arms,el:arms?6:13,px:k==='sentinel'?48:42})}
 function loop(){if(!on)return;if(arms&&spin&&!held)yaw+=.006;frame();requestAnimationFrame(loop)}
 function pick(n){k=n;v.set(n);yaw=YAW[n]===undefined?-.5:YAW[n];el.querySelectorAll('[data-model]').forEach(function(b){var s=b.dataset.model===n;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});el.querySelectorAll('[data-info]').forEach(function(d){d.hidden=d.dataset.info!==n});
  var p=el.querySelector('[data-mode=power]');if(p)p.textContent=pw[n];var h=el.querySelector('[data-mode=throw]');if(h)h.hidden=n!=='viking';go('idle')}
 function go(m){mode=m;t0=performance.now();el.querySelectorAll('[data-mode]').forEach(function(b){b.classList.toggle('on',b.dataset.mode===m);b.setAttribute('aria-pressed',b.dataset.mode===m)});frame()}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.model)pick(b.dataset.model);else if(b.dataset.mode)go(b.dataset.mode)});
 cv.addEventListener('pointerdown',function(e){held=[e.clientX,yaw];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',function(e){if(held){yaw=held[1]-(e.clientX-held[0])*.011;if(still)frame()}});['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){held=null})});
 cv.tabIndex=0;cv.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){yaw+=e.key==='ArrowLeft'?-.2:.2;frame();e.preventDefault()}});
 size();addEventListener('resize',function(){size();frame()});pick(el.querySelector('[data-model]').dataset.model);el.view={go:go,pick:pick};
 new IntersectionObserver(function(es){var n=es[0].isIntersecting;if(n&&!on){on=true;loop()}else if(!n)on=false}).observe(cv)}
if(!('IntersectionObserver' in window))return;
boxes.forEach(function(el){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();load().then(function(){start(el)}).catch(function(){el.classList.add('no3d')})}},{rootMargin:'700px 0px'});io.observe(el)})
})();
