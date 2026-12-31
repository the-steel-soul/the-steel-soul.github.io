// The five bosses in blocks: 1 pixel = 1 unit, every block on its own joint.
(function(){
var A=window.Bod,R=A.R,ton=A.ton,H=A.H,both=A.both,abs=Math.abs;
var GL=function(c){return [c,1]},P=function(r,b){return function(q){return ton(r,2+(b||0)+q.n)}};
// drawn grid on a face: rows from top, '.' keeps the base
function grid(q,x0,y0,rows,pal,base){var j=q.j-y0,i=q.i-x0,c=rows[j]&&rows[j][i];return c&&c!=='.'?pal[c]:base}
// plate with a worn bright rim over a dark body
function rim(tr,body,o){o=o||{};return function(q){var ed=q.i===0||q.j===0||q.i===q.W-1||q.j===q.H-1;if(q.W<3||q.H<3)ed=o.thin!==false;if(ed&&H(q.i+q.j*3,q.f.charCodeAt(0),q.sd)>(o.worn||.08))return ton(tr,2.4+(q.j===0?.8:q.j===q.H-1?-.9:0)+q.n*.5);return body(q)}}
// horn or spike: blocks that shrink and turn. d: step, r: turn per step
function horn(b,bone,p,n,w,len,rot,turn,paint){var T=window.THREE,D=Math.PI/180,pos=new T.Vector3(p[0],p[1],p[2]),r=rot.slice();for(var i=0;i<n;i++){var k=w-(w-1)*i/Math.max(1,n-1),qr=new T.Quaternion().setFromEuler(new T.Euler(r[0]*D,r[1]*D,r[2]*D,'YXZ')),up=new T.Vector3(0,1,0).applyQuaternion(qr);(function(i,k){b.cube(bone,[pos.x-k/2,pos.y-.6,pos.z-k/2,k,len+.6,k],function(q){return paint(q,i/(n-1||1))},{rot:r.slice(),piv:[pos.x,pos.y,pos.z]})})(i,k);pos.addScaledVector(up,len);r=[r[0]+turn[0],r[1]+turn[1],r[2]+turn[2]]}}
function S0(o){var r={foot:6,hs:1.35};for(var k in o)r[k]=o[k];return r}
var rag=function(q,from,sd){return q.V>from&&H(q.i>>1,sd||3,q.sd)<(q.V-from)/(1-from)*.95};
// one closed fist, the same width as the forearm, with the knuckle lines painted
function hands(b,w,h,d,paint,o){o=o||{};var S=b.S,dk=function(k){var g=Array.isArray(k),v=parseInt((g?k[0]:k).slice(1),16),m=function(x){return Math.round(x*.72)};return '#'+((1<<24)|(m(v>>16)<<16)|(m(v>>8&255)<<8)|m(v&255)).toString(16).slice(1)};both(function(l,s){var x=s*S.shW;b.cube('ha'+l,[x-w/2,S.wr-h-(o.f?o.f*.4:1),-d/2,w,h+(o.f?o.f*.4:1)+.6,d],function(q){var k=paint(q);return q.f!=='t'&&q.f!=='d'&&q.j>=q.H-3&&q.j<q.H-1&&q.i%2===1&&q.W>3?dk(k):k},{inf:.02})})}
// ------------------------------------------------------------------ Old Lumberjack, 3.5 blocks
Bod.make.viking=function(Z){var S=S0({H:56,hip:24,knee:13,ank:3,pel:25,abd:29,che:33.5,nek:44,hed:45,sh:41,shW:Z?12.4:11.5,el:31,wr:21.5,hipW:4,foot:7,hs:1.45});S.col={t:4,s:3.8,h:5.2,c:9,d:5.6,n:3};var b=A.frame(S);
 var plaid=function(q){var X=q.f==='l'||q.f==='r'?q.z+40:q.x+42,a=Math.floor(X)%6<2,c=Math.floor(q.y+60)%6<2;return a&&c?'#120808':a||c?R.flan[1]:R.flan[q.r>.85?3:2]};
 // bare skin: muscle planes, old scars, storm ink that glows
 var INK=['#173a56','#1d5a86'],SC=['#e8bda4','#8a4f42'],HOT='#6fd0ff';
 var FR={ // chest and belly, 19 wide, from y 45 down; k ink, K lit ink, s scar, d fold, l light
  c:['...................','..l.....d.d.....l..','.lll...ld.dl...lll.','.kKkll.ld.dl.llkKk.','k...kklld.dllkk..sk','k.K..kdld.dld..Ks.k','k...kkdld.dldks..k.','.kKkddddd.ddddskKk.','..ddddd.d.d.ddddd..','ss.....ld.dl.......','..sss..ld.dl.......','.....ssld.dl.......'],
  a:['..dlll.d.d.llld..','...ll..d.d..ll...','ss.dddddddddd....','..ssll.d.d.lll...','...ll..d.d..ll.ss','...ddddddddddss..','...ll..d.d.sll...','..dll..d.d..lld..'],
  b:['.........K.........','..l.....KkK.....l..','.lll...KkKkK...lll.','..ll..Kk.K.kK..ll..','.....Kk.KkK.kK.....','..s..kKkk.kkKk.....','...s...K.K.K.......','....s..kKkKk..ss...','.....s...K..ss.....','......s..k.s.......','.........K.........','..dd.....k.....dd..']};
 var mk=function(c,q,b0){if(!c||c==='.')return ton('vil',b0+q.n*.7);return c==='k'?INK[0]:c==='K'?['#12466e',1]:c==='s'?SC[(q.i+q.j)%5?0:1]:c==='d'?ton('vil',b0-1.3):ton('vil',b0+1.2)};
 var skin=function(q){if(q.f==='f'||q.f==='b'){var ch=q.y>34.6,m=q.f==='b'?FR.b:ch?FR.c:FR.a,j=q.f==='b'?Math.floor((45-q.y)*.72):ch?Math.floor(45-q.y):Math.floor(35-q.y),w=m[0].length,i=Math.floor(q.x+w/2),row=m[Math.max(0,Math.min(m.length-1,j))];if(q.f==='b')i=w-1-i;return mk(row[Math.max(0,Math.min(w-1,i))],q,2.3)}
  return (q.f==='l'||q.f==='r')&&q.y>28&&q.y<41&&Math.floor(q.y)%3===0&&q.z>0?ton('vil',1):ton('vil',2+q.n*.8)};
 both(function(l,s){var x=s*S.hipW;b.limb([['thi'+l,25,13],['shi'+l,13,3]],x,0,7,7,function(q){if(q.y>9.5)return ton('calca',2+q.n);if(q.y>7)return ton('lobo',2.5+q.n);return Math.floor(q.y)%3===0?ton('couro',3):ton('cab',2+q.n)});
  b.cube('shi'+l,[x-4,7,-4,8,3,8],function(q){return q.j===2&&q.i%2?null:ton('lobo',2.4+q.n)});b.cube('ft'+l,[x-3.5,0,-3.5,7,4,7],function(q){return q.j===3?R.cab[0]:ton('cab',2+q.n)},{inf:.1});b.cube('to'+l,[x-3.5,0,3.5,7,3,3],function(q){return q.j===2?R.cab[0]:ton('cab',2.4+q.n)},{inf:.1})});
 b.cube('pel',[-7,22.5,-4,14,6.5,8],function(q){if(q.y>25&&q.y<28)return q.y>27?R.couro[2]:R.cab[2];return q.y>28?(Z?skin(q):plaid(q)):ton('calca',2+q.n)});b.cube('pel',[-2,24.5,4,4,4,1],function(q){return q.f==='f'&&(q.i===1||q.i===2)&&(q.j===1||q.j===2)?R.cab[1]:ton('aco',3+q.n*.6)});
 var shirt=function(q){var X=Math.floor(q.x+40)-40;if(q.f==='f'&&q.y>38&&abs(q.x)<(q.y-37)*.5)return ton('vil',1.6+q.n*.6);if((q.f==='f'||q.f==='b')&&abs(abs(q.x)-5)<1)return abs(q.x)>5?R.cab[1]:R.cab[3];return plaid(q)};
 if(Z){b.cube('abd',[-7.5,28,-4.2,15,7.5,8.4],skin);b.cube('che',[-9.5,34.6,-5,19,10.4,10],skin,{inf:.05});
  // slabs that stand out of the block: chest, back, neck
  both(function(l,s){b.cube('che',[s>0?.5:-8.5,38,4.6,8,5,1.5],function(q){return q.f==='d'?ton('vil',.8):q.f==='f'?skin({f:'f',x:q.x,y:q.y,n:q.n,i:q.i,j:q.j}):ton('vil',2.4+q.n*.6)});b.cube('che',[s>0?2:-9,36,-6,7,7,1.2],function(q){return q.f==='b'?skin({f:'b',x:q.x,y:q.y,n:q.n,i:q.i,j:q.j}):ton('vil',2+q.n*.6)});b.cube('cla'+l,[s>0?2.5:-10.5,44,-3.6,8,2.4,7],P('vil',.2),{rot:[0,0,s*-14],piv:[s*2.5,45,0]});b.cube('up'+l,[s*S.shW-(s>0?3.6:4.8),37.4,-4,8.4,6.6,8],function(q){var y=Math.floor(q.y);if((q.f==='l'||q.f==='r')&&(q.f==='l')===(s>0)){var g=['..kKk...','.k...k..','.K.k.K..','.k...k..','..kKk...'][43-y];if(g&&g[q.i]!=='.'&&g[q.i])return mk(g[q.i],q,2)}if(l==='L'&&q.f==='f'&&q.i+q.j===6)return SC[0];return ton('vil',(q.j===0?3.1:q.j>5?1.2:2.3)+q.n*.6)})});
 }else{b.cube('abd',[-7.5,28,-4.5,15,7,9],shirt);b.cube('che',[-8.5,33,-5,17,12,10],shirt,{inf:.05});}
 var pel=function(q){return ton('lobo',2.3+q.n*1.2)};
 if(!Z)b.cube('che',[-9,40.5,-6,18,5,12],function(q){if(q.f==='f'&&abs(q.x)<4.6-q.j*.6)return null;return q.j===4&&'fblr'.indexOf(q.f)>=0&&H(q.i>>1,1,q.sd)>.45?null:pel(q)},{no:'d',inf:.15});
 if(!Z)both(function(l,s){b.cube('cla'+l,[s>0?7:-15,40,-5.5,8,5.5,11],function(q){return q.j>=4&&'fblr'.indexOf(q.f)>=0&&H(q.i>>1,2,q.sd)>.4?null:pel(q)},{no:'d',inf:.1})});
 if(!Z)b.cloth({bone:'che',seg:5,len:25,stiff:.02,rad:1.2,grav:1.5,damp:.9,cols:[-8,0,8].map(function(x){return [x,42,-6.4,0,-1,-.06]}),w:16,paint:function(q){return rag(q,.72)?null:pel(q)}});
 // ink bands round the arms: knots on the left, a storm line on the right
 var armz=function(q,l,s){var y=Math.floor(q.y),z=(q.i+(q.f==='l'||q.f==='r'?2:0))%4;if(l==='L'){if(y===36||y===32)return INK[0];if(y<36&&y>32)return (y+q.i)%3===0?['#12466e',1]:(y-q.i+40)%3===0?INK[0]:ton('vil',2+q.n*.6);if(y===29)return z<2?INK[0]:ton('vil',2)}else{var zz=Math.abs((y%6)-3);if(q.f!=='t'&&q.f!=='d'&&q.i>1&&q.i<6&&q.i-2===zz)return ['#12466e',1];if(y===34&&q.i<4||y===33&&q.i>2)return SC[0]}return ton('vil',2.1+q.n*.8-(y===31?.9:0))};
 both(function(l,s){var x=s*S.shW;b.limb([['up'+l,42.6,31],['fo'+l,31,21.5]],x,0,Z?7.2:6,Z?7.2:6,function(q){if(Z&&q.y>=27)return armz(q,l,s);if(q.y>28.6)return q.y<30?R.flan[3]:plaid(q);if(q.y<27&&q.y>21.6)return Math.floor(q.y)===23||Math.floor(q.y)===26?R.couro[1]:ton('couro',2+q.n*.7);return ton('vil',2+q.n*.8)});if(!Z)b.cube('fo'+l,[x-3,28.5,-3,6,2,6],plaid,{inf:.4,no:'td'})});
 hands(b,Z?5.8:5,4,Z?5.8:5,function(q){return ton('vil',2+q.n*.8)});
 // head: high forehead, tired eyes, scar, braided beard
 var V=R.vil,G=R.gris;
 b.cube('hed',[-4.5,45,-4.5,9,10,9],function(q){if(Z&&(q.f==='f'||q.f==='r')){var BO=(q.f==='f'?['...X.....','sssXs....','ssXx.....','sXXXs....','sskXk....','XwB..kBw.','Xs.......','X........','x........','.........']:['','','','','','','','........X','.......xX','.......x.'])[q.j],bc=BO&&BO[q.i];if(q.f==='f'&&q.j===5)bc='XwB...Bw.'[q.i];if(bc==='s')return ton('vil',2+q.n*.6);if(bc==='k')return R.vil[0];if(bc==='X')return ['#1258cc',1];if(bc==='x')return ['#0c3c96',1];if(bc==='B')return ['#1266e0',1];if(bc==='w')return ['#6d8fa0',1]}if(q.f==='f'){var c=grid(q,0,0,['ggggggggg','g..r.r..g','..gg.gg..','ggdd.ddgg','.kkk.kkk.','.Wek.keW.','.oo...oo.','.o.....o.','.........','.........'],{g:G[2],r:V[1],d:V[1],k:V[0],W:'#cdd2d0',e:'#3f5f74',o:'#86584c'},null);if(c)return c;if(q.i===6&&q.j<2||q.i===7&&(q.j===6||q.j===7))return '#e0b09a';return ton('vil',2+q.n*.6)}
  if(q.f==='d')return V[1];if((q.f==='l'||q.f==='r')&&q.j>4&&q.j<8&&(q.f==='l'?q.i>2&&q.i<5:q.i>3&&q.i<6))return V[q.j===6?1:2];return ton('gris',2+q.n*.9-(q.i%3===0?.6:0))});
 b.cube('hed',[-1,48,4.5,2,4,2],function(q){return q.j===3?V[1]:ton('vil',2.5+q.n*.4)});
 var hair=function(q){return ton('gris',2.1+q.n*.8-(q.i%3===0?.9:0))},br=function(q){var v=(q.j+Math.floor(q.c))%4;return G[[1,2,4,3][v]]};
 b.cube('hed',[-5,53.5,-5,10,2,9],hair,{inf:.05});
 b.cloth({bone:'hed',seg:4,len:Z?9:19,stiff:.04,rad:.8,grav:1.6,damp:.88,cols:[[0,52,-5,0,-1,-.12]],box:[10,2],paint:function(q){return rag(q,.78)?null:hair(q)}});
 both(function(l,s){b.cube('hed',[s*5-.5,44,-4.5,1,10,5],hair);b.cloth({bone:'hed',seg:4,len:13,stiff:.06,rad:.9,grav:1.8,damp:.86,side:false,cols:[[s*5,46.5,1.5,0,-1,.1]],box:[2,2],paint:function(q){return Math.floor(q.Y)===10?R.aco[3]:q.V>.95&&q.i?null:br(q)}})});
 // moustache on the head, beard on the jaw, braid hanging from the beard
 b.cube('hed',[-3.5,47,4.4,7,2,1.4],function(q){return q.j===1&&q.c<1?null:ton('gris',2.8+q.n*.7)});b.cube('hed',[-1.5,46,4.45,3,1,.6],function(){return '#4a201c'});
 b.cube('jaw',[-4.6,41,2.4,9,6,3],function(q){if(q.f==='f'&&q.j<1&&q.c<2)return null;return hair(q)},{inf:.1});b.cube('jaw',[-3.5,38.4,2.8,7,3,3],hair);
 b.cloth({bone:'jaw',seg:4,len:15,stiff:.05,rad:2.2,grav:1.9,damp:.86,side:false,cols:[[0,39,4.6,0,-1,.12]],box:[4,3],paint:function(q){var y=Math.floor(q.Y);return y===0||y===12?R.aco[3]:y>13&&(q.i===0||q.i===3)?null:br(q)}});
 var iron=function(q){return ton('aco',1.8+q.n)},run=function(q){return q.f!=='t'&&q.j===Math.floor(q.H/2)&&q.i%3===1?R.aco[0]:iron(q)};
 var bo=function(q){return ton('ossv',2.5+q.n)};if(!Z){b.cube('claR',[-16.5,43,-5,9,3,10],rim('aco',run,{worn:.12}),{rot:[0,0,24],piv:[-9,45,0]});b.cube('claR',[-17,40,-4.5,7,3,9],rim('aco',run,{worn:.12}),{rot:[0,0,38],piv:[-11,43,0]});b.cube('claR',[-17.2,36.6,-4,5,3,8],rim('aco',run,{worn:.12}),{rot:[0,0,52],piv:[-13,40,0]});
 [-3,0,3].forEach(function(z){horn(b,'claR',[-12.5,46.4,z],2,1.6,1.8,[0,0,24],[0,0,8],function(q){return ton('aco',3+q.n)})});
 b.cube('claL',[8,44,-4,8,5,7],function(q){if(q.f==='f'&&q.j===2&&(q.i===1||q.i===2||q.i===5||q.i===6))return '#120c08';return bo(q)},{rot:[0,14,-16],piv:[9,44,0]});b.cube('claL',[9.6,43.4,2.5,5,3.4,5],function(q){return q.f==='f'&&q.j===0&&q.c<1?'#120c08':q.j===3&&q.i%2?null:bo(q)},{rot:[0,14,-16],piv:[9,44,0]});[[0,1],[4,1]].forEach(function(t){horn(b,'claL',[10+t[0],43.4,7],2,1.4,1.4,[180,14,-16],[-10,0,0],bo)});
 b.cube('che',[-9.2,36,5,18.4,2,.8],function(q){return q.i%4===1?R.aco[3]:ton('cab',2.4+q.n)},{rot:[0,0,-24],piv:[0,37.5,5]});}
 [[-3.5,1],[3.6,0]].forEach(function(t){b.cloth({bone:'pel',seg:2,len:6,stiff:.06,rad:.6,grav:1.6,damp:.86,side:false,cols:[[t[0],25,4.8,0,-1,.05]],box:[2,1],paint:function(q){return q.Y<2?R.cab[3]:bo(q)}})});
 both(function(l,s){b.cube('shi'+l,[s*4-3,10.6,3,6,5,2],rim('aco',iron),{rot:[-6,0,0]});b.cube('fo'+l,[s*S.shW-(Z?4:3.6),23,Z?-4:-3.6,Z?8:7.2,4.4,Z?8:7.2],function(q){return q.j===0||q.j===3?R.aco[2]:null},{no:'td'})});
 return {S:S,b:b,weapon:'w_axe',ws:.68,breath:1.7,mass:.16,tip:[30,48],att:[{on:'pel',model:'w_hatchet',s:.8,p:[-8.4,.6,.6],r:[-12,90,0],id:'hatR'},{on:'pel',model:'w_hatchet',s:.8,p:[8.4,.6,.6],r:[-12,-90,0],id:'hatL'},{on:'pel',model:'w_hatchet',s:.8,p:[0,0,0],r:[0,0,0],id:'fly0'},{on:'pel',model:'w_hatchet',s:.8,p:[0,0,0],r:[0,0,0],id:'fly1'}]}};
// ------------------------------------------------------------------ Drowned King: skeleton, villager, zombie, drowned. 3 blocks
Bod.make.vikingz=function(){return Bod.make.viking(1)};
Bod.make.drowned=function(){var S=S0({H:48,hip:19,knee:10.5,ank:2.5,pel:20,abd:23,che:27,nek:37,hed:38,sh:34.5,shW:8.5,el:25.5,wr:16.5,hipW:3,foot:6,hs:1.25});S.col={t:3.3,s:3,h:4,c:6.6,d:4.2,n:2.4};var b=A.frame(S);
 var skin=function(q,v){return ton('afog',2+(v||0)+q.n+(H(q.i>>1,q.j>>1,q.sd+5)>.9?-1.4:0))},bone=function(q,v){return R.osso[Math.max(0,Math.min(4,Math.round(1.4+(v||0)+q.n*.8)))]},mo=function(q){return H(q.i>>1,q.j>>1,q.sd+8)>.8},coat=function(q,v){return ton('abis',2.2+(v||0)+q.n)},gold=function(q){return ton('our2',2.6+q.n)};
 // left leg booted, right leg bare with the shin bone showing
 b.limb([['thiL',20,10.5],['shiL',10.5,2.5]],3,0,5,5,function(q){return q.y>8?coat(q):ton('cab',2+q.n)});b.cube('shiL',[.5,6.5,-2.5,5,2,5],function(q){return ton('cab',2.8+q.n)},{inf:.45,no:'d'});b.cube('ftL',[.5,0,-2.5,5,3,5],function(q){return q.j===2?R.cab[0]:ton('cab',2+q.n)},{inf:.15});b.cube('toL',[.5,0,2.5,5,2,3],function(q){return q.j===1?R.cab[0]:ton('cab',2.2+q.n)},{inf:.15});
 b.limb([['thiR',20,10.5],['shiR',10.5,2.5,[4,4]]],-3,0,5,5,function(q){if(q.y>9+H(q.i>>1,2,q.sd)*4)return coat(q);if(q.f==='f'&&q.c<1.1&&q.y<9&&q.y>3)return bone(q,1);return skin(q)});b.cube('ftR',[-5,0,-2,4,3,4],skin,{inf:.05});b.cube('toR',[-5,0,2,4,1.6,3],function(q){return q.f==='f'&&q.i%2?R.afog[0]:skin(q)},{inf:.05});
 b.cube('pel',[-5,17.5,-3,10,6,6],function(q){return q.y>19.4&&q.y<22.6?(q.y>21.6||q.y<20.4?R.our2[2]:ton('cab',2.4+q.n)):coat(q)});b.cube('pel',[-2,19,3,4,4,1],function(q){return q.f==='f'&&q.c<1&&(q.j===1||q.j===2)?(q.j===1?'#5fe8e0':'#2f9f9a'):gold(q)});
 // open coat: ribs under green skin
 var tor=function(q){var x=q.x,y=q.y;if(q.f==='f'){var bd=Math.round(y-(30+x*1.1));if(abs(bd)<=1)return bd===0&&Math.floor(x+20)%3===0?R.our2[4]:R.cab[bd===0?3:1];if(y>30&&abs(y-(35.5-Math.sqrt(Math.max(0,1-x*x/22))*3))<.7&&abs(x)<4.6)return R.our2[Math.floor(x+20)%2?4:2];
   var op=2.6+(y>30?1.2:0);if(abs(x)<op){if(y<25)return y<24?skin(q,-.4):'#0c1a18';if(abs(x)<.6)return bone(q,.6);var rib=Math.floor(y)%2===0;return rib?(mo(q)?R.afog[3]:bone(q,.4)):'#0c1a18'}if(abs(x)<op+1)return gold(q)}
  if(q.f==='b'&&q.c<.6)return coat(q,-1);return coat(q)};
 b.cube('abd',[-5,22.5,-3,10,6,6],tor);b.cube('che',[-6,27,-3.5,12,11,7],tor,{inf:.05});b.cube('che',[-1,29,3.5,2,3,1],function(q){return q.f==='f'&&q.j===1?'#5fe8e0':gold(q)});
 both(function(l,s){var x=s*S.shW;
  b.limb([['up'+l,35.7,25.5],['fo'+l,25.5,16.5]],x,0,5,5,function(q){var cut=l==='R'?23+H(q.i>>1,4,q.sd)*2:18.5+H(q.i>>1,4,q.sd)*1.5;if(q.y>cut)return coat(q,Math.floor(q.y)%4===0?-.7:0);if(l==='R'&&(q.f==='l'||q.f==='f')&&q.y<21.5&&q.c<1.2)return bone(q,.6);return skin(q)});
  b.cube('fo'+l,[x-2.5,l==='R'?23:18.5,-2.5,5,2,5],gold,{inf:.4,no:'td'});
  b.cube('cla'+l,[s>0?5:-12,36,-3.5,7,2,7],gold,{inf:.1});b.cloth({bone:'cla'+l,seg:1,len:3,stiff:.2,rad:.1,col:false,cols:[[s*11.8,36.4,-3,s*.2,-1,0],[s*11.8,36.4,3,s*.2,-1,0]],w:6,paint:function(q){return q.i%2?null:R.our2[3]}})});
 hands(b,4,3,4,function(q){return skin(q,q.f==='d'?-1:0)});
 var L=[],i,an=function(i,n){var a=(i/n*320+20)*Math.PI/180,sq=Math.max(abs(Math.sin(a)),abs(Math.cos(a)));return [Math.sin(a)/sq*5.4,20.5,Math.cos(a)/sq*3.6,Math.sin(a)*.14,-1,Math.cos(a)*.14]};for(i=0;i<=8;i++)L.push(an(i,8));
 b.cloth({bone:'pel',seg:3,len:15,stiff:.05,rad:.8,grav:1.4,damp:.88,cols:L,w:32,paint:function(q){return rag(q,.55)||H(q.i>>1,q.j>>1,q.sd+3)>.97?null:ton('abis',2+q.n-(q.i%6===0?.8:0))}});
 b.cloth({bone:'che',seg:6,len:33,stiff:.012,rad:1,grav:1.15,damp:.93,cols:[-6.5,0,6.5].map(function(x){return [x,37,-4.2,0,-1,-.08]}),w:14,paint:function(q){return rag(q,.6)||(H(q.i>>1,q.j>>1,q.sd+3)>.95&&q.V>.3)?null:q.j<2?R.our2[2]:ton('roxo',2.2+q.n-(q.i%6===0?.8:0))}});
 b.cube('hed',[-4,38,-4,8,10,8],function(q){if(q.f==='f'){var c=grid(q,0,0,['aakakkaa','a.kkk..a','.k......','uuuuuuuu','kDDukDDk','kDeukeDk','.hh..hh.','.h....h.','.mtmtmm.','..mmmm..'],{a:R.alga[2],k:R.afog[1],u:R.afog[0],D:'#06100e',e:0,h:R.afog[1],m:'#0b1614',t:R.osso[2]},null);if(q.j===5&&(q.i===2||q.i===5))return GL('#d8fff0');if(c)return c;return skin(q)}if(q.f==='d')return R.afog[1];return q.j<7&&q.i%3!==1||q.j<3?ton('alga',2+q.n):skin(q)});
 b.cube('hed',[-1,40,4,2,4,2],function(q){return q.j===3?R.afog[1]:skin(q,.5)});
 b.cube('hed',[-4.5,46,-4.5,9,5,9],function(q){var k=q.i%4,h=k===1?0:k===3?3:2;if(q.f==='r'&&q.i>4)h+=1;if(q.j<h)return null;if(q.j===4)return R.our2[1];if(q.j===3&&k===1)return q.f==='f'&&q.i===5?GL('#5fe8e0'):'#2f8f8a';return gold(q)},{no:'td',rot:[-5,0,-5],piv:[0,47,0],sh:0});
 b.cloth({bone:'hed',seg:4,len:15,stiff:.03,rad:.6,grav:.9,damp:.9,cols:[[-4,45,-4.4,0,-1,-.1],[4,45,-4.4,0,-1,-.1]],w:8,paint:function(q){return q.i%4===3||rag(q,.5)?null:ton('alga',2+q.n)}});
 both(function(l,s){b.cloth({bone:'hed',seg:3,len:11,stiff:.04,rad:.5,grav:.9,damp:.9,cols:[[s*4.3,45,-3,0,-1,0],[s*4.3,45,2,0,-1,0]],w:5,paint:function(q){return q.i%3===2||rag(q,.5)?null:ton('alga',2+q.n)}})});
 b.cloth({bone:'jaw',seg:2,len:5,stiff:.06,rad:.4,grav:1,cols:[[-2,38.6,4.2,0,-1,.05],[2,38.6,4.2,0,-1,.05]],w:4,paint:function(q){return q.i===1||rag(q,.4)?null:ton('alga',2+q.n)}});
 var rb=function(q){return mo(q)?R.afog[3]:ton('ossv',2.6+q.n)};
 [[34.4,4.6],[32.4,5],[30.4,5],[28.2,4.4]].forEach(function(t,i){both(function(l,s){b.cube('che',[s>0?.8:-.8-t[1],t[0]-.5,3.1,t[1],1,1.4],rb,{rot:[0,s*14,s*-10],piv:[s*.8,t[0],3.6]});b.cube('che',[s>0?t[1]+.6:-t[1]-1.8,t[0]-1.6,-1,1.2,1,4.6],rb,{rot:[8,0,0]})})});b.cube('che',[-.8,27.4,3.4,1.6,8.4,1.2],rb);
 b.cube('abd',[-1,22.6,-1.4,2,5,2],rb);
 // shoulders: shell plates in steps, each one leaning out
 both(function(l,s){[[36.6,8,3,16],[34.4,7,2.6,34],[32.2,5.4,2.2,50]].forEach(function(t,i){var x=s*(6.6+i*1.4);b.cube('cla'+l,[s>0?x:x-t[1],t[0]-.4,-4+i*.5,t[1],t[2],8-i],rim('ourv',function(q){return q.f!=='t'&&q.i%3===1?R.abis[0]:ton('abis',2.8+q.n)},{worn:.2}),{rot:[0,0,s*-t[3]],piv:[x,t[0]+1.6,0]})});
  horn(b,'cla'+l,[s*8,39,-1.6],3,2,2.2,[-16,0,s*-18],[0,0,s*10],function(q,u){return u>.6?R.coral[4]:ton('coral',1.6+u*1.6+q.n*.7)});horn(b,'cla'+l,[s*11,38,1.2],2,1.8,2,[10,0,s*-40],[0,0,s*12],function(q,u){return u>.5?R.coral[4]:ton('coral',2+q.n*.7)})});
 horn(b,'che',[-3,36,-4],3,2,2.6,[-46,0,16],[14,0,6],function(q,u){return ton('coral',1.4+u*2.4+q.n*.6)});horn(b,'che',[3.4,33,-4],3,1.8,2.2,[-58,0,-20],[16,0,-8],function(q,u){return ton('coral',1.4+u*2.4+q.n*.6)});
 [[-4,2,3,8],[0,3.4,4,0],[4,1.4,3,-8]].forEach(function(t){horn(b,'hed',[t[0],49.4,t[1]],3,1.6,t[2]*.62,[10,0,t[3]],[-4,0,0],function(q,u){return u>.8?R.ourv[4]:ton('ourv',2+q.n)})});[-4,4].forEach(function(x){horn(b,'hed',[x,49,-3.6],3,1.6,1.6,[-12,0,x*-2.4],[0,0,0],function(q){return ton('ourv',1.8+q.n)})});
 b.cube('shiR',[-6,8,2,6,4,2],rim('ourv',function(q){return q.f==='f'&&q.c<1&&q.j===1?GL('#5fe8e0'):ton('abis',2.6+q.n)}),{rot:[-6,0,0]});
 return {S:S,b:b,weapon:'w_spear',ws:.745,breath:1.1,mass:.1,tip:[34,59],att:[]}};
// ------------------------------------------------------------------ Brute Champion, bare chest. 3 blocks
Bod.make.brute=function(){var S=S0({H:48,hip:18,knee:10,ank:3,pel:20,abd:23.5,che:28,nek:38,hed:38,sh:35,shW:14,el:25,wr:14,hipW:4.8,foot:8,hs:2.1,hz:2,nz:1});S.col={t:4.6,s:4.4,h:6,c:11,d:6.6,n:4};var b=A.frame(S),pl=function(q,v){return ton('pele',2.1+(v||0)+q.n*.8)},D=R.pele;
 both(function(l,s){var x=s*S.hipW;b.limb([['thi'+l,19,10],['shi'+l,10,3]],x,0,8,8,function(q){return q.y>6?ton('couro',2+q.n):q.y>5?R.ouro[2]:ton('preto',2+q.n)});b.cube('ft'+l,[x-4,0,-4,8,4,8],function(q){return q.j===3?R.preto[0]:ton('preto',2+q.n)},{inf:.12});b.cube('to'+l,[x-4,0,4,8,3,3],function(q){return q.j===2?R.preto[0]:ton('preto',2.4+q.n)},{inf:.12})});
 b.cube('pel',[-8,16.5,-5,16,8,10],function(q){return q.y>20.4&&q.y<23.6?(q.y>22.6?R.couro[3]:R.couro[1]):q.y>=23.6?pl(q):ton('couro',2+q.n)});b.cube('pel',[-3,19.5,5,6,5,1],function(q){return q.f==='f'&&q.c<2&&q.j>0&&q.j<4?R.couro[0]:ton('ouro',2.8+q.n)});
 // stomach and chest drawn on the skin
 b.cube('abd',[-9,23,-5.5,18,7,11],function(q){if(q.f==='f'){if(q.c<.6)return D[1];if(abs(q.x)<5&&(Math.floor(q.y)===25||Math.floor(q.y)===28))return D[1];if(abs(q.x)>5&&abs(q.x)<6)return D[1]}return pl(q)});
 b.cube('che',[-11,28,-6,22,11,12],function(q){var x=abs(q.x),y=q.y;if(q.f==='f'){if(x<.6&&y>29)return D[1];if(Math.floor(y)===30&&x>1&&x<9)return D[0];if(Math.floor(y)===31&&x>=9&&x<10)return D[1];if(Math.floor(y)===32&&abs(x-6)<1)return D[1];if(q.x<-3&&q.x>-8&&abs(y-(37.5+q.x*.6))<.6)return '#e0b092';if(y>31&&y<36&&x>2&&x<8)return pl(q,.6)}if(q.f==='b'){if(x<.6)return D[1];if(abs(x-5)<.6&&y>30&&y<36)return D[1]}return pl(q)},{inf:.05});
 both(function(l,s){b.cube('cla'+l,[s>0?3:-10,37.5,-4,7,3,8],pl)});
 both(function(l,s){var x=s*S.shW;b.cube('up'+l,[x-5,30,-5,10,8,10],function(q){return (q.f==='f'||q.f===(s>0?'l':'r'))&&q.j===7&&q.c<4?D[1]:pl(q,.2)},{inf:.05});b.cube('up'+l,[x-4.5,22.5,-4.5,9,9,9],function(q){return q.f==='f'&&q.c>1.6&&q.c<2.8&&q.j>1&&q.j<6?D[1]:pl(q,q.f==='f'&&q.c<1.6?.6:0)});b.cube('fo'+l,[x-4,20.5,-4,8,8,8],pl);
  b.cube('fo'+l,[x-5,14,-5,10,10,10],function(q){if(q.f==='t'||q.f==='d')return R.neth[1];if(q.j<2||q.j>7)return q.j===0||q.j===8?R.ouro[3]:R.ouro[1];if(q.c<1)return q.j%2?'#62e4dc':'#2cc2c4';return q.j===5?R.neth[0]:ton('neth',2.2+q.n)},{inf:.1})});
 hands(b,8,6,8,function(q){return q.f==='d'&&q.i%2&&q.j>0&&q.j<q.H-1?'#2cc2c4':ton('neth',2+q.n)},{f:4});
 b.cube('hed',[-6,38,-4,12,10,10],function(q){if(q.f==='f')return grid(q,0,1,['..ss........','.dddd..dddd.','.kwr....rwk.','..d......d..'],{d:D[0],s:'#e8c0a0',k:D[1],w:'#f0ead8',r:'#1a0a06'},pl(q));return pl(q)});
 b.cube('hed',[-1.5,47.5,-4,3,3,9],P('couro',-.4));b.cube('hed',[-3.5,39,6,7,5,3],function(q){return q.f==='f'&&(q.i===1||q.i===5)&&(q.j===1||q.j===2)?D[0]:pl(q,.7)});b.cube('hed',[-1.5,38.2,8.6,3,2,1],function(q){return q.f==='f'&&q.i===1&&q.j===0?null:ton('ouro',3+q.n*.6)});
 both(function(l,s){b.cube('jaw',[s*4.6-1,38,6,2,5,3],function(q){return ton('osso',2.6+q.n*.7)});b.cloth({bone:'hed',seg:2,len:8,stiff:.3,rad:.6,grav:.9,damp:.86,side:false,cols:[[s*6.6,46.5,1,s*.7,-1,0]],box:[2,6],paint:function(q){return q.f===(s>0?'r':'l')&&q.c<1.6&&q.Y>1&&q.Y<6?D[1]:pl(q)}})});
 var ne=function(q){return ton('neth',2+q.n)},st=function(q){return q.f==='f'&&q.i%4===2?R.ouro[3]:ton('couro',1.6+q.n)};
 b.cube('che',[-13,32,5.4,26,2.4,1.2],st,{rot:[0,0,34],piv:[0,33,6]});b.cube('che',[-13,32,-6.8,26,2.4,1.2],st,{rot:[0,0,-34],piv:[0,33,-6]});b.cube('che',[-2.5,31,6,5,5,1.6],rim('ouro',function(q){return q.f==='f'&&q.c<1&&abs(q.j-2)<1?GL('#62e4dc'):ne(q)}),{rot:[0,0,45]});
 [[36.6,13,4,-14],[33.4,12,4,-30],[30.4,9,3.6,-46]].forEach(function(t,i){b.cube('claR',[-8.4-i*1.8-t[1]+3,t[0],-7+i*.6,t[1],t[2],14-i*1.2],rim('ouro',ne),{rot:[0,0,-t[3]],piv:[-8.4-i*1.8,t[0]+3,0]})});
 [[-10,-3.4],[-10,3.4],[-15,0]].forEach(function(t,i){horn(b,'claR',[t[0],40+(i===2?-1:0),t[1]],3,3,2.4,[0,0,14+(i===2?22:0)],[0,0,6],function(q,u){return u>.7?R.ossv[4]:ton('ossv',1.8+u+q.n*.7)})});
 b.cube('upL',[9,29,-5.6,10.4,3,11.2],rim('ouro',ne),{});b.cloth({bone:'pel',seg:4,len:14,stiff:.05,rad:1,grav:1.5,damp:.88,cols:[[-3.6,20,5.8,0,-1,.05],[3.6,20,5.8,0,-1,.05]],w:8,paint:function(q){return rag(q,.72)?null:q.i===0||q.i===7?R.ouro[2]:ton('carm',2+q.n)}});b.cloth({bone:'pel',seg:4,len:15,stiff:.05,rad:1,grav:1.5,damp:.88,cols:[[-6,20,-5.8,0,-1,-.05],[6,20,-5.8,0,-1,-.05]],w:12,paint:function(q){return rag(q,.7)?null:q.i===0||q.i===11?R.ouro[2]:ton('carm',1.8+q.n)}});
 both(function(l,s){b.cube('thi'+l,[s>0?6:-10.4,12.4,-4.6,4.4,8,9.2],rim('ouro',ne),{rot:[0,0,s*10]});b.cube('shi'+l,[s*4.8-3.5,8,3.6,7,5,2.4],rim('ouro',ne),{rot:[-8,0,0]});horn(b,'shi'+l,[s*4.8,11,5.6],2,2,1.8,[70,0,0],[-14,0,0],function(q,u){return ton('ossv',2+u+q.n*.6)});
  horn(b,'jaw',[s*4.8,42.6,7.4],2,1.7,1.9,[14,0,s*-10],[-6,0,s*4],function(q,u){return ton('osso',2.6+u+q.n*.5)})});
 // golden arena helmet: hangs on the back until the second half, then goes on the head. Tusks, snout and jaw stay out
 b.bone('helm',null,0,38,0);var go=function(q,v){return ton('ouro',1.55+(v||0)*.8+q.n*.55)},ED=R.ouro[3],DK=R.ouro[0],gr=function(q){return q.i===0||q.j===0||q.i===q.W-1||q.j===q.H-1?ED:go(q,-.2)},dots=function(q,f){return q.f==='f'||q.f==='b'?(q.j===0||q.i===0||q.i===q.W-1?ED:(q.i+q.j)%2===0?DK:go(q,-.2)):go(q,-.6)};
 // dome in three steps, ribs from front to back
 b.cube('helm',[-6.8,46.6,-5.4,13.6,3.4,12.8],function(q){return (q.f==='f'||q.f==='b')&&(q.i===3||q.i===10)?R.ouro[1]:q.j===2?R.ouro[1]:go(q)},{inf:.05});
 b.cube('helm',[-6,50,-4.6,12,2,11.2],function(q){return go(q,.2)});b.cube('helm',[-4.4,52,-3.4,8.8,1.4,8.8],function(q){return go(q,.5)});
 b.cube('helm',[-7.8,45.8,-6.4,15.6,1,15.6],function(q){return q.f==='t'&&(q.i===0||q.i===q.W-1||q.j===0||q.j===q.H-1)||q.f!=='t'&&q.f!=='d'?ED:q.f==='d'?DK:go(q,-.5)});
 // neck guard and side plates, down to the jaw
 b.cube('helm',[-7,39.4,-5.8,14,6.6,1.4],function(q){return q.j===5||q.j===2?R.ouro[1]:go(q,-.4)});
 both(function(l,s){b.cube('helm',[s>0?6.2:-7.6,39.6,-4.6,1.4,6.4,11.4],function(q){if(q.f==='l'||q.f==='r'){if(q.j===0||q.i===0||q.i===q.W-1||q.j===q.H-1)return ED;return q.j===3&&q.i%2===0?DK:go(q,-.1)}return go(q,-.4)});
  b.cube('helm',[s>0?5:-7.2,39.6,6.3,2.2,4.6,1],dots)});
 // visor: slits for the eyes, bars between them
 b.cube('helm',[-7.2,43.8,6.7,14.4,2.6,1],function(q){if(q.f!=='f'&&q.f!=='b')return go(q,-.5);if(q.j===1&&(q.i>1&&q.i<5||q.i>8&&q.i<12))return null;return q.j===0?R.ouro[2]:q.j===2?ED:go(q,-.6)});
 b.cube('helm',[-1.2,43.4,7.3,2.4,6.4,1],function(q){return q.f==='f'&&q.i===0?ED:go(q,.3)});
 // crest: a tall fin of red mane on a gold rail
 b.cube('helm',[-1.4,52.6,-6,2.8,1.8,14.4],function(q){return q.j===0?ED:q.i%3===1?DK:go(q,-.4)});
 b.cube('helm',[-1,54.4,-7.6,2,4.2,16.6],function(q){if((q.f==='l'||q.f==='r')&&q.j===0&&H(q.i>>1,3,q.sd)>.55)return null;return ton('carm',2.2+q.n-(q.i%3===0?.9:0)+(q.j<2?.7:0))});b.cube('helm',[-1,44.4,-9.4,2,11.4,2.6],function(q){if(q.j>8&&q.i%2)return null;return ton('carm',1.8+q.n-(q.j%3===0?.6:0))});
 return {S:S,b:b,helm:1,breath:2.2,att:[{on:'foR',model:'w_gaunt',s:.68,mir:1,p:[-1.4,-7,0],r:[0,0,0],strip:1,fan:1},{on:'foL',model:'w_gaunt',s:.68,p:[1.4,-7,0],r:[0,0,0],strip:1,fan:1}]}};
// ------------------------------------------------------------------ Elder Enderman, long coat. 4 blocks
Bod.make.ender=function(){var S=S0({H:65,hip:34,knee:18,ank:2.5,pel:35,abd:39,che:44,nek:54,hed:55,sh:52,shW:8.5,el:38,wr:24,hipW:3,foot:6,hs:1.3,hz:.6,nz:.4});S.col={t:2.8,s:2.6,h:4.2,c:7.4,d:4.8,n:2.4};var b=A.frame(S),pr=function(q,v){return ton('ender',2+(v||0)+q.n)},mt=function(q,v){return ton('manto',2.2+(v||0)+q.n)},g=function(q){return ton('our',2.4+q.n)},K=R.ender;
 both(function(l,s){var x=s*S.hipW;b.limb([['thi'+l,35,18],['shi'+l,18,2.5]],x,0,4,4,pr);b.cube('ft'+l,[x-2,0,-2,4,3,4],pr,{inf:.05});b.cube('to'+l,[x-2,0,2,4,2,3],function(q){return q.f==='f'&&q.i%2?K[0]:pr(q)},{inf:.05})});
 var tor=function(q){if(q.f==='f'){var x=abs(q.x),o=2;if(x<o)return q.y>45&&q.y<52&&Math.floor(q.y)%2&&x>.5?K[4]:pr(q);if(x<o+1)return g(q)}return mt(q,q.i%5===0?-.8:0)};
 b.cube('pel',[-5,32.5,-3.5,10,7,7],function(q){return q.y>36&&q.y<38?ton('viol',2.6+q.n):tor(q)});b.cube('abd',[-5,38,-3.5,10,7,7],tor,{inf:.02});b.cube('che',[-6,43.5,-4,12,11,8],tor,{inf:.06});
 // short cape: middle on the chest, sides on the shoulder blades
 b.cube('che',[-5.5,48,-4.6,11,7,9.2],function(q){if(q.f==='f'&&q.c<2)return null;if(q.f==='f'&&q.c<3)return g(q);return q.j===5?R.our[2]:mt(q,.4)},{no:'d',inf:.3});both(function(l,s){b.cube('cla'+l,[s>0?4.5:-11.5,47.5,-4.6,7,7,9.2],function(q){return q.j===5&&'fblr'.indexOf(q.f)>=0?R.our[2]:mt(q,.4)},{no:'d',inf:.25})});
 b.cube('che',[-5.5,54,-5.4,11,7,10],function(q){if(q.f==='f')return q.c<4.4-q.j*.2?null:g(q);return q.j===0?R.our[3]:mt(q,-.3)},{no:'td'});b.cube('che',[-1.5,50.5,4.6,3,3,1],function(q){return q.f==='f'&&q.i===1&&q.j===1?GL('#ba5cec'):g(q)});
 both(function(l,s){var x=s*S.shW;b.limb([['up'+l,52.4,38],['fo'+l,38,24,[3,3]]],x,0,5,5,function(q){return q.y>37?mt(q,Math.floor(q.y)%5===0?-.7:0):pr(q)},{});b.cube('fo'+l,[x-3,26.5,-3,6,12.5,6],function(q){return q.f==='d'?R.manto[0]:q.j===11?R.our[2]:mt(q,q.i%4===0?-.6:0)},{})});
 hands(b,3,4,3.4,function(q){return pr(q)},{f:5});
 var L=[],i;for(i=0;i<=8;i++){var a=(20+320*i/8)*Math.PI/180,sq=Math.max(abs(Math.sin(a)),abs(Math.cos(a)));L.push([Math.sin(a)/sq*5.3,37,Math.cos(a)/sq*3.9,Math.sin(a)*.12,-1,Math.cos(a)*.12])}
 b.cloth({bone:'pel',seg:5,len:30,stiff:.02,rad:1,grav:1.5,damp:.9,cols:L,w:33,paint:function(q){if(q.V>.9&&H(q.i>>1,1,q.sd)>.5&&q.j===q.H-1)return null;return q.i===0||q.i===q.W-1||q.j===q.H-4?R.our[2]:mt(q,q.i%6===0?-.9:0)}});
 b.cube('hed',[-4,57,-4,8,7,8],function(q){if(q.f==='f'&&q.j===4&&q.i!==3&&q.i!==4)return GL(q.i===1||q.i===6?'#f0c0ff':'#b23ad8');if(q.f==='f')return grid(q,0,0,['........','.g....g.','.gg..gg.','GGgkkgGG','PWPkkPWP','kkkkkkkk','.g.kk.g.'],{g:K[4],G:R.barba[3],k:K[0],P:0,W:0},pr(q));return pr(q)});
 b.cube('hed',[-3.5,56.2,-3.6,7,1,7.2],function(){return GL('#7a2aa8')});b.cube('jaw',[-4,55,-4,8,2,8],pr,{inf:.05});
 var pu=function(q){return ton('purp',1.7+q.n)};
 both(function(l,s){[[53.6,8,3,-10],[51,7,3,-28],[48.4,5.4,2.6,-44]].forEach(function(t,i){var x=s*(4.6+i*2);b.cube('cla'+l,[s>0?x:x-t[1],t[0]-.6,-5+i*.5,t[1],t[2],10-i],rim('ossv',pu,{worn:.12}),{rot:[0,0,s*t[3]],piv:[x,t[0]+2,0]})});
  horn(b,'cla'+l,[s*7.4,56.4,-1.6],4,2.6,2.3,[-12,0,s*-26],[0,0,s*13],function(q,u){return u>.6&&q.i%2===0?GL('#d88cfa'):ton('purp',1.2+u*1.6+q.n*.6)})});
 b.cube('che',[-1.2,45,-4.9,2.4,9,1],function(q){return q.j%3===1?GL('#b23ad8'):R.viol[2]});
 both(function(l,s){b.cube('fo'+l,[s*8.5-3.5,27,-3.5,7,3,7],rim('ossv',function(q){return q.j===1&&q.i%3===1?GL('#d88cfa'):pu(q)}),{no:'td'});b.cube('hed',[s*4.2-.6,60,-2.6,1.2,4.4,4],rim('ossv',pu),{rot:[-14,0,0]})});
 b.cube('pel',[-2,35,3.2,4,4,1.2],rim('ossv',function(q){return q.c<1?GL('#d88cfa'):pu(q)}));
 [[0,14,-13,5,0],[-12,9,-12,4,24],[12,9,-12,4,-24],[-17,-1,-10,3.4,44],[17,-1,-10,3.4,-44]].forEach(function(t,i){b.bone('orb'+i,null,t[0],56+t[1],t[2]);b.cube('orb'+i,[t[0]-1.5,56+t[1]-t[3],t[2]-1,3,t[3]*2,2],rim('ossv',function(q){return q.c<1&&q.j>1&&q.j<q.H-2?GL('#c868f0'):pu(q)}),{rot:[0,0,t[4]],piv:[t[0],56+t[1],t[2]]})});
 return {S:S,b:b,orb:5,weapon:'w_mace',ws:.6,breath:1.05,mass:.2,tip:[54,76],att:[]}};
// ------------------------------------------------------------------ Sculk Sentinel: the first model, block by block, cut at the joints
Bod.make.sentinel=function(){var S=S0({H:78,hip:29,knee:15,ank:4.5,pel:30,abd:36,che:42,nek:57.5,hed:59,sh:53,shW:18,el:36,wr:23,hipW:7,foot:9,hs:2,grip:[0,-2.6,0]});S.col={t:6.6,s:6,h:7.4,c:14,d:8.6,n:5};var b=A.frame(S),m={};window.BOSS.m.sentinel.forEach(function(q){m[q.n]=q.b});
 both(function(l,s){var o=[s*7,29,0],L=m['leg'+l],x=s*7;b.src('thi'+l,L[0],o,{y:[13,60]});b.src('shi'+l,L[0],o,{y:[3,17],inf:-.08});b.src('thi'+l,L[1],o);b.src('shi'+l,L[2],o);b.src('shi'+l,L[3],o);b.src('ft'+l,L[4],o,{z:[-20,5.8]});b.src('to'+l,L[4],o,{z:[5.4,20],inf:-.04});if(L[5])b.src('shi'+l,L[5],o);
  var a=[s*18,53,0],U=m['arm'+l],F=m['fore'+l];b.src('up'+l,U[0],a);b.src('cla'+l,U[1],a);b.src('up'+l,U[2],a);if(U[3])b.src('claL',U[3],a);if(U[4])b.src('claL',U[4],a);var f=[s*18,36,0];b.src('fo'+l,U[0],[s*18,53-15.2,0],{y:[33,40],inf:-.1});b.src('fo'+l,F[0],f);b.src('ha'+l,F[1],f)});
 var o=[0,29,0],Q=m.body;b.src('pel',Q[0],o);b.src('abd',Q[2],o,{y:[36,45],inf:-.06});b.src('abd',Q[0],o,{y:[32,40],inf:.06});b.src('che',Q[2],o,{y:[42,60]});for(var i=3;i<Q.length;i++)b.src('che',Q[i],o);
 m.head.forEach(function(q){b.src('hed',q,[0,59,.5])});
 [['tend0',-2],['tend3',1]].forEach(function(t){b.src('claL',m[t[0]][0],[18,61,t[1]],{rot:[0,20,0],piv:[18,61,t[1]]})});
 // the torn cloth keeps its texture and hangs from the belt
 b.cloth({bone:'pel',seg:4,len:16,stiff:.06,rad:1.2,grav:1.5,damp:.88,side:false,cols:[[0,29,7.6,0,-1,.02]],box:[1,1],paint:function(){return null}});for(i=0;i<4;i++)b.src('c0_0_'+i,Q[1],o,{y:[25-i*4,29.05-i*4]});
 return {S:S,b:b,weapon:'w_sword',ws:.74,breath:.8,mass:.12,tip:[34,69],pom:-14,att:[]}};
// ------------------------------------------------------------------ player: vanilla size, with elbows, knees and waist
Bod.make.player=function(){var S=S0({H:32,hip:12,knee:6.4,ank:1.6,pel:12.4,abd:15,che:18.4,nek:24,hed:24,sh:22,shW:6,el:17.6,wr:13.6,hipW:2,foot:3.4,hs:.8,grip:[0,-1.2,0]});S.col={t:2,s:2,h:2.6,c:4,d:2.4,n:2};var b=A.frame(S),leg=function(q){return q.y<3?ton('cabj',2+q.n):ton('jeans',2+q.n)},shirt=function(q){return q.y<13.6&&q.y>12.4?R.couro[2]:ton('cam',2+q.n)};
 both(function(l,s){var x=s*2;b.limb([['thi'+l,12.4,6.4],['shi'+l,6.4,1.6]],x,0,4,4,leg);b.cube('ft'+l,[x-2,0,-2,4,3,4],leg,{inf:.03});
  var X=s*6,sk=function(q){return q.y>18.6?ton('cam',2+q.n):ton('pro',2+q.n)};b.limb([['up'+l,24,17.6],['fo'+l,17.6,13.8]],X,0,4,4,sk);b.cube('ha'+l,[X-2,11.8,-2,4,2.8,4],sk,{inf:-.04})});
 b.cube('pel',[-4,12,-2,8,4,4],shirt);b.cube('abd',[-4,14.6,-2,8,5,4],shirt,{inf:-.03});b.cube('che',[-4,18,-2,8,6,4],shirt);
 b.cube('hed',[-4,24,-4,8,8,8],function(q){if(q.f==='f'){if(q.j<2)return ton('cabj',2+q.n);return grid(q,0,2,['a......a','........','.we..ew.','...nn...','..bbbb..'],{a:R.cabj[1],w:'#ffffff',e:'#3a4aa0',n:R.pro[1],b:R.pro[1]},ton('pro',2+q.n*.7))}if(q.f==='d')return R.pro[1];return q.f==='t'||q.f==='b'&&q.j<7||q.j<5?ton('cabj',2+q.n):ton('pro',2+q.n)});
 return {S:S,b:b,breath:1.8,mass:.08,tip:[8,20],att:[]}};
})();
