// Boss viewer: box models, one texture atlas, poses with two-bone arms.
(function(){
var T=window.THREE,B=window.BOSS,D2=Math.PI/180,V=function(x,y,z){return new T.Vector3(x,y,z)};
var HAND={ender:20,brute:17,viking:11,sentinel:16,drowned:10,player:10};
var DY={ender:6,viking:-3};
var FLOOR={ender:0,brute:1,viking:2,sentinel:3,drowned:4};
var cl=function(x){return x<0?0:x>1?1:x},ez=function(x){x=cl(x);return x*x*(3-2*x)},mix=function(a,b,k){return a.map(function(v,i){return v+(b[i]-v)*k})};
// keyframes: [[time, value], ...] with smooth steps
function key(t,k){if(t<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++)if(t<k[i][0]){var u=(t-k[i-1][0])/(k[i][0]-k[i-1][0]),e=k[i][2]?u*u*u:ez(u);return mix(k[i-1][1],k[i][1],e)}return k[k.length-1][1]}
function geo(boxes){var p=[],uv=[],nn=[],ix=[];
 function face(a,b,c,d,n,r){if(!r[2])return;var i=p.length/3;[a,b,c,d].forEach(function(v){p.push(v[0],v[1],v[2]);nn.push(n[0],n[1],n[2])});var e=.02,x0=(r[0]+e)/B.w,x1=(r[0]+r[2]-e)/B.w,y0=1-(r[1]+e)/B.h,y1=1-(r[1]+r[3]-e)/B.h;uv.push(x0,y0,x1,y0,x1,y1,x0,y1);ix.push(i,i+3,i+1,i+1,i+3,i+2)}
 boxes.forEach(function(b){var f=b[6]||0,x=b[0]-f,y=b[1]-f,z=b[2]-f,X=b[0]+b[3]+f,Y=b[1]+b[4]+f,Z=b[2]+b[5]+f,u=function(k){return b[7].slice(k*4,k*4+4)};
  face([x,Y,Z],[X,Y,Z],[X,y,Z],[x,y,Z],[0,0,1],u(0));face([X,Y,z],[x,Y,z],[x,y,z],[X,y,z],[0,0,-1],u(1));
  face([X,Y,Z],[X,Y,z],[X,y,z],[X,y,Z],[1,0,0],u(2));face([x,Y,z],[x,Y,Z],[x,y,Z],[x,y,z],[-1,0,0],u(3));
  face([x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z],[0,1,0],u(4));face([x,y,Z],[X,y,Z],[X,y,z],[x,y,z],[0,-1,0],u(5))});
 var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setIndex(ix);return g}
var FLAT=new T.MeshLambertMaterial({vertexColors:true});
// drawn plate with thickness: e.a=0 faces z, e.a=1 faces x
function plate(e){var H=e.r.length,W=e.r[0].length,p=[],c=[],nn=[],ix=[],at=function(x,y){return x>=0&&y>=0&&x<W&&y<H&&e.r[y][x]!=='.'?e.p[e.r[y].charCodeAt(x)-48]:0},z=e.t/2;
 function P(x,y,q){return e.a?[q+e.z,y,x]:[x,y,q+e.z]}
 function q(a,b,g,d,no,col){var i=p.length/3,k=new T.Color('#'+col);[a,b,g,d].forEach(function(v){var w=P(v[0]+e.x,v[1]+e.y,v[2]),m=e.a?[no[2],no[1],no[0]]:no;p.push(w[0],w[1],w[2]);nn.push(m[0],m[1],m[2]);c.push(k.r,k.g,k.b)});if(e.a)ix.push(i,i+1,i+3,i+1,i+2,i+3);else ix.push(i,i+3,i+1,i+1,i+3,i+2)}
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var v=at(x,y);if(!v)continue;var a=-y,b=a-1;
  q([x,a,z],[x+1,a,z],[x+1,b,z],[x,b,z],[0,0,1],v);q([x+1,a,-z],[x,a,-z],[x,b,-z],[x+1,b,-z],[0,0,-1],v);
  if(!at(x+1,y))q([x+1,a,z],[x+1,a,-z],[x+1,b,-z],[x+1,b,z],[1,0,0],v);if(!at(x-1,y))q([x,a,-z],[x,a,z],[x,b,z],[x,b,-z],[-1,0,0],v);
  if(!at(x,y-1))q([x,a,-z],[x+1,a,-z],[x+1,a,z],[x,a,z],[0,1,0],v);if(!at(x,y+1))q([x,b,z],[x+1,b,z],[x+1,b,-z],[x,b,-z],[0,-1,0],v)}
 var m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(p,3));m.setAttribute('normal',new T.Float32BufferAttribute(nn,3));m.setAttribute('color',new T.Float32BufferAttribute(c,3));m.setIndex(ix);return new T.Mesh(m,FLAT)}
function model(n,mat){var o={mat:mat,name:n,root:new T.Group(),b:{},rest:{}},L=[];B.m[n].forEach(function(b){var g=new T.Group();g.position.set(b.o[0],b.o[1],b.o[2]);g.rotation.set(b.r[0]*D2,b.r[1]*D2,b.r[2]*D2);if(b.b.length)g.add(new T.Mesh(geo(b.b),mat));(b.e||[]).forEach(function(e){g.add(plate(e))});(b.p<0?o.root:L[b.p]).add(g);L.push(g);o.b[b.n]=g;o.rest[b.n]={p:g.position.clone(),r:b.r}});
 if(B.it[n]){var w=model(B.it[n],mat);o.item=new T.Group();o.item.spin=w.root;o.item.add(w.root);w.root.scale.setScalar({ender:.74,viking:.8,drowned:.8,sentinel:1}[n]);o.root.add(o.item)}return o}
var DN=V(0,-1,0);
// gauntlet: leaves slide forward and open
function fan(o,s,k){['up','mid','dn'].forEach(function(n,i){var b=o.b['pl'+n+s];b.rotation.x=(i-1)*(8+34*k)*D2;b.position.z=(1-i)*(1+4*k);b.position.y=-3-(i===1?k*2:0)})}
function arm(o,s,pt,hint){var a=o.b['arm'+s],f=o.b['fore'+s],l1=-f.position.y,l2=HAND[o.name],par=a.parent;o.root.updateMatrixWorld(true);
 var t=par.worldToLocal(o.root.localToWorld(V(pt[0],pt[1]+(DY[o.name]||0),pt[2]))).sub(a.position),d=Math.max(Math.abs(l1-l2)+.5,Math.min(l1+l2-.05,t.length()));t.normalize();
 var h=V(hint[0],hint[1],hint[2]),ax=t.clone().cross(h).normalize(),A=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)),u=t.clone().applyAxisAngle(ax,A),w=t.clone().multiplyScalar(d).sub(u.clone().multiplyScalar(l1)).normalize();
 var qu=new T.Quaternion().setFromUnitVectors(DN,u),ql=new T.Quaternion().setFromUnitVectors(DN,w);a.quaternion.copy(qu);f.quaternion.copy(qu.clone().invert().multiply(ql))}
function rot(o,n,x,y,z){var r=o.rest[n].r;o.b[n].rotation.set((r[0]+(x||0))*D2,(r[1]+(y||0))*D2,(r[2]+(z||0))*D2)}
// weapon: grip position, direction of the shaft, spin around it; hands sit at distances along the shaft
function hold(o,pos,dir,spin,r,l,hr,hl){var d=V(dir[0],dir[1],dir[2]).normalize();o.item.position.set(pos[0],pos[1]+(DY[o.name]||0),pos[2]);o.item.quaternion.setFromUnitVectors(V(0,1,0),d);o.item.spin.rotation.y=spin*D2;
 var at=function(k){return [pos[0]+d.x*k,pos[1]+d.y*k,pos[2]+d.z*k]};if(r!==null)arm(o,'R',at(r),hr||[-1,-.4,-.6]);if(l!==null&&l!==undefined)arm(o,'L',at(l),hl||[1,-.4,-.6])}
function toss(o,t,F){rot(o,'legR',-10);rot(o,'legL',12);var bd=0,yw=0,L=[14.5,17,6];
 [[0,'L',[11,15,7]],[1.55,'R',[-8,17,11]]].forEach(function(q,i){var u=t-q[0],h=o.b['hat'+q[1]],f=F[i].root;if(u<0||(i===0&&u>=1.55))return;h.visible=u<.28;
  L=key(u,[[0,[14.5,17,6]],[.28,q[2]],[.72,[18,45,-7]],[.9,[17,46,-9]],[1.02,[9,36,21],1],[1.3,[7,25,17]],[1.55,[14.5,17,6]]]);var k=key(u,[[0,[0]],[.28,[.2]],[.9,[-1]],[1.02,[1],1],[1.3,[.8]],[1.55,[0]]])[0];bd=k*11;yw=-k*22;
  if(u>=.28&&u<1.5){f.visible=true;if(u<1){f.position.set(L[0],L[1]-3+3,L[2]);f.rotation.set(key(u,[[.28,[0]],[.9,[-1.3]],[1.02,[1.2],1]])[0],-Math.PI/2,0,'YXZ')}else{var w=u-1;f.position.set(9-w*8,33+w*10-w*w*48,21+w*150);f.rotation.set(0,-Math.PI/2,0);f.rotateZ(-w*22)}}});
 if(t>=1.5)o.b.hatL.visible=t>3.1;rot(o,'body',bd,yw);rot(o,'head',-bd*.6,-yw*.8);rot(o,'beard',bd*.8);rot(o,'hair',-bd);rot(o,'mecR',0);rot(o,'mecL',0);hold(o,[-15,24,12],[-.3,1,-.5],38,0,null,[-1,-.8,-.2]);arm(o,'L',L,[1,.1,-.6])}
var LEN={idle:6,walk:1.6,power:4,'throw':3.4};
var POSE={
player:function(){},w_sword:function(){},w_axe:function(){},w_spear:function(){},w_mace:function(){},w_hatchet:function(){},w_gaunt:function(o,m,t){var k=m==='power'?key(t,[[0,[0]],[.8,[1]],[2.6,[1]],[3.4,[0]]])[0]:0;fan(o,'L',k)},
ender:function(o,m,t,fx){var b=Math.sin(t*1.05),w=m==='walk'?Math.sin(t*3.93):0;rot(o,'legR',w*20);rot(o,'legL',-w*20);rot(o,'shinR',Math.max(0,-w)*22);rot(o,'shinL',Math.max(0,w)*22);rot(o,'beard',b*4+w*3);
 if(m!=='power'){rot(o,'body',b*1.5);rot(o,'head',-b,Math.sin(t*1.05+1)*10);rot(o,'jaw',b*3);hold(o,[-22,17+b+w,17-w*4],[-.6,.85,.5],50,0,null);arm(o,'L',[17,17+b*1.5,15+w*7],[1,.1,-.7])}
 else{var bd=key(t,[[0,[0]],[.7,[-22]],[1.3,[-26]],[1.6,[22],1],[2.6,[22]],[3.6,[0]]])[0];rot(o,'body',bd);rot(o,'head',-bd*.7);rot(o,'jaw',key(t,[[0,[0]],[.7,[24]],[2.4,[24]],[3.4,[0]]])[0]);
  var p=key(t,[[0,[-22,17,17]],[.7,[-6,64,14]],[1.3,[-6,66,8]],[1.6,[-2,17,38],1],[2.6,[-2,17,38]],[3.6,[-22,17,17]]]),d=key(t,[[0,[-.6,.85,.5]],[.7,[0,1,-.5]],[1.3,[0,.8,-1]],[1.6,[0,-.62,1],1],[2.6,[0,-.62,1]],[3.6,[-.6,.85,.5]]]);hold(o,p,d,key(t,[[0,[50]],[.7,[90]],[2.6,[90]],[3.6,[50]]])[0],0,t>.45&&t<3?-5:null);if(!(t>.45&&t<3))arm(o,'L',[17,17,15],[1,.1,-.7]);fx.ring(t-1.6,0,58,'#c06cf0')}},
brute:function(o,m,t,fx){var b=Math.sin(t*2.1),w=m==='walk'?Math.sin(t*3.93):0,k,op;rot(o,'legR',w*24);rot(o,'legL',-w*24);
 if(m==='power'){k=key(t,[[0,[0]],[.9,[-.35]],[1.15,[1],1],[2.3,[1]],[3.2,[0]]])[0];op=key(t,[[0,[0]],[.8,[1]],[2.6,[1]],[3.3,[0]]])[0];fx.ring(t-1.15,34,52,'#ffa02e')}
 else{var q=m==='idle'?t%3:9;k=q<1.7?key(q,[[0,[0]],[.35,[.35]],[.5,[1],1],[.75,[.5]],[.95,[1],1],[1.2,[1]],[1.6,[0]]])[0]:0;op=0;if(m==='idle'){fx.spark(q-.5,33,18);fx.spark(q-.95,33,18)}}
 rot(o,'body',m==='power'?-k*3:b*1.2+k*2,w*5);rot(o,'head',k*3,m==='idle'?Math.sin(t*1.05)*8:0);rot(o,'earR',0,0,-b*3);rot(o,'earL',0,0,b*3);
 var a=[21,18+b*.7,9],c=[3.2,33.5,15.5],p=k<0?mix(a,[31,40,2],-k*2.8):mix(a,c,k),z=w*9;arm(o,'R',[-p[0],p[1],p[2]-z],[-1,.1,-.15]);arm(o,'L',[p[0],p[1],p[2]+z],[1,.1,-.15]);
 fan(o,'R',op);fan(o,'L',op)},
viking:function(o,m,t,fx){var F=o.fly||(o.fly=[model('w_hatchet',o.mat),model('w_hatchet',o.mat)]);F.forEach(function(f){if(!f.root.parent)o.root.add(f.root);f.root.visible=false});o.b.hatL.visible=o.b.hatR.visible=true;
 if(m==='throw'){toss(o,t,F);return}
 var b=Math.sin(t*2.1),w=m==='walk'?Math.sin(t*3.93):0;rot(o,'legR',w*24);rot(o,'legL',-w*24);
 if(m!=='power'){rot(o,'body',b*.8,w*4);rot(o,'head',2+b*1.6,Math.sin(t*1.05)*6);rot(o,'beard',b*1.5+w*2);rot(o,'hair',b+w*3);rot(o,'mecR',-b*2-w*4);rot(o,'mecL',-b*2+w*4);hold(o,[-13,25+b*.5+Math.abs(w),14],[-.3,1,-.5],38,0,null,[-1,-.8,-.2]);arm(o,'L',[14.5,17+b*.4,6-w*8],[1,.1,-.8])}
 else{var bd=key(t,[[0,[0]],[.6,[-16]],[1.5,[-14]],[1.9,[-18]],[2.12,[20],1],[2.9,[20]],[3.7,[0]]])[0];rot(o,'body',bd);rot(o,'head',key(t,[[0,[0]],[.6,[-20]],[1.5,[-20]],[1.9,[4]],[2.9,[-12]],[3.7,[0]]])[0]);rot(o,'beard',key(t,[[0,[0]],[.6,[24]],[1.5,[24]],[2.1,[6]],[3.7,[0]]])[0]);fx.aura(t-.6,1.6,'#ff5a2a');
  var p=key(t,[[0,[-13,25,14]],[.6,[-25,44,4]],[1.5,[-25,45,4]],[1.9,[-3,52,4]],[2.12,[-1,20,24],1],[2.9,[-1,20,24]],[3.7,[-13,25,14]]]),d=key(t,[[0,[-.3,1,-.5]],[.6,[-.3,1,.1]],[1.5,[-.3,1,.1]],[1.9,[0,.7,-1]],[2.12,[0,-.18,1],1],[2.9,[0,-.18,1]],[3.7,[-.3,1,-.5]]]),two=t>1.75&&t<3.1;hold(o,p,d,key(t,[[0,[38]],[.6,[60]],[1.75,[90]],[2.9,[90]],[3.7,[38]]])[0],two?3:0,two?-5:null);if(!two)arm(o,'L',key(t,[[0,[14.5,17,6]],[.6,[25,40,8]],[1.5,[25,40,8]],[1.75,[10,46,8]],[3.1,[12,24,16]],[3.7,[14.5,17,6]]]),[1,.1,-.6]);fx.ring(t-2.12,0,34,'#ffb84c',34)}},
sentinel:function(o,m,t,fx){var b=Math.sin(t*1.05),w=m==='walk'?Math.sin(t*3.93):0,y=-4,z=17,tilt=0;rot(o,'legR',w*17);rot(o,'legL',-w*17);
 if(m==='power'){y=key(t,[[0,[-4]],[1.1,[17]],[1.6,[18]],[1.8,[-4],1],[4,[-4]]])[0];rot(o,'body',key(t,[[0,[0]],[1.1,[-7]],[1.6,[-7]],[1.8,[6],1],[2.8,[6]],[3.8,[0]]])[0]);rot(o,'head',key(t,[[0,[0]],[1.1,[-4]],[1.8,[10],1],[2.8,[10]],[3.8,[0]]])[0]);fx.ring(t-1.8,0,64,'#29dfeb');fx.aura(t-1.8,1.8,'#29dfeb')}
 else if(m==='walk'){y=5;rot(o,'body',2,w*3);rot(o,'head',0)}else{rot(o,'body',b*.5);rot(o,'head',4+b,Math.sin(t*1.05+2)*7)}
 hold(o,[0,y+54,z],[0,-1,0],0,null,null);arm(o,'R',[-2.4,y+59,z],[-1,-.35,-.2]);arm(o,'L',[2.4,y+55,z+.5],[1,-.35,-.2]);rot(o,'tend0',0,b*8,b*4);rot(o,'tend3',0,-b*8,-b*4)},
drowned:function(o,m,t,fx){var b=Math.sin(t*1.05),w=m==='walk'?Math.sin(t*3.93):0;rot(o,'legR',w*24);rot(o,'legL',-w*24);rot(o,'cape',b*2+(m==='walk'?14+w*4:0));rot(o,'kelp',b*4,0,b*3);o.item.visible=true;
 if(m!=='power'){rot(o,'body',b,w*3);rot(o,'head',-b,Math.sin(t*1.05+1)*11,b*3);hold(o,[-19,21+Math.abs(w)*1.5,10],[-.06,1,.06],0,0,null);arm(o,'L',[16,21+b*1.5,15-w*8],[1,.1,-.7])}
 else{var k=key(t,[[0,[0]],[.8,[1]],[1.25,[1.12]],[1.42,[-.5],1],[1.9,[-.5]],[2.9,[-.3]],[3.6,[0]]])[0];rot(o,'body',k>0?-k*8:-k*30,k>0?-k*24:-k*34);rot(o,'head',0,k>0?k*22:k*20);rot(o,'cape',k<0?-k*30:0);
  var f=t<1.38?0:t<1.7?(t-1.38)/.32:t<2.5?1:t<3.05?1-(t-2.5)/.55:0,p=key(t,[[0,[-19,21,10]],[.8,[-17,41,-6]],[1.25,[-17,42,-10]],[1.38,[-13,40,14],1],[3.05,[-15,34,14]],[3.6,[-19,21,10]]]),d=key(t,[[0,[-.06,1,.06]],[.8,[.05,.1,1]],[1.38,[.05,.02,1],1],[1.7,[.05,-.5,1]],[2.5,[.05,-.5,1]],[3.05,[0,.5,1]],[3.6,[-.06,1,.06]]]);
  if(f>0){hold(o,[p[0]+f*8,p[1]-f*f*26,p[2]+f*46],d,0,null);arm(o,'R',[-12,37,18],[-1,-.3,-.6])}else hold(o,p,d,0,0,null,[-1,.2,-.6]);arm(o,'L',k>0?mix([16,21,15],[9,40,20],cl(k)):[17,24,2],[1,-.2,-.5]);fx.bolt(t-1.72,-3,62,'#9ff4ff');fx.ring(t-1.72,0,26,'#5fe8e0',62)}}
};
window.BossView=function(cv,base,done){
 var R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:true,preserveDrawingBuffer:!!window.BOSS_SHOT}),S=new T.Scene(),C=new T.PerspectiveCamera(26,1,10,2400),n=0,ld=new T.TextureLoader();
 function tex(u){var x=ld.load(base+u,function(){if(++n===3)done&&done()});x.magFilter=x.minFilter=T.NearestFilter;x.generateMipmaps=false;return x}
 var at=tex('bosses.png'),gl=tex('bosses-glow.png'),gr=tex('boss-floor.png'),mat=new T.MeshLambertMaterial({map:at,emissive:0xffffff,emissiveMap:gl,alphaTest:.5,side:T.DoubleSide});
 S.add(new T.HemisphereLight(0xffffff,0x8c8ca0,.62));var l=new T.DirectionalLight(0xffffff,.52);l.position.set(-50,90,70);S.add(l);var l2=new T.DirectionalLight(0xffffff,.34);l2.position.set(80,20,30);S.add(l2);
 var cur=null,pl=model('player',mat),mods={},floor=new T.Group();S.add(floor);
 var fxG=new T.Group();S.add(fxG);var cube=new T.BoxGeometry(2,2,2);
 function dot(x,y,z,c,s){var m=new T.Mesh(cube,new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);m.scale.setScalar(s||1);fxG.add(m)}
 var fx={ring:function(t,y,rad,c,z){if(t<0||t>.75)return;var r=8+rad*ez(t/.75),k=Math.round(r*1.1),s=1.5*(1-t/.75*.7);for(var i=0;i<k;i++){var a=i/k*6.283;dot(Math.cos(a)*r,(y||0)+1+(y?0:Math.sin(i*7)*1.2+1),Math.sin(a)*r+(z||0),i%3?c:'#ffffff',s)}},
  spark:function(t,y,z){if(t<0||t>.28)return;for(var i=0;i<16;i++){var a=i*2.4,r=3+t*50;dot(Math.cos(a)*r*.5,y+Math.sin(a)*r,z+(i%3)*2,i%2?'#ffb83e':'#fff0a8',.6)}},
  aura:function(t,d,c){if(t<0||t>d)return;for(var i=0;i<34;i++){var a=i*2.399,h=((t*30+i*13)%60);dot(Math.cos(a)*(15+i%5*2),h+4,Math.sin(a)*(13+i%4*2),i%4?c:'#ffffff',.55)}},
  bolt:function(t,x,z,c){if(t<0||t>.4)return;var px=x,pz=z,s=Math.floor(t*14);for(var y=0;y<120;y+=2.4){px+=((y*7+s*31)%5-2)*.9;dot(px,y,pz,c,1.6);dot(px,y,pz+1.6,'#ffffff',.9)}}};
 function lay(i){while(floor.children.length)floor.remove(floor.children[0]);var u=function(a,h){return [i/5+.0005,1,(i+1)/5-.0005,1,i/5+.0005,1-(h||1),(i+1)/5-.0005,1-(h||1)]};
  for(var a=-3;a<=3;a++)for(var b=-3;b<=3;b++){if(Math.abs(a)+Math.abs(b)>4)continue;var g=new T.BoxGeometry(16,8,16),q=g.attributes.uv;for(var f=0;f<6;f++){var w=u(0,f===2||f===3?1:.5);for(var k=0;k<4;k++)q.setXY(f*4+k,w[k*2],w[k*2+1])}var m=new T.Mesh(g,lay.m||(lay.m=new T.MeshLambertMaterial({map:gr})));m.position.set(a*16,-4,b*16);floor.add(m)}}
 this.set=function(k){if(cur)S.remove(cur.root);cur=mods[k]||(mods[k]=model(k,mat));S.add(cur.root);if(k!=='player')lay(FLOOR[k]);S.add(pl.root)};
 this.len=function(m){return LEN[m]};
 this.draw=function(mode,t,yaw,o){o=o||{};while(fxG.children.length){fxG.children[0].material.dispose();fxG.remove(fxG.children[0])}POSE[cur.name](cur,mode,t%LEN[mode],fx);
  var px=o.px===undefined?44:o.px;pl.root.visible=!o.solo;pl.root.position.set(px,0,o.pz===undefined?10:o.pz);var w=cv.width,h=cv.height;C.aspect=w/h;C.updateProjectionMatrix();var d=(o.d||262)*(w/h<1?1/Math.max(.62,w/h)*.86:1),cy=o.cy===undefined?38:o.cy,e=(o.el===undefined?13:o.el)*D2;C.position.set((o.cx||0)+Math.sin(yaw)*Math.cos(e)*d,cy+Math.sin(e)*d,Math.cos(yaw)*Math.cos(e)*d);C.lookAt(o.cx||0,cy,0);floor.visible=!o.nofloor;R.render(S,C)};
 this.top=function(k){this.set(k);POSE[k](cur,'idle',0,fx);cur.root.updateMatrixWorld(true);var b=new T.Box3();cur.root.traverse(function(o){if(o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});return [b.min.x,b.max.x,b.min.y,b.max.y]};
 this.size=function(w,h){R.setSize(w,h,false)}};
})();
