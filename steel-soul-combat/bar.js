// Boss bars: the same sheet and rules as the mod. Sheet 256x64: frame 232x31, life strips 182x5 at 32 phase 1, 38 phase 2, 44 empty.
(function(){
var Z=4,X=25,Y=13,W=182,H=5;
document.querySelectorAll('[data-bar]').forEach(function(el){
 var cv=el.querySelector('canvas'),c=cv.getContext('2d'),r=el.querySelector('input'),o=el.querySelector('output'),hp=+el.dataset.hp,im=new Image(),trail=+r.value/100,wait=0,on=false,last=0,wd=function(v){return v<=0?0:Math.max(1,Math.round(v*W))};
 cv.width=232*Z;cv.height=31*Z;
 function strip(y,w){if(w>0)c.drawImage(im,0,y,w,H,X*Z,Y*Z,w*Z,H*Z)}
 function draw(){var v=+r.value/100;c.imageSmoothingEnabled=false;c.clearRect(0,0,cv.width,cv.height);strip(44,W);if(trail>v){c.fillStyle='#ece6dc';c.fillRect(X*Z,Y*Z,wd(trail)*Z,H*Z)}strip(v<=.5?38:32,wd(v));c.drawImage(im,0,0,232,31,0,0,232*Z,31*Z);o.textContent=Math.round(hp*v)+' / '+hp}
 function loop(t){var d=Math.min(.05,(t-last)/1000),v=+r.value/100;last=t;if(trail>v){var m=Math.max(0,d-wait);wait=Math.max(0,wait-d);trail=Math.max(v,trail-m*.35)}else trail=v;draw();if(trail>v)requestAnimationFrame(loop);else on=false}
 r.addEventListener('input',function(){wait=.45;if(!on){on=true;last=performance.now();requestAnimationFrame(loop)}});
 im.onload=draw;im.src=el.dataset.src});
})();
