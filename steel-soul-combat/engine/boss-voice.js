// Voice, heartbeat and captions for the boss moves.
(function(){
var N=['intro_1','intro_2','intro_3','again','phase','defeat'],C={},now=null,ac=null;
function a(n,i){var k=n+i;if(!C[k]){C[k]=new Audio(BossVoice.base+VOZF[n]+'_'+N[i]+'.mp3');C[k].preload='auto'}return C[k]}
function thump(at,f,g){var o=ac.createOscillator(),v=ac.createGain();o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(28,at+.16);v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(g,at+.015);v.gain.exponentialRampToValueAtTime(.0001,at+.26);o.connect(v);v.connect(ac.destination);o.start(at);o.stop(at+.3)}
var BossVoice=window.BossVoice={base:'',on:true,
 warm:function(n){for(var i=0;i<3;i++)a(n,i)},
 stop:function(){if(now){try{now.pause()}catch(e){}}now=null},
 // called every frame with the time before and after
 tick:function(n,A,t0,t1,sp){if(!this.on)return;if(A.say)A.say.forEach(function(s){if(t0<=s[0]&&t1>s[0]||t0>t1&&s[0]<t1){if(now&&!now.paused&&!now.ended&&A.T<8)return;BossVoice.stop();now=a(n,s[1]);now.playbackRate=sp;now.currentTime=0;var p=now.play();if(p&&p.catch)p.catch(function(){})}});
  if(A.beat&&Math.floor(t0/1.2)!==Math.floor(t1/1.2)){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();thump(ac.currentTime+.06,74,.7);thump(ac.currentTime+.3,58,.5)}catch(e){}}},
 // index of the line on screen
 line:function(n,A,t){var r=-1;(A.say||[]).forEach(function(s){if(t>=s[0]-.05&&t<s[0]+VOZ[n][s[1]].length/20+.15)r=s[1]});return r}};
// lines outside the intro
[['sentinel',1.0,.5],['viking',1.0,.4],['drowned',1.0,.3],['brute',2.1,.3],['ender',.95,.3]].forEach(function(q){ANI[q[0]].phase.say=[[q[0]==='brute'?3.45:q[1],4]];ANI[q[0]].death.say=[[q[2],5]]});
})();
// captions, title card and cinema bars over a canvas
(function(){
var css=document.createElement('style');css.textContent='.bvw{position:relative;overflow:hidden}.bvw i.br{position:absolute;left:0;right:0;height:0;background:#000;transition:height .35s;pointer-events:none}.bvw i.br.t{top:0}.bvw i.br.d{bottom:0}.bvw.cine i.br{height:9%}.bvw .cap{position:absolute;left:4%;right:4%;bottom:11%;margin:0;text-align:center;font:500 clamp(15px,2.3vw,22px)/1.3 Rubik,"Noto Sans Devanagari",system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 #000,0 0 8px #000,0 0 3px #000;text-wrap:balance;pointer-events:none}.bvw .cap small{display:block;font-size:.72em;font-weight:400;opacity:.82}.bvw .card{position:absolute;left:0;right:0;top:14%;margin:0;text-align:center;opacity:0;transition:opacity .4s;pointer-events:none;text-shadow:0 3px 0 #000,0 0 14px #000}.bvw .card.on{opacity:1}.bvw .card b{display:block;font:400 clamp(34px,6.4vw,64px)/.95 "Jersey 10",Rubik,"Noto Sans Devanagari",sans-serif;color:#fff}.bvw .card span{font:400 clamp(20px,3vw,30px)/1.1 "Jersey 10",Rubik,"Noto Sans Devanagari",sans-serif}';document.head.appendChild(css);
BossVoice.mount=function(cv){var w=cv.parentNode;if(!w.classList.contains('bvw')){w=document.createElement('div');w.className='bvw';cv.parentNode.insertBefore(w,cv);w.appendChild(cv)}
 var h='<i class="br t"></i><i class="br d"></i><p class="card"><b></b><span></span></p><p class="cap" aria-live="polite"></p>';w.insertAdjacentHTML('beforeend',h);var cap=w.querySelector('.cap'),card=w.querySelector('.card'),last=-2;
 return {show:function(n,A,t,lang,name,title,col){var c=!!(A&&A.cine),i=A?BossVoice.line(n,A,t):-1,k=n+i;w.classList.toggle('cine',c);if(k!==last){last=k;cap.textContent=i<0?'':(FALAS[lang]||FALAS.en)[n][i];if(i>=0&&lang==='pt'&&this.both){var s=document.createElement('small');s.textContent=FALAS.en[n][i];cap.appendChild(s)}}var on=c&&t>=A.card[0]&&t<=A.card[1];if(on){card.firstChild.textContent=name;card.lastChild.textContent=title;card.lastChild.style.color=col}card.classList.toggle('on',on)}}};
})();
