// Plays the player animations from anims.js on the stage of boss-view.js
(function(){
var K=window.BossKit,T=K.T,V=K.V,key=K.key,ez=K.ez,cl=K.cl,D2=Math.PI/180,DN=V(0,-1,0),UP=V(0,1,0);
var ELEM={nenhum:['#ffffff','#a8d4ff'],fogo:['#fff0a8','#ff7a1e'],gelo:['#ffffff','#66c0ff'],vento:['#ffffff','#b8f0d8'],eco:['#7df0e8','#0fa3b1'],veneno:['#d8ff8a','#4ea02c'],vazio:['#f0c0ff','#8a2cc0'],raio:['#fffbd0','#ffd23a']};
var dir=function(a){var y=a[0]*D2,p=a[1]*D2;return V(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p))};
var TWO={longsword:.24,double_axe:.3,long_axe:.32,long_mace:.32,great_hammer:.32,hammer_axe:.32,halberd:.36,spear:.42};
var ARM={knuckles:1,combat_gauntlets:1,striker_buckler:1,shield_gauntlets:1,dual_katars:1,royal_shield_gauntlets:1};
var PAIR={dual_daggers:1,dual_axes:1,dual_tonfas:1,knuckles:1,combat_gauntlets:1,shield_gauntlets:1,dual_katars:1,royal_shield_gauntlets:1};
var ROYAL={royal_sword:['w_sword_p',.305,69],royal_axe:['w_axe',.44,48],royal_spear:['w_spear',.465,60],royal_mace:['w_mace_p',.296,74]};
function sprite(id,g,s,th){var r=SPR[id],n=r.r.length,o=new T.Group(),m=K.plate({p:r.p,r:r.r,x:-g*n,y:n-g*n,z:0,t:th||1.1,a:0});m.rotation.z=45*D2;m.scale.setScalar(s);o.add(m);return o}
function flat(id,s){var r=SPR[id],n=r.r.length,o=new T.Group(),m=K.plate({p:r.p,r:r.r,x:-n/2,y:n/2,z:0,t:1,a:0});m.scale.setScalar(s);o.add(m);return o}
window.Player=function(view){
 var kit=view.kit,fx=kit.fx,dot=kit.dot,world=new T.Group();kit.S.add(world);world.visible=false;
 var me={root:new T.Group()},rig=new Rig('player',Bod.make.player,kit.mat),AG={R:new T.Group(),L:new T.Group()},past=[];world.add(me.root);world.add(rig.root);world.add(AG.R);world.add(AG.L);rig.wg=new T.Group();rig.ws=1;
 var weapons={},dummies=[],foe=K.model('foe',kit.mat),horse=K.model('horse',kit.mat),bench=K.model('bench',kit.mat),shield=K.model('shield',kit.mat),arrows=[0,1,2].map(function(){return K.model('arrow',kit.mat)}),ball=K.model('ms_ball',kit.mat);
 for(var i=0;i<3;i++)dummies.push(K.model('dummy',kit.mat));
 this.rig=rig;var props=dummies.concat(arrows,[foe,horse,bench,ball]);props.forEach(function(o){world.add(o.root)});
 var foeSword=sprite('shortsword',.16,.85);foe.b.armR.add(foeSword);foeSword.position.set(0,-9,0);foeSword.rotation.x=Math.PI/2;foe.b.armL.add(shield.root);shield.root.position.set(2,-8,4);
 var items={};function item(id,s){var k=id+s;if(!items[k]){items[k]=flat(id,s);world.add(items[k])}return items[k]}
 var trailG=new T.Group();world.add(trailG);var TM=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.82,depthWrite:false});
 this.sty='kite';var self=this;function weapon(id,side){var k=id+(id==='shield_gauntlets'?self.sty:'')+side;if(weapons[k])return weapons[k];var w={id:id,g:new T.Group(),arm:!!ARM[id],tip:20};
  if(ROYAL[id]){var q=ROYAL[id],m=K.model(q[0],kit.mat);m.root.scale.setScalar(q[1]);if(id==='royal_axe')m.root.rotation.y=Math.PI;w.g.add(m.root);w.m=m;w.tip=q[2]*q[1];w.sc=q[1]}
  else if(id==='royal_shield_gauntlets'){var u=K.model('w_gaunt',kit.mat);u.root.scale.setScalar(.43);u.b.foreL.position.set(0,0,0);w.g.add(u.root);w.m=u;w.tip=6}
  else if(id==='shield_gauntlets'){var sg=Gauntlet3D(self.sty);w.g.add(sg.g);w.tip=sg.tip}
  else if(ARM[id]||id==='dual_tonfas'){var n=K.model(id,kit.mat);w.g.add(n.root);w.m=n;w.tip=id==='dual_katars'?14:id==='dual_tonfas'?12:4}
  else if(id==='morning_star'){var h=K.model('ms_haft',kit.mat);w.g.add(h.root);w.m=h;w.tip=19}
  else{var g=TWO[id]||(id==='short_spear'?.3:.16),nn=SPR[id].r.length;w.g.add(sprite(id,g,.85));w.tip=(1-g)*nn*1.414*.85}
  if(w.arm&&side==='R')w.g.scale.x=-1;return weapons[k]=w}
 function ch(a,c,t,def){var k=a.k[c],s=a.st[c]||def;if(!k)return s;var L=k.c||(k.c=k.map(function(q){return [q[0],q[1]||s||def||[0],q[2]]}));return key(t,L)}
 var hand={R:V(0,0,0),L:V(0,0,0)},tipW={R:V(0,0,0),L:V(0,0,0)},dW={R:V(0,0,0),L:V(0,0,0)};
 var Q=Rig.Qe,num=function(v){return v===null||v===undefined?v:typeof v==='number'?v:v[0]};
 // the old one-piece arm channels drive a full skeleton: hips and chest share the turn, elbows fold and stretch on the blow
 function motion(a){if(a.RA)return a.RA;var ps=(a.k.p||[]).map(function(q){return q[1]||[0,0,0]}),mx=0,my=0;ps.forEach(function(q){mx=Math.max(mx,Math.abs(q[2]-ps[0][2]),Math.abs(q[0]-ps[0][0]));my=Math.max(my,q[1])});var step=mx>0&&mx<=14&&!my&&!a.horse&&!a.ghost;
  var hitK=function(t){var k=0;a.hits.forEach(function(h){var u=t-h,v=u<-.13?0:u<0?1+u/.13:u<.12?1:u<.4?1-(u-.12)/.28:0;k=Math.max(k,v)});return k*k*(3-2*k)};
  return a.RA={T:a.t,k:[],br:.7,bal:a.horse||my?0:.35,imp:a.big||a.quake?1:0,hit:a.hits,sw:a.sw,wdAt:function(t,s){t=Math.max(0,Math.min(a.t,t));return s===1&&a.k.w2?ch(a,'w2',t,[0,30]):ch(a,'w',t,[0,30])},mod:function(p,t){t=Math.max(0,Math.min(a.t,t));var LL=rig.LL,AL=rig.AL,b=ch(a,'b',t,[0,0,0]),v=ch(a,'p',t,[0,0,0]),q=num(ch(a,'q',t,[0]))||0,h=ch(a,'h',t,[0,0,0]),lg=ch(a,'lg',t,[0,0]),k=hitK(t),L0=ch(a,'lg',Math.max(0,t-.03),[0,0]),L1=ch(a,'lg',Math.min(a.t,t+.03),[0,0]),v0=ch(a,'p',Math.max(0,t-.05),[0,0,0]);
   p.hr=[b[0]*.4,b[1]*.5,(b[2]||0)*.4];p.ch=[p.ch[0]-3+b[0]*.6+2,b[1]*.5,(b[2]||0)*.6];p.look=[b[0]*.4+h[0]+p.look[0],b[1]*.2+h[1],0];p.rr=[0,q,0];var z=v[2];p.rp=[v[0],v[1],step?0:z];if(a.bench)p.rp[2]=-1;
   p.hip=[0,-.07-.07*k-Math.max(0,Math.min(12,v0[1]-v[1]))*(v[1]<1?.03:0),step?z/LL*.85:0];
   ['R','L'].forEach(function(s,i){var f=-Math.sin(lg[i]*D2),sp=Math.abs(Math.sin(L1[i]*D2)-Math.sin(L0[i]*D2))/.06,up=Math.min(.17,sp*.022);var fw=f+(step&&f>0?z/LL:0);p['f'+s]=[.14+Math.abs(f)*.12,fw,i?10:16,up,up*170];if(v[1]>1.5)p['f'+s]=[.2,f*.7-.05,8,.1+i*.09,34]});
   if(a.horse){p.rp[1]+=Math.abs(Math.sin(t*11))*1.6;p.fR=[1.05,.5,24,.4,0];p.fL=[1.05,.5,24,.4,0];p.hip=[0,0,0]}
   var ci=Q(p.hr[0],p.hr[1],p.hr[2]).multiply(Q(p.ch[0],p.ch[1],p.ch[2])).invert(),arm=function(d,s,e){var u=d.clone().applyQuaternion(ci).multiplyScalar(e);return [u.x*(s==='R'?-1:1),u.y,u.z]},W=a.W,ext=.7+.36*k,l=num(ch(a,'l',t,null)),grp=l!==null&&l!==undefined&&l<90;if(a.fly||a.id==='royal-last-standing'||a.horse)ext=Math.max(ext,.86);
   var ta=Math.min(a.t,t+.04),ra=ch(a,'r',ta,[-10,-60]),dr=dir(ra),dl=dir(ch(a,'l2',t,[14,-70])),hang=function(d){return d.y<-.8?.97:1};
   if(rig.w){p.wp=arm(dr,'R',Math.min(1.06,ext*(dr.y<-.8?1.3:1)));var cb=cl((-88-ra[1])/26);if(cb>0&&!(two[a.w]&&grp)){cb=cb*cb*(3-2*cb);var cp=[.12,-.5,-.06];p.wp=p.wp.map(function(v,i){return v+(cp[i]-v)*cb})}var wd=ch(a,'w',ta,[0,30]);p.wd=[wd[0],wd[1]];p.ed=dir(ch(a,'e',t,[0,-50]));if(two[a.w]&&grp){p.wp[0]-=.16;p.wp[2]=Math.max(p.wp[2],.3)}}else p.R=arm(dr,'R',Math.min(1,ext*(dr.y<-.8?1.35:1)));
   p.L=arm(dl,'L',Math.min(1,ext*(dl.y<-.75?1.35:1)));if(W.L&&!W.L.arm){p.w2=dir(ch(a,'w2',t,a.off?[-4,46]:[0,30]));p.ed2=dir(ch(a,'e2',t,[0,-50]))}
   a.gs=a.gs===undefined?(grp?1:0):a.gs+((grp?1:0)-a.gs)*.16;if(a.gs<.01)a.gs=0;if(a.gs>.985)a.gs=1;if(grp)a.hs=l;p.gl=[a.gs];p.hl=[a.hs===undefined?-5:a.hs];p.cu=[.8];p.shr[0]+=.25*k;p.ho=[0]}}}
 var two=TWO;
 function sync(a,t){var p=rig.p,W=a.W;me.root.position.set(p.rp[0],p.rp[1],p.rp[2]);me.root.rotation.y=p.rr[1]*D2;me.root.updateMatrixWorld(true);var iq=me.root.quaternion.clone().invert();
  ['R','L'].forEach(function(s){var b=rig.bone('ha'+s),f=rig.bone('fo'+s),w=W[s],g=rig.grip(s==='R'?-1:1).applyQuaternion(b.q).add(b.p),d;if(w&&!w.arm){d=(s==='R'?rig.d:rig.d2).clone();if(s==='R')g=rig.G.clone();w.g.position.copy(me.root.worldToLocal(g.clone()));w.g.quaternion.copy(iq).multiply(s==='R'?rig.wq:rig.wq2);var sp=ch(a,'sp',t,null);if(sp&&s==='R')w.g.rotateY(num(sp)*D2)}else d=V(0,-1,0).applyQuaternion(f.q);
   hand[s]=me.root.worldToLocal(g.clone());dW[s]=d.clone().applyQuaternion(iq);AG[s].position.copy(V(0,4.4,0).applyQuaternion(f.q).add(f.p));AG[s].quaternion.copy(f.q);
   if(w)tipW[s]=[g.clone().addScaledVector(d,w.arm?w.tip*.1:w.tip*.42),g.clone().addScaledVector(d,w.tip+(w.arm?3:0))]});
  if(a.chain){var hd=rig.G.clone().addScaledVector(rig.d,19),lag=dir(ch(a,'w',Math.max(0,t-.09),[0,30])),bd=lag.clone().multiplyScalar(a.chain).add(V(0,-4,0));bd.applyAxisAngle(UP,me.root.rotation.y);a.bp=hd.clone().add(bd);if(a.bp.y<4)a.bp.y=4;a.hd=hd;tipW.R=[hd,a.bp.clone()]}}
 var now=null;rig.onTick=function(tt){if(!now)return;sync(now,Math.max(0,tt));past.push([tt,tipW.R[0]&&[tipW.R[0].clone(),tipW.R[1].clone()],tipW.L[0]&&[tipW.L[0].clone(),tipW.L[1].clone()]]);if(past.length>70)past.shift()};
 function then(t,s){var i=past.length-1;while(i>0&&past[i-1][0]>t)i--;var B=past[i],A=past[Math.max(0,i-1)],j=s==='R'?1:2,u=B[0]>A[0]?cl((t-A[0])/(B[0]-A[0])):1;return [A[j][0].clone().lerp(B[j][0],u),A[j][1].clone().lerp(B[j][1],u)]}
 function trail(a,t,col){while(trailG.children.length){trailG.children[0].geometry.dispose();trailG.remove(trailG.children[0])}
  a.sw.forEach(function(w){if(t<w[0]||t>w[1]+.1)return;(w[2]===2?['R','L']:[w[2]===1?'L':'R']).forEach(function(s){if(!a.W[s])return;var n=12,p=[],c=[],ix=[],A0=Math.max(w[0],t-.13),Z=Math.min(w[1],t);if(Z-A0<.004)return;for(var i=0;i<=n;i++){var q=then(A0+(Z-A0)*i/n,s),k=i/n;p.push(q[0].x,q[0].y,q[0].z,q[1].x,q[1].y,q[1].z);c.push(k,0,k,1);if(i)ix.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}var m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(p,3));m.setAttribute('uv',new T.Float32BufferAttribute(c,2));m.setIndex(ix);trailG.add(new T.Mesh(m,kit.sweep(col.join(''),col)))})})}
 function burst(t,p,col,big){if(t<0||t>.45)return;var n=big?30:18;for(var i=0;i<n;i++){var a=i*2.399,u=t/.45,r=2+(big?26:16)*Math.pow(u,.6)*(.5+(i%5)/7);dot(p[0]+Math.cos(a)*r,p[1]+Math.sin(a*1.7)*r*.8-u*u*8,p[2]-3+Math.sin(a)*r*.5,i%3?col[1]:col[0],(1-u)*(big?1.3:1)+.15)}if(t<.07)for(i=0;i<8;i++){a=i*.785;for(var j=2;j<(big?12:8);j+=2)dot(p[0]+Math.cos(a)*j,p[1]+Math.sin(a)*j,p[2]-4,'#ffffff',.9)}}
 function stars(t,x,y,z){if(t<0||t>1)return;for(var i=0;i<5;i++){var a=i*1.257+t*6;dot(x+Math.cos(a)*7,y,z+Math.sin(a)*7,'#ffe45c',.8)}}
 function shaft(o,p,d){o.root.position.set(p.x,p.y,p.z);o.root.quaternion.setFromUnitVectors(V(0,0,1),d.clone().normalize())}
 this.prepare=function(a){a.W={R:a.w&&a.w!=='striker_buckler'?weapon(a.w,'R'):a.off?weapon(a.off,'R'):null,L:PAIR[a.w]||a.w==='striker_buckler'?weapon(a.w,'L'):null};
  if(!a.dum&&!a.foe&&!a.none&&!a.refl&&!a.shell&&(!a.arrow||a.cat==='arma')){var z=a.w==='morning_star'?45:Math.round((a.W.R?a.W.R.tip*(a.W.R.arm?.6:.86):8)+15);if(a.th.length&&!a.sw.length)z+=5;a.dum=[[0,z]]}
  a.cam=a.cam||{d:a.far?300:a.ghost||a.foe||(a.dum&&a.dum.length>1)?235:185,cy:a.lift||a.p?24:20,cz:a.cz!==undefined?a.cz:16}};
 this.show=function(a){kit.hide();world.visible=true;if(!a.W)this.prepare(a);kit.lay(a.floor===undefined?3:a.floor,[3,3,a.far?7:5,0]);
  for(var k in weapons)if(weapons[k].g.parent)weapons[k].g.parent.remove(weapons[k].g);['R','L'].forEach(function(s){var w=a.W[s];if(!w)return;(w.arm?AG[s]:me.root).add(w.g)});rig.A=null;rig.sim=null;rig.w=a.W.R&&!a.W.R.arm?{}:null;rig.o.tip=[8,a.W.R?a.W.R.tip:0];a.gs=undefined};
 this.hide=function(){world.visible=false};
 this.draw=function(a,t,yaw,o){var col=a.col&&(!o.el||o.el==='nenhum')?['#ffffff',a.col]:ELEM[o.el||'nenhum'],W=a.W;kit.clear();props.forEach(function(q){q.root.visible=false});for(var k in items)items[k].visible=false;
  me.root.visible=!(a.vanish&&t>a.vanish[0]&&t<a.vanish[1]);['R','L'].forEach(function(s){if(W[s])W[s].g.visible=true});
  now=a;if(!(rig.A===a.RA&&t>=rig.last&&t-rig.last<.12)){past.length=0;a.gs=undefined}rig.run(motion(a),t);sync(a,t);rig.root.visible=AG.R.visible=AG.L.visible=me.root.visible;trail(a,t,col);
  a.th.forEach(function(w){if(t<w[0]||t>w[1])return;(w[2]===2?['R','L']:[w[2]===1?'L':'R']).forEach(function(s){if(!W[s])return;var e=tipW[s][1],d=dW[s].clone().applyAxisAngle(UP,me.root.rotation.y);for(var i=0;i<9;i++){var q=e.clone().sub(d.clone().multiplyScalar(i*3.2));dot(q.x+Math.cos(i*2+t*30)*2.4,q.y+Math.sin(i*2+t*30)*2.4,q.z,i%2?col[1]:col[0],.9-i*.07)}})});
  if(a.chain){ball.root.visible=true;ball.root.position.copy(a.bp);ball.root.rotation.set(t*4,t*6,0);fx.chain(a.hd,a.bp)}
  var op=ch(a,'op',t,null);['R','L'].forEach(function(s){if(W[s]&&W[s].m&&W[s].m.b.plmidL){W[s].m.name=a.w==='shield_gauntlets'?'shield_gauntlets':'w';K.fan(W[s].m,'L',op?op[0]:0)}});
  if(o.el&&o.el!=='nenhum'&&W.R&&!W.R.arm)for(var i=0;i<7;i++){var c0=tipW.R[0].clone().lerp(tipW.R[1],((i*.37+t*1.7)%1));dot(c0.x+Math.sin(i*5+t*9)*1.6,c0.y+((t*3+i*.3)%1)*4,c0.z+Math.cos(i*4+t*7)*1.6,col[i%2],.55)}
  // targets
  (a.dum||[]).forEach(function(d,n){var D=dummies[n],last=-9,cnt=a.hits.length;D.root.visible=true;D.root.position.set(d[0],0,d[1]);D.root.rotation.set(0,Math.PI+(d[0]?Math.atan2(d[0],d[1]):0),0);
   a.hits.forEach(function(h,i){if(a.dum.length>1&&i%a.dum.length!==n)return;if(t>=h)last=h;burst(t-h,[d[0],18,d[1]-4],col,a.big||a.quake)});var u=t-last,wob=u<.7?Math.sin(u*26)*Math.exp(-u*6)*.34:0;D.b.t.rotation.set(-wob,0,wob*.3);
   if(last>0){if(a.push){var k=ez(u/.35);D.root.position.x+=d[0]?Math.sign(d[0])*a.push*k*.8:0;D.root.position.z+=(d[1]>0?1:-1)*a.push*k}if(a.knock){D.root.position.z+=u*60;D.root.position.y=Math.max(0,u*70-u*u*120);D.root.rotation.x=-u*5}}
   if(a.lift&&t>a.lift[0]){var v=(t-a.lift[0])/.95;D.root.position.y=v<1?a.lift[1]*4*v*(1-v):0;D.b.t.rotation.y=v<1?v*6.28:0}});
  // foe
  if(a.foe){var F=foe.root,fz=a.foe==='still'?44:a.foe==='float'?82:a.foe==='shield'?36:32,c=a.clash||a.foeHit||.5,sw=key(t,[[0,[-20]],[c-.24,[-150]],[c-.1,[-165]],[c,[-60],1],[c+.14,[a.clash?-130:-30]],[c+.7,[-20]]])[0];F.visible=true;F.position.set(0,0,fz);F.rotation.set(0,Math.PI,0);foeSword.visible=a.foe==='chop'||!!a.foeHit;shield.root.visible=a.foe==='shield';foe.b.armR.rotation.set((a.foe==='chop'?sw:-8)*D2,0,0);foe.b.armL.rotation.set(-10*D2,0,0);foe.b.body.rotation.set(0,0,0);foe.b.head.rotation.set(0,0,0);foe.b.legR.rotation.x=-.12;foe.b.legL.rotation.x=.12;
   if(a.id==='selo-backstep'||a.id==='esquiva')F.position.z=a.id==='esquiva'?26:36;
   if(a.clash&&t>=c){var r=Math.exp(-(t-c)*3);F.position.z+=5*r;foe.b.body.rotation.x=-.3*r;if(t-c<.3)fx.spark(t-c,24,18)}
   if(a.foe==='shield'){var br=t-a.brk;foe.b.armL.rotation.x=(br<0?-80:-80+Math.min(1,br*5)*95)*D2;shield.root.rotation.z=br>0?Math.min(1.2,br*5):0;foe.b.body.rotation.x=br>0?-.25*Math.exp(-br*2):0;burst(br,[0,22,30],col,1);stars(br-.05,0,36,fz)}
   a.hits.forEach(function(h){if(a.foe==='shield'||a.foe==='float')return;var u=t-h;burst(u,[0,20,fz-3],col,0);if(u>0){F.position.z+=(a.foe==='still'?-6:8)*ez(u/.2)*Math.exp(-u*1.5);foe.b.body.rotation.x=(a.foe==='still'?.35:-.35)*Math.exp(-u*3)}});if(a.stun)stars(t-a.stun,0,36,fz+4)}
  // projectiles
  var shot=function(n,T0,re){var A=arrows[n],u=(t-T0)/.32,hit=V(re?0:-2+n*3,21+n*2,a.p?14:13);if(u<-1)return;if(u<0){A.root.visible=true;shaft(A,hit.clone().add(V(0,8*-u,-u*100)),V(0,-.1,-1))}else if(re){var w=(t-T0)/.5;if(w<1){A.root.visible=true;shaft(A,hit.clone().add(V((n-1)*26*w,10*w,w*110)),V((n-1)*.25,.1,1));fx.spark(t-T0,21,12)}}else if(t-T0<1){var v=t-T0;A.root.visible=true;A.root.position.set(hit.x+v*14,Math.max(1,hit.y+v*20-v*v*140),hit.z+Math.min(v,.45)*26);A.root.rotation.set(v<.45?v*16:0,.8,0);fx.spark(v,21,12);if(a.gold)burst(v,[0,21,10],['#fffbc4','#fdd84a'],0)}};
  if(a.arrow)shot(0,a.arrow);if(a.arrow2)shot(1,a.arrow2);if(a.refl)a.refl.forEach(function(q,n){shot(n,q,1)});
  if(a.fly){var f=a.fly,P=me.root.localToWorld(hand.R.clone()),far=V(0,f.y,f.z-(W.R.tip)*.8),g=W.R.g;if(t>=f.t0&&t<f.t3){var u=t<f.t1?(t-f.t0)/(f.t1-f.t0):t<f.t2?1:1-ez((t-f.t2)/(f.t3-f.t2)),pos=P.clone().lerp(far,cl(u));if(t<f.t1)pos.y+=Math.sin(u*Math.PI)*7;var loc=me.root.worldToLocal(pos.clone());g.position.copy(loc);var d2=t<f.t2?V(0,t<f.t1?.25-u*.4:-.15,1):V(0,.5,1);g.quaternion.setFromUnitVectors(UP,d2.normalize());if(t>f.t2)for(i=0;i<5;i++)dot(pos.x+Math.sin(i+t*20)*3,pos.y,pos.z+i*4,col[i%2],.7)}
   if(!a.dum)a.dum=[[0,f.z]]}
  if(a.horse){horse.root.visible=true;horse.root.position.set(me.root.position.x,Math.abs(Math.sin(t*11))*1.6,me.root.position.z);['fr','bl'].forEach(function(n){horse.b['l'+n].rotation.x=Math.sin(t*11)*.8});['fl','br'].forEach(function(n){horse.b['l'+n].rotation.x=Math.sin(t*11+2.4)*.8});horse.b.neck.rotation.x=32*D2+Math.sin(t*11)*.08;horse.b.tail.rotation.x=1.1;fx.dust(t%.6,.6,'#5a4736',1,me.root.position.z-14)}
  // effects
  if(a.ring)fx.ring(t-a.ring[0],a.ring[3]||0,a.ring[1],a.ring[4]||col[1],a.ring[2]);if(a.ring2)fx.ring(t-a.ring2[0],a.ring2[3]||0,a.ring2[1],'#ffffff',a.ring2[2]);
  if(a.quake&&a.hits[0]){fx.ring(t-a.hits[0],0,24,'#8c755b',a.dum[0][1]);fx.dust(t-a.hits[0],.6,'#6b5e4e',2,a.dum[0][1])}
  if(a.dust)fx.dust(t-a.dust[0],a.dust[1],'#8c755b',2,a.dust[2]);if(a.aura)fx.aura(t-a.aura[0],a.aura[1],a.aura[2]);if(a.bolt)fx.bolt(t-a.bolt[0],0,a.bolt[1],'#9ff4ff');if(a.spark)fx.spark(t-a.spark[0],a.spark[1],a.spark[2]);
  if(a.beam&&t>a.beam[0]&&t<a.beam[0]+.35)for(i=0;i<30;i++){var bu=(t-a.beam[0])/.35;dot(Math.sin(i*2)*1.4,21+Math.cos(i*3)*1.4,20+i/30*a.beam[1]*Math.min(1,bu*2),col[i%2],1.1*(1-bu)+.1)}
  if(a.arcfx&&t>a.arcfx[0]&&t<a.arcfx[0]+.35)for(i=0;i<34;i++){var au=(t-a.arcfx[0])/.35,an=(-80+160*i/33)*D2,rr=20+(a.arcfx[1]-14)*au;if(i/33<au*3)dot(Math.sin(an)*rr,16,Math.cos(an)*rr,col[i%2],1.5*(1-au)+.1)}
  if(a.shell&&t>a.shell[0]&&t<a.shell[0]+a.shell[1])for(i=0;i<40;i++){var sa=i*2.399,sy=(i/40)*34;dot(me.root.position.x+Math.cos(sa+t)*15,sy+1,me.root.position.z+Math.sin(sa+t)*15,i%4?a.shell[2]:'#ffffff',.6)}
  if(a.vanish){fx.dust(t-a.vanish[0]+.05,.6,'#4a2a7a',26,-6);fx.dust(t-a.vanish[1]+.12,.6,'#4a2a7a',26,68)}
  // Air Blade: wind gathers on the edge, leaves as a crescent and breaks up at the end of its reach. [start, speed, reach], 16 units = 1 block
  if(a.airb){var A0=a.airb[0],v=t-A0,sq=function(x,y,z,c,k){dot(Math.round(x),Math.round(y),Math.round(z),c,k)};
   if(v<0&&v>-.46&&W.R)for(i=0;i<22;i++){var g0=((i*.618+t*2.1)%1),pb=tipW.R[0].clone().lerp(tipW.R[1],(i%11)/11),rd=15*(1-g0),an=i*2.4+t*7;sq(pb.x+Math.cos(an)*rd,pb.y+Math.sin(an)*rd*.6,pb.z+Math.sin(an)*rd,col[i%2],.4+g0*.9)}
   var gone=a.airb[2]/a.airb[1];if(v>=0&&v<gone+.22){var u=v/gone,brk=cl((v-gone)/.22),grow=ez(cl(v/.09)),z0=12+Math.min(v,gone+.06)*a.airb[1]-14,R0=22;
    var blade=function(back,R0,n,thin,fade){for(i=-n;i<=n;i++){var q=i/n,f=q*1.3*grow,w=(1-q*q)*thin+.5;for(var j=0;j<w;j++){if(brk>0&&((i*7+j*13+99)%10)/10<brk*1.15)continue;if(fade&&(i+j)%2)continue;var rr=R0-j*1.9,l=Math.sin(f)*rr,jt=brk*7*((i*5+j*3+50)%5-2);sq(l*.78,20+l*.62+(brk?jt*.5:0),z0-back+Math.cos(f)*rr*1.05+jt,fade?col[1]:j===0&&Math.abs(q)<.75?'#ffffff':j<2&&Math.abs(q)<.5?col[0]:col[1],fade?1.1:Math.abs(q)>.8?1.2:j===0?1.7:1.9)}}};
    blade(0,21,15,5.2,0);if(!brk){blade(9+v*6,18,12,1.4,1);blade(17+v*10,14,9,1,1)}
    if(!brk)for(i=0;i<16;i++){var bk=((i*.37+v*3)%1),l=((i*11)%35)-17;sq(l*.78,20+l*.62+Math.sin(i)*2,z0+2-bk*30-Math.abs(l)*.3,col[i%2],1.1*(1-bk))}
    if(u<1)for(i=0;i<8;i++){var bk=(i*.29+v*4)%1;sq(((i*13)%23)-11,1+bk*4,z0-bk*16,'#c9ced2',.9*(1-bk))}}}
  if(a.ghost&&t>a.ghost[0]&&t<a.ghost[1]+.12)for(var j=1;j<5;j++){var pp=ch(a,'p',Math.max(a.ghost[0],t-j*.045),[0,0,0]);if(Math.abs(pp[2]-me.root.position.z)+Math.abs(pp[0]-me.root.position.x)<2)continue;for(i=0;i<9;i++)dot(pp[0]+(i%3-1)*4,pp[1]+3+i*3.3,pp[2],i%2?col[1]:'#ffffff',.75-j*.12)}
  if(a.win&&t>a.win[0]&&t<a.win[1])for(i=0;i<16;i++){var wa=i*.3927;dot(Math.cos(wa)*13,20+Math.sin(wa)*13,14,i%2?'#ffd460':'#ffffff',.6)}
  if(a.foeHit){burst(t-a.foeHit,[0,20,6],['#ffffff','#ff4a4a'],1);foe.root.visible=false}
  if(a.potato){var po=item('it_potato',.55),k0=a.potato;if(t>k0[0]&&t<k0[1]){po.visible=true;var lp=me.root.localToWorld(hand.L.clone());po.position.set(lp.x,lp.y+3,lp.z+1);po.rotation.y=.7}if(t>k0[1]-.6)for(i=0;i<12;i++){var mm=tipW.R[0].clone().lerp(tipW.R[1],(i/12+t*.4)%1);dot(mm.x+Math.sin(i*4+t*8)*1.5,mm.y+((t*2+i*.3)%1)*4,mm.z,i%3?'#4ea02c':'#d8ff8a',.55)}fx.dust(t-k0[1]+.1,.5,'#4ea02c',16,8)}
  if(a.bench){bench.root.visible=true;bench.root.position.set(0,0,21);
   if(a.bench==='make'){[['it_iron',.62,-6],['it_copper',1.12,0],['it_stick',1.62,6]].forEach(function(q,n){var it=item(q[0],.5),m=ez((t-1.95)/.3);if(t<2.25){it.visible=true;it.position.set(q[2]*(1-m),18+Math.max(0,1-ez((t-(q[1]-.45))/.25))*16*(t<q[1]-.2?1:0)+m*6,20);it.rotation.set(-1.2,0,n*.4);if(t<q[1]-.45)it.visible=false}fx.spark(t-q[1],20,18)});var sw=item('shortsword',.95);if(t>2.2){sw.visible=true;var z=ez((t-2.2)/.5);sw.position.set(0,24+z*12+Math.sin(t*3),20);sw.rotation.set(0,t*2.2,0);burst(t-2.2,[0,26,20],['#ffffff','#ffd460'],1)}}
   else{W.R&&(W.R.g.visible=false);var A1=item('seal0',.62),B1=item('seal0',.621),m1=ez((t-.7)/.4);A1.visible=t<1.15;B1.visible=t<1.15;A1.position.set(-8+8*m1,20+Math.sin(t*4),20);B1.position.set(8-8*m1,20+Math.sin(t*4+1),20);A1.rotation.set(-.4,0,0);B1.rotation.set(-.4,0,0);var C1=item('seal0',.95);if(t>=1.15){C1.visible=true;C1.position.set(0,22+ez((t-1.15)/.6)*14+Math.sin(t*3),20);C1.rotation.set(0,Math.sin(t*1.6)*.8,0);burst(t-1.15,[0,24,20],['#ffffff','#5fe8e0'],1);for(i=0;i<10;i++){var ra=i*.628+t*2;dot(Math.cos(ra)*13,34+Math.sin(t*3),20+Math.sin(ra)*13,i%2?'#5fe8e0':'#ffd460',.6)}}}}
  if(a.endfall){var M=W.R.m,CB=M.b.cab,vy=key(t,[[1.35,[0]],[1.8,[24]],[2.7,[26]],[2.82,[28]],[3.2,[0],1]])[0],vz=82-key(t,[[2.82,[0]],[3.2,[36],1]])[0],S0=W.R.sc;CB.position.set(0,0,0);foe.root.position.set(0,vy+(t>3.2?3:0),vz);foe.root.rotation.set(t>3.2?-1.45:vy>4?-.35:0,Math.PI,0,'YXZ');foe.b.armR.rotation.x=vy>4?-2.4:-.1;foe.b.armL.rotation.x=vy>4?-2.2:-.1;
   var hc=M.root.localToWorld(V(0,63,0)),hb=M.root.localToWorld(V(0,51,0));fx.ball(t-.8,.55,[hc.x,hc.y,hc.z+4],[0,18,vz]);if(vy>3&&t<3.2)fx.aura2(t,0,vy+10,vz,'#c06cf0');
   if(t>2.5&&t<4.8){var fa=ez((t-2.5)/.3),gb=Math.pow(cl((t-2.84)/.36),2),hm=ez((t-4.3)/.5),wp=hc.clone().lerp(V(0,40,78),fa).lerp(V(0,6,46),gb).lerp(hc,hm),lc=M.root.worldToLocal(wp.clone());CB.position.set(lc.x,lc.y-63,lc.z);fx.chain(hb,wp)}burst(t-2.8,[0,40,78],['#ffffff','#d07cf8'],0);fx.ring(t-3.2,0,34,'#c06cf0',46);fx.dust(t-3.2,.6,'#8a8a6a',2,46)}
  else if(W.R&&W.R.m&&W.R.m.b.cab)W.R.m.b.cab.position.set(0,0,0);
  var C=a.cam;kit.cam(yaw,{d:C.d*(o.zoom||1),cy:C.cy,cz:C.cz,el:o.pitch})};
};
Player.ELEM=ELEM;
})();
