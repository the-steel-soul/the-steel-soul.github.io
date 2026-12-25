// Screen tabs, language switch and menu highlight.
(function(){
var $=function(s){return [].slice.call(document.querySelectorAll(s))},base=window.SITE_BASE||'';
$('[data-shot]').forEach(function(b){b.onclick=function(){$('[data-shot]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});var m=document.getElementById('shot');m.src=base+'assets/img/screen-'+b.dataset.shot+'.png?v=4';m.alt=b.textContent}});
var l=document.getElementById('langSel');l.onchange=function(){location.href=base+(l.value==='en'?'':l.value+'/')+location.hash};
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$('.menu a').forEach(function(a){a.classList.toggle('on',a.hash==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55%'});$('section[id]').forEach(function(s){io.observe(s)})}
})();
