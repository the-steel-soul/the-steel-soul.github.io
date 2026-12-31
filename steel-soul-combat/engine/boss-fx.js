// Effects of the bosses: fire, water, wind, lightning, light and darkness. Pixel sprites drawn here, no picked textures.
(function(){
var T=window.THREE,D=Math.PI/180,PI2=Math.PI*2,H=function(i,s){var h=Math.sin(i*127.1+(s||0)*311.7)*43758.5453;return h-Math.floor(h)},cl=function(x){return x<0?0:x>1?1:x},V=function(x,y,z){return new T.Vector3(x,y,z)};
var PAL={fire:['#7a1d08','#c43a0c','#f0781a','#ffc043','#fff3b0'],soul:['#063a44','#0f7f8c','#29dfeb','#8ff6f4','#ffffff'],blue:['#0d2f8a','#1c62e0','#4aa8ff','#a8e0ff','#ffffff'],water:['#123f66','#1f6f9c','#3aa3c4','#8adbe6','#f2ffff'],void:['#2b0f45','#5c2496','#9a4fdc','#d39cff','#ffffff'],wind:['#7f98a6','#a9c0cc','#cfe0e8','#ecf6fa','#ffffff'],smoke:['#2a2628','#433d40','#625a5e','#857c80','#aaa0a4'],gold:['#7a4a08','#c4860f','#f3c02c','#ffe98a','#ffffff'],dirt:['#33251a','#4c3827','#6b5038','#8a6b4c','#a98a66'],leaf:['#2c3a14','#48591c','#6b7f2a','#b0782a','#d9a13c'],green:['#1c4a1a','#3a8a2a','#7fd84a','#c8ff8a','#ffffff']};
// shapes: f(x,y,k) on 16x16, centre 0,0; k = age 0..1. returns tone 0..4 or -1
var SH={
flame:function(x,y,k,n){var w=5.6*(1-k*.55),u=(y+8)/16,r=w*Math.pow(Math.sin(Math.min(1,u*1.15+.06)*3.05),.8)*(1-.35*u);x+=Math.sin(u*5+k*9)*1.6*u;var d=Math.abs(x)/Math.max(.2,r);if(u>1-k*.35||d>1||(k>.6&&H(x+y*17,n)<k*.7))return -1;return Math.round(4.2-d*2.2-u*1.4-k*2.2)},
puff:function(x,y,k,n){var d=Math.hypot(x,y),R=3.4+k*4;if(d>R+(H(Math.round(Math.atan2(y,x)*3),n)-.5)*1.6)return -1;if(H(x*3+y*31,n+1)<(k-.45)*1.5)return -1;return Math.round(3.4-d/R*1.6-(y<0?.8:0)-k*1.4)},
drop:function(x,y,k){var r=2.6-Math.max(0,y)*.62;if(y<-3||y>4||Math.abs(x)>r||y<0&&Math.hypot(x,y)>2.9)return -1;return x<0&&y<1&&y>-2?4:Math.abs(x)>1.4?1:2},
foam:function(x,y,k,n){var d=Math.hypot(x,y),R=2+k*4.6;if(d>R||H(x*5+y*13,n)<k*.85)return -1;return d>R-1.5?4:3},
bub:function(x,y,k){var d=Math.hypot(x+.5,y+.5);return d<4.4&&d>3.1?3:d<=3.1&&x<-.5&&y>.5&&d>1.6&&d<2.6?4:-1},
spark:function(x,y,k){x+=.5;y+=.5;var a=Math.abs(x),b=Math.abs(y),R=7*(1-k);if((a<1&&b<R)||(b<1&&a<R))return a+b<R*.45?4:3;return a<2&&b<2&&k<.5?3:-1},
glow:function(x,y){var d=Math.hypot(x+.5,y+.5);return d<2.6?4:d<4.4?3:d<6.2?2:d<7.8?1:-1},
halo:function(x,y){var d=Math.hypot(x+.5,y+.5);return d<7.9?1:-1},
soul:function(x,y,k,n){var X=x+Math.sin(y*.7+k*8)*1.1,w=y>2?3:3-(2-y)*.34;if(y<-7||y>5||Math.abs(X)>w||y>3&&Math.abs(X)>2)return -1;if(k>.55&&H(x*7+y*3,n)<(k-.5)*1.8)return -1;if((Math.round(X)===-1||Math.round(X)===1)&&y>=1&&y<=2)return 0;return y>0?3:y>-4?2:1},
gust:function(x,y,k){var a=Math.atan2(y,x)/PI2+.5,d=Math.hypot(x,y),R=3+k*4.4;if(Math.abs(d-R)>.75)return -1;a=(a+k*.7)%1;return a<.62?(a<.15?1:a<.5?4:2):-1},
mote:function(x,y,k){var r=Math.max(1,Math.round(3-k*2));x=Math.floor(x);y=Math.floor(y);return x>=-r&&x<r&&y>=-r&&y<r?(x===-r||y===-r||x===r-1||y===r-1?2:4):-1},
leaf:function(x,y,k){var u=(x+y)*.7,v=(x-y)*.7*(1.2+Math.abs(Math.sin(k*9))*2);return Math.abs(u)<5&&Math.abs(v)<3.2-Math.abs(u)*.5?(Math.abs(v)<.7?1:3):-1},
chip:function(x,y,k){return Math.abs(x)<2.4&&Math.abs(y)<2.4?(x+y>0?3:1):-1}};
var MC={},ADD={spark:1,glow:1,soul:0};
function spm(sh,pal,f,al){var key=sh+pal+f+(al||'');if(MC[key])return MC[key];var n=16,c=document.createElement('canvas');c.width=c.height=n;var g=c.getContext('2d'),p=PAL[pal];for(var y=0;y<n;y++)for(var x=0;x<n;x++){var v=SH[sh](x-7.5,7.5-y,f/5,f);if(v<0||v===undefined||v!==v)continue;g.fillStyle=p[Math.max(0,Math.min(4,v))];if(sh==='halo'){var hd=Math.hypot(x-7,y-7)/7.9;g.fillStyle=p[2];g.globalAlpha=Math.max(0,.5*(1-hd)*(1-hd)+.03)}if(sh==='glow')g.globalAlpha=[0,.12,.26,.5,.95][Math.max(0,Math.min(4,v))];g.fillRect(x,y,1,1);g.globalAlpha=1}
 var t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return MC[key]=new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:al||1,alphaTest:sh==='glow'||sh==='halo'?0:.3,blending:T.NormalBlending})}
var BM={};function bxm(c,al){var k=c+al;return BM[k]||(BM[k]=new T.MeshBasicMaterial({color:c,transparent:true,opacity:al,depthWrite:false,blending:T.NormalBlending}))}
window.BossFx=function(fx,K){
 var g=new T.Group(),sp=[],bx=[],si=0,bi=0,li=0,cub=new T.BoxGeometry(1,1,1),UP=V(0,1,0);K.S.add(g);
 var LT=[0,1,2].map(function(){var l=new T.PointLight(0xffffff,0,260,1.4);K.S.add(l);return l});
 var sea=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color:0x2f86a8,transparent:true,opacity:.62,depthWrite:false}));sea.visible=false;K.S.add(sea);
 var base=K.lights.map(function(l){return l.intensity}),dk=0;
 fx.begin=function(){si=bi=li=0;dk=0;sea.visible=false;K.R.clippingPlanes=[]};
 fx.end=function(){for(var i=si;i<sp.length;i++)sp[i].visible=false;for(i=bi;i<bx.length;i++)bx[i].visible=false;for(i=li;i<3;i++)LT[i].intensity=0;K.lights.forEach(function(l,i){l.intensity=base[i]*(1-dk*.93)});K.R.setClearColor(0x020406,dk*.94)};
 fx.sp=function(sh,pal,k,x,y,z,s,al){if(k<0||k>1||s<=0||si>900)return;var o=sp[si];if(!o){o=sp[si]=new T.Sprite(spm('mote','wind',0));g.add(o)}si++;o.material=spm(sh,pal,Math.min(5,Math.floor(k*6)),al);o.position.set(x,y,z);o.scale.set(s,s,1);o.material.rotation=0;o.visible=true};
 fx.seg=function(a,b,w,c,al){if(bi>700)return;var o=bx[bi];if(!o){o=bx[bi]=new T.Mesh(cub,bxm(c,al||1));g.add(o)}bi++;o.material=bxm(c,al||1);var d=b.clone().sub(a),l=d.length();o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());o.scale.set(w,l+w*.5,w);o.visible=true};
 fx.light=function(x,y,z,c,p,r){if(li>2||p<=0)return;var l=LT[li++];l.color.set(c);l.intensity=p*(fx.soft||1);l.distance=r||220;l.position.set(x,y,z)};
 fx.dark=function(k){dk=Math.max(dk,cl(k))};
 fx.sea=function(y,al,R){sea.visible=true;R=R||230;sea.scale.set(R,Math.max(.1,y+8),R);sea.position.set(0,(y-8)/2,10);sea.material.opacity=al||.62;K.R.clippingPlanes=[new T.Plane(V(0,1,0),8.2)]};
 // steady emitter: n alive at once, each lives `life`, born between 0 and d. fn(age 0..1, a, b, c)
 fx.em=function(t,d,n,life,fn){if(t<0||t>d+life)return;for(var i=0;i<n;i++){var c=t/life+i/n,u=c%1,q=Math.floor(c),b=t-u*life;if(b<0||b>d)continue;var s=i*7+q*131;fn(u,H(s,1),H(s,2),H(s,3),i)}};
 // one burst: n born together
 fx.bu=function(t,n,life,fn,sd){if(t<0||t>life)return;for(var i=0;i<n;i++){var l=.55+H(i,9+(sd||0))*.45,u=t/life/l;if(u<=1)fn(u,H(i,1+(sd||0)),H(i,2+(sd||0)),H(i,3+(sd||0)),t)}};
 fx.fire=function(t,d,x,y,z,r,h,n,pal){pal=pal||'fire';fx.em(t,d,n||18,.62,function(u,a,b,c){var q=a*PI2,R=r*Math.sqrt(b)*(1-u*.5);fx.sp('flame',pal,u,x+Math.cos(q)*R,y+2+u*h*(.6+c*.7),z+Math.sin(q)*R,(7+c*6)*(1-u*.45)*Math.min(1.6,.5+r*.05+h*.02))});fx.em(t-.15,d,Math.ceil((n||18)*.3),1.1,function(u,a,b,c){fx.sp('puff','smoke',u,x+(a-.5)*r*1.4,y+h*.6+u*h*1.1,z+(b-.5)*r*1.4,5+u*7,.7)});if(t>0&&t<d+.4)fx.light(x,y+h*.5,z,PAL[pal][2],(1.5+Math.sin(t*31)*.25)*cl(t/.1)*cl((d+.4-t)/.4),120+r*3)};
 fx.boom=function(t,x,y,z,r,pal){pal=pal||'fire';fx.bu(t,26,.7,function(u,a,b,c){var q=a*PI2,w=b*1.6-.3,R=r*Math.pow(u,.45)*(.5+c*.6);fx.sp('flame',pal,Math.min(1,u*1.05),x+Math.cos(q)*R*Math.cos(w),y+Math.abs(Math.sin(w))*R*.9+u*8,z+Math.sin(q)*R*Math.cos(w),(9+c*9)*(1-u*.5)*Math.max(.7,r/34))});fx.bu(t-.06,14,1.2,function(u,a,b,c){var q=a*PI2,R=r*.9*Math.pow(u,.5);fx.sp('puff',pal==='void'||pal==='soul'?pal:'smoke',u,x+Math.cos(q)*R*b,y+4+u*r*(.4+c),z+Math.sin(q)*R*b,9+u*12,.8)},4);if(t>=0&&t<.12)fx.sp('glow',pal,0,x,y+4,z,r*2.4*(1-t*3),.9);if(t>=0&&t<.6)fx.light(x,y+14,z,PAL[pal][2],3.2*Math.pow(1-t/.6,2),r*6+90)};
 fx.splash=function(t,x,z,r,n,h){fx.bu(t,n||34,.95,function(u,a,b,c,T0){var q=a*PI2,R=r*(.35+u*(.5+b*.7)),y=(h||26)*(.5+c*.8)*4*u*(1-u);fx.sp(u>.86?'foam':'drop','water',u>.86?(u-.86)*7:0,x+Math.cos(q)*R,y+1,z+Math.sin(q)*R,5+b*3)});for(var k=0;k<2;k++){var v=(t-k*.12)/.7;if(v>0&&v<1){var N=Math.round(14+r*.5);for(var i=0;i<N;i++){var q=i/N*PI2+k;fx.sp('foam','water',v,x+Math.cos(q)*r*(.4+v*1.1),2,z+Math.sin(q)*r*(.4+v*1.1),7)}}}};
 fx.drip=function(t,p,n){fx.em(t,99,n||4,.8,function(u,a,b,c){var q=p[Math.floor(a*p.length)];if(!q)return;var y=q.y-u*u*(q.y+6);if(y>.5)fx.sp('drop','water',0,q.x+(b-.5)*5,y,q.z+(c-.5)*5,3.6);else fx.sp('foam','water',cl((u-.8)*5),q.x+(b-.5)*5,1,q.z+(c-.5)*5,4)})};
 fx.wind=function(t,d,x,y,z,r,h,n){fx.em(t,d,n||12,.7,function(u,a,b,c){var q=a*PI2+u*4.2,R=r*(.6+b*.5);fx.sp('gust','wind',u,x+Math.cos(q)*R,y+c*h+u*6,z+Math.sin(q)*R,7+c*7,.85)})};
 fx.gale=function(t,x,y,z,r,pal){var u=t/.6;if(u<0||u>1)return;var N=20;for(var i=0;i<N;i++){var q=i/N*PI2,R=6+r*(1-Math.pow(1-u,2.4));fx.sp('gust',pal||'wind',u,x+Math.cos(q)*R,y+3+H(i,2)*7,z+Math.sin(q)*R,10+H(i,4)*7,.9)}};
 fx.jag=function(a,b,n,j,sd,w,c,c2){var p=a.clone(),d=b.clone().sub(a);for(var i=1;i<=n;i++){var e=a.clone().addScaledVector(d,i/n);if(i<n){e.x+=(H(i,sd)-.5)*j;e.y+=(H(i,sd+1)-.5)*j*.6;e.z+=(H(i,sd+2)-.5)*j}fx.seg(p,e,w*3.2,c,.34);fx.seg(p,e,w*1.7,c,.7);fx.seg(p,e,w*.8,c2||'#e4f5ff',1);p=e}};
 fx.sky=function(t,x,z,c,big){c=c||'#4aa8ff';big=big||1;if(t<0||t>.95)return;if(t<.34){var s=Math.floor(t*22)+Math.round(x*3+z),a=V(x+(H(s,5)-.5)*30,200,z+(H(s,6)-.5)*30),b=V(x,0,z);fx.jag(a,b,12,17*big,s,2.1*big*(1-t*1.6),c);for(var k=0;k<3;k++){var m=a.clone().lerp(b,.35+k*.18);m.x+=(H(k,s)-.5)*14;fx.jag(m,m.clone().add(V((H(k,s+7)-.5)*70,-26-H(k,s+3)*24,(H(k,s+8)-.5)*50)),5,9,s+k*9,1,c)}fx.sp('glow','blue',0,x,5,z,(54-t*80)*big,.95);fx.light(x,26,z,c,4.4*(1-t/.34)+.8,340)}
  fx.bu(t,22,.8,function(u,a,b,q){var A=a*PI2,R=(6+34*u)*big*(.5+b);fx.sp('spark','blue',u,x+Math.cos(A)*R,2+30*(.3+q)*4*u*(1-u)*.6,z+Math.sin(A)*R,7)});if(t<.7)for(k=0;k<5;k++){var A=k*1.256+Math.floor(t*16)*.7,l=(12+H(k,2)*20)*big;fx.jag(V(x,1.4,z),V(x+Math.cos(A)*l,1.4,z+Math.sin(A)*l),4,7,k*5+Math.floor(t*16),.9*(1-t),c)}};
 fx.arcs=function(t,d,P,n,c,w){if(t<0||t>d||P.length<2)return;var s=Math.floor(t*15);for(var i=0;i<n;i++){if(H(i,s)<.35)continue;var a=P[Math.floor(H(i,s+1)*P.length)],b=P[Math.floor(H(i,s+2)*P.length)];if(a===b)continue;fx.jag(a.clone().add(V((H(i,s+3)-.5)*5,0,4+H(i,s+4)*3)),b.clone().add(V((H(i,s+5)-.5)*5,0,4+H(i,s+6)*3)),5,6,s+i*7,w||.55,c||'#4aa8ff')}};
 fx.souls=function(t,d,x,y,z,r,h,n,pal){fx.em(t,d,n||8,1.5,function(u,a,b,c){var q=a*PI2+u*2;fx.sp('soul',pal||'soul',u,x+Math.cos(q)*r*(.5+b*.5),y+u*h,z+Math.sin(q)*r*(.5+b*.5),7+c*4,.95)})};
 fx.trail=function(r,t,a,b,sh,pal,n,s){if(t<a||t>b+.4||!r.w)return;for(var i=0;i<n;i++){var tt=a+(b-a)*i/n;if(tt>t||t-tt>.4)continue;var q=r.past(tt,r.o.tip[0],r.o.tip[1]),p=q[0].clone().lerp(q[1],H(i,3));fx.sp(sh,pal,(t-tt)/.4,p.x,p.y+(t-tt)*12,p.z,s||8)}};
 // screen heart: two beats, seen as a pulse in the chest
 fx.beat=function(t){var u=t%1.2;return Math.max(Math.exp(-Math.pow((u-.08)/.05,2)),.7*Math.exp(-Math.pow((u-.32)/.06,2)))};
 fx.tip=function(r,k){return r.G.clone().addScaledVector(r.d,(r.o.tip[1]||30)*r.ws*(k===undefined?.9:k))};
 fx.pal=PAL;fx.H=H;
 // the old dots become better light
 var oa=fx.aura;fx.aura=function(t,d,c){var p={'#29dfeb':'soul','#ff5a2a':'blue','#5fe8e0':'water','#ffa02e':'fire','#cc3cf5':'void'}[c]||'wind';if(t<0||t>d+.8)return;if(p==='fire')return fx.fire(t,d,0,0,0,17,34,30);if(p==='soul')return fx.souls(t,d,0,0,0,24,60,22);fx.em(t,d,26,.7,function(u,a,b,q){var A=a*PI2;fx.sp(p==='blue'?'spark':p==='water'?'drop':'mote',p,p==='water'?0:u,Math.cos(A)*(15+b*9),u*56,Math.sin(A)*(13+b*9),5+q*4)})};
 fx.bolt=function(t,x,z,c){fx.sky(t,x,z,'#5fd0ff')};
};
})();
