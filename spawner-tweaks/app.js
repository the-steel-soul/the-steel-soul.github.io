// Sound board, disc test, screen tabs and language switch.
(function(){
var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var base=window.SITE_BASE||'',ctx,master,buf={},now=null,loop=null,turn={};
function audio(){
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination);vol()}
  if(ctx.state==='suspended')ctx.resume();
}
function vol(){var v=document.getElementById('vol');if(master)master.gain.value=v?Math.pow(v.value/100,1.6):1}
function load(id){
  if(buf[id])return buf[id];
  var raw=window.SOUND_DATA?Promise.resolve(Uint8Array.from(atob(window.SOUND_DATA[id]),function(c){return c.charCodeAt(0)}).buffer)
    :fetch(base+'assets/snd/'+id+'.mp3').then(function(r){if(!r.ok)throw Error(r.status);return r.arrayBuffer()});
  return buf[id]=raw.then(function(b){return new Promise(function(ok,no){ctx.decodeAudioData(b,ok,no)})}).catch(function(e){delete buf[id];throw e});
}
function end(n){if(!n)return;try{n.src.onended=null;n.src.stop()}catch(e){}n.btn.classList.remove('on');n.btn.setAttribute('aria-pressed','false');if(n.anim)n.anim.cancel()}
$('.snd').forEach(function(b){b.onclick=function(){
  audio();var same=now&&now.btn===b;end(now);now=null;if(same&&b.dataset.loop)return;
  var id=b.dataset.id,n=+b.dataset.n;if(n>1){turn[id]=((turn[id]||0)%n)+1;id+='_'+turn[id]}
  var me=now={btn:b};b.classList.add('on');b.setAttribute('aria-pressed','true');
  load(id).then(function(a){
    if(now!==me)return;var s=ctx.createBufferSource();s.buffer=a;
    if(b.dataset.loop){s.loop=true;s.loopStart=.1;s.loopEnd=6.1}
    s.connect(master);s.onended=function(){if(now===me){end(me);now=null}};s.start(0,b.dataset.loop?.1:0);me.src=s;
    var bar=b.querySelector('i');if(bar.animate)me.anim=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:(b.dataset.loop?6:a.duration)*1000,iterations:b.dataset.loop?Infinity:1});
  }).catch(function(){if(now===me){b.classList.remove('on');now=null}});
}});
var v=document.getElementById('vol');if(v)v.oninput=vol;
// disc test: volume = 1 - discs / 23, the same rule planned for the mod
var r=document.getElementById('discs'),pb=document.getElementById('ddplay'),out=document.getElementById('noise');
function level(){var k=+r.value,p=1-k/23;out.textContent=out.dataset.t+' '+Math.round(p*100)+'%';$('.dslots img').forEach(function(m,i){m.classList.toggle('in',i<k)});if(loop&&loop.g)loop.g.gain.setTargetAtTime(p,ctx.currentTime,.03)}
if(r){r.oninput=level;level();pb.onclick=function(){
  audio();if(loop){if(loop.s)loop.s.stop();loop=null;pb.textContent=pb.dataset.play;return}
  var me=loop={};pb.textContent=pb.dataset.stop;
  load('preview_mob').then(function(a){if(loop!==me)return;var s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=a;s.loop=true;s.connect(g);g.connect(master);me.s=s;me.g=g;g.gain.value=1-r.value/23;s.start()})
   .catch(function(){loop=null;pb.textContent=pb.dataset.play});
}}
$('[data-shot]').forEach(function(b){b.onclick=function(){$('[data-shot]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});var m=document.getElementById('shot');m.src=base+'assets/img/screen-'+b.dataset.shot+'.png';m.alt=b.textContent}});
var l=document.getElementById('langSel');if(l)l.onchange=function(){location.href=base+(l.value==='en'?'':l.value+'/')+location.hash};
if(base===''&&!l)return;
if('IntersectionObserver' in window&&l){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$('.menu a').forEach(function(a){a.classList.toggle('on',a.hash==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55%'});$('section[id]').forEach(function(s){io.observe(s)})}
})();
