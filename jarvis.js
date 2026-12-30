const V=(()=>{// Jarvis l'invisible, derrière son chiffre. L'appli lui dit l'état et la voix ; il joue tout seul le reste.
const INK='#F4F4F2',RED='#FF3935',DRK='#B9211E',MUT='#A6A6AD',GRI='#33333A',BRD='#6A6A73',LED=300,CX=192;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,cache={};
const EZ={'':x=>x*x*(3-2*x),i:x=>x*x*x,s:x=>1-(1-x)**3,o:x=>1+2.7*(x-1)**3+1.7*(x-1)**2,h:x=>x<1?0:1,b:x=>x<.6?(x/.6)**2:1-.14*Math.sin(Math.PI*(x-.6)/.4)};
// « temps:valeur+élan » : i part doucement, s freine, o dépasse puis revient, h tient la pose, b rebondit
function K(t,s){const l=cache[s]||(cache[s]=[...s.matchAll(/([\d.]+):(-?[\d.]+)([a-z]?)/g)].map(m=>[+m[1],+m[2],m[3]]));if(t<=l[0][0])return l[0][1];
  for(let i=1;i<l.length;i++)if(t<l[i][0]){const a=l[i-1],b=l[i];return mix(a[1],b[1],EZ[b[2]]((t-a[0])/(b[0]-a[0])))}return l[l.length-1][1]}
const poly=(g,l,c)=>{g.beginPath();l.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=g.strokeStyle=c;g.lineWidth=4;g.lineJoin='round';g.fill();g.stroke()};
function oeil(g,x,y,w,h,joie,pli,q){g.fillStyle=g.strokeStyle=INK;if(joie>.5){g.lineWidth=w*.42;g.lineCap='round';g.beginPath();g.moveTo(x-w*.62,y+7);g.quadraticCurveTo(x,y-19,x+w*.62,y+7);g.stroke();return}
  h=Math.max(4,h*(1-joie));g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,Math.min(w,h)/2);g.fill();if(pli){g.fillStyle='#000';g.beginPath();g.moveTo(x-w,y-h/2-6);g.lineTo(x+w,y-h/2-6);g.lineTo(x+w,y-h/2+(q>0?0:pli*h*.55));g.lineTo(x-w,y-h/2+(q>0?pli*h*.55:0));g.fill()}}
function noeud(g,y,b,z,c=RED,d=DRK){g.save();g.translate(0,y);g.rotate(b*.5);g.scale(z*(1+Math.abs(b)*.15),z);for(const q of[-1,1]){g.save();g.scale(q,1);g.rotate(b*q*.55);g.beginPath();g.moveTo(5,-6);g.bezierCurveTo(18,-19,36,-24,41,-15);g.bezierCurveTo(46,-4,46,6,41,16);g.bezierCurveTo(35,24,18,18,5,6);g.fillStyle=c;g.fill();g.strokeStyle=d;g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.moveTo(13,-3);g.lineTo(25,-7);g.moveTo(13,4);g.lineTo(23,7);g.stroke();g.restore()}g.fillStyle=d;g.beginPath();g.roundRect(-9,-10,18,20,6);g.fill();g.restore()}
function cloche(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-50,0);g.bezierCurveTo(-50,-68,50,-68,50,0);g.closePath();g.fillStyle='#CFCFD2';g.fill();g.fillStyle='#8E8E95';g.beginPath();g.moveTo(50,0);g.bezierCurveTo(50,-46,28,-52,12,-51);g.bezierCurveTo(30,-38,32,-20,30,0);g.fill();g.strokeStyle='#FFF';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-36,-12);g.quadraticCurveTo(-34,-33,-18,-41);g.stroke();g.fillStyle=INK;g.beginPath();g.roundRect(-56,-4,112,9,4.5);g.fill();g.beginPath();g.roundRect(-8,-63,16,13,6);g.fill();g.restore()}
function lettre(g,x,y,a,z){g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);g.fillStyle=INK;g.beginPath();g.roundRect(-37,-26,74,52,5);g.fill();g.strokeStyle='#A2A2A6';g.lineWidth=2.5;g.lineJoin='round';g.beginPath();g.moveTo(-35,-23);g.lineTo(0,5);g.lineTo(35,-23);g.stroke();g.fillStyle=RED;g.beginPath();g.roundRect(-9,-5,18,18,7);g.fill();g.restore()}

// Les gants : une moufle blanche, un pouce, deux plis.
const MOUFLE=[[-19,-4],[-17,-17],[-6,-21],[8,-20],[18,-13],[20,2],[16,14],[0,18],[-15,14]],POUCE=[[-24,-8],[-15,-13],[-8,0],[-12,9],[-21,7]];
function galbe(g,l,c,w){g.beginPath();l.forEach((a,i)=>{const b=l[(i+1)%l.length];if(!i){const z=l[l.length-1];g.moveTo((z[0]+a[0])/2,(z[1]+a[1])/2)}g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)});g.closePath();if(w){g.strokeStyle='#000';g.lineWidth=w;g.stroke()}g.fillStyle=c;g.fill()}
function gant(g,x,y,a,q,vx,vy){const sp=Math.hypot(vx,vy);g.save();g.translate(x,y);if(sp>9){const d=Math.atan2(vy,vx),e=Math.min(.32,sp/110);g.rotate(d);g.scale(1+e,1-e*.55);g.rotate(-d)}g.rotate(a);g.scale(q*1.18,1.18);
  galbe(g,MOUFLE,INK,7);galbe(g,POUCE,INK,5);galbe(g,MOUFLE,INK);g.strokeStyle='#A9A9AC';g.lineWidth=2.2;g.lineCap='round';for(const k of[-3,6]){g.beginPath();g.moveTo(k,-12);g.lineTo(k+1,-1);g.stroke()}g.restore()}
// Feutre noir sur fond noir : on ne voit que le ruban, le bord et un reflet, comme le reste de lui.
function chapeau(g,x,y,a,ecr=0,pl=0,z=1.27){g.save();g.translate(x,y);g.rotate(a);g.scale(z*(1+ecr*.35),z*(1-ecr));const h=-60,b=pl;
  const corps=()=>{g.beginPath();g.moveTo(-36,-1);g.bezierCurveTo(-34,-18,-37+b*.4,-40,-40+b,h);g.quadraticCurveTo(b*1.1,h-7,40+b,h+b*.1);g.bezierCurveTo(37+b*.4,-40,34,-18,36,-1);g.closePath()};
  corps();g.fillStyle='#0D0D0F';g.fill();g.save();g.clip();
  const l=g.createLinearGradient(-40+b*.5,0,40+b*.5,0);l.addColorStop(0,'rgba(244,244,242,.5)');l.addColorStop(.1,'rgba(244,244,242,.1)');l.addColorStop(.2,'rgba(244,244,242,0)');l.addColorStop(.6,'rgba(244,244,242,0)');l.addColorStop(.74,'rgba(244,244,242,.2)');l.addColorStop(.8,'rgba(244,244,242,.05)');l.addColorStop(.95,'rgba(244,244,242,.06)');l.addColorStop(1,'rgba(244,244,242,.28)');g.fillStyle=l;g.fillRect(-60,h-12,120,-h+20);
  g.fillStyle=RED;g.beginPath();g.moveTo(-44,6);g.lineTo(-44,-19);g.quadraticCurveTo(0,-10,44,-19);g.lineTo(44,6);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.22)';g.fillRect(18,-24,26,34);g.restore();
  g.strokeStyle=INK;g.lineCap='round';g.lineWidth=1.7;g.beginPath();g.moveTo(-40+b,h);g.quadraticCurveTo(b*1.1,h-7,40+b,h+b*.1);g.stroke();
  g.beginPath();g.moveTo(-61,-9);g.quadraticCurveTo(-50,1,-34,-3);g.quadraticCurveTo(0,6,34,-3);g.quadraticCurveTo(50,1,61,-9);g.quadraticCurveTo(56,9,28,11);g.quadraticCurveTo(0,15,-28,11);g.quadraticCurveTo(-56,9,-61,-9);g.closePath();g.fillStyle='#0D0D0F';g.fill();
  g.lineWidth=2.4;g.beginPath();g.moveTo(-61,-9);g.quadraticCurveTo(-56,9,-28,11);g.quadraticCurveTo(0,15,28,11);g.quadraticCurveTo(56,9,61,-9);g.stroke();g.restore()}
// Un petit signe au-dessus de la tête, rarement, et seulement s'il dit quelque chose de vrai.
const SIGNES={points(g,t){for(let i=0;i<3;i++){const k=cl((t-i*.28)*5);g.globalAlpha*=1;g.beginPath();g.arc(-9+i*9,-2.4*Math.max(0,Math.sin(t*4.2-i*.9)),2.6*k,0,7);g.fill()}},
 loupe(g,t){g.translate(3.5*Math.cos(t*2.6),3*Math.sin(t*2.6));g.beginPath();g.arc(-2,-2,6.5,0,7);g.moveTo(3,3);g.lineTo(8.5,8.5);g.stroke()},
 crayon(g,t){g.translate(3*Math.sin(t*7),0);g.rotate(.75);g.beginPath();g.moveTo(-2.6,-10);g.lineTo(2.6,-10);g.lineTo(2.6,5);g.lineTo(0,10);g.lineTo(-2.6,5);g.closePath();g.moveTo(-2.6,5);g.lineTo(2.6,5);g.stroke()},
 calcul(g,t){const k=Math.floor(t/1.1)%2;g.beginPath();g.moveTo(-6,0);g.lineTo(6,0);if(!k){g.moveTo(0,-6);g.lineTo(0,6)}g.stroke()}};

const al=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function billet(g,x,y,a,f){g.save();g.translate(x,y);g.rotate(a);g.scale(1,Math.abs(f)<.14?.14:f);g.fillStyle='#8CC79B';g.fillRect(-25,-13,50,26);g.fillStyle='#2E8B57';g.fillRect(-25,-13,50,3.5);g.fillRect(-25,9.5,50,3.5);g.fillStyle='#D6EDD9';g.fillRect(8,-7,12,14);g.fillStyle='#1C5E38';g.font='900 17px Doto';g.textAlign='center';if(f>0)g.fillText('10',-8,6);g.restore()}

function liasse(g,x,y){g.save();g.translate(x,y);for(let i=3;i>=0;i--){g.save();g.translate((i-1.5)*1.6,-i*4);billet(g,0,0,(i-1.5)*.05,1);g.restore()}g.fillStyle=RED;g.fillRect(-5,-27,9,41);g.restore()}
function tasse(g,x,y,a,t){g.save();g.translate(x,y);g.rotate(a);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(19,-2,10,-1.3,1.5);g.stroke();g.fillStyle=INK;g.beginPath();g.moveTo(-21,-19);g.lineTo(21,-19);g.quadraticCurveTo(20,19,8,20);g.lineTo(-8,20);g.quadraticCurveTo(-20,19,-21,-19);g.fill();g.fillStyle='#4A2F22';g.beginPath();g.ellipse(0,-19,18,3.6,0,0,7);g.fill();g.fillStyle=RED;g.fillRect(-19.5,-4,39,4);
 if(Math.abs(a)<.12){g.strokeStyle='#8C8C94';g.lineWidth=2.4;g.lineCap='round';for(const q of[-7,6]){g.beginPath();for(let i=0;i<=8;i++){const h=-28-i*3;g[i?'lineTo':'moveTo'](q+3*Math.sin(i*.8-t*5+q),h)}g.stroke()}}g.restore()}
function piece(g,x,y,f){g.save();g.translate(x,y);g.scale(1,Math.max(.12,Math.abs(f)));g.fillStyle=INK;g.beginPath();g.arc(0,0,17,0,7);g.fill();g.strokeStyle=RED;g.lineWidth=3;g.beginPath();g.arc(0,0,12,0,7);g.stroke();g.restore()}
function journal(g,x,y,tp){g.save();g.translate(x,y);g.fillStyle='#E9E8E3';for(const q of[-1,1]){g.beginPath();g.moveTo(0,-34);g.lineTo(q*92,-42);g.lineTo(q*92,38);g.lineTo(0,46);g.closePath();g.fill()}g.strokeStyle='#A9A8A2';g.lineWidth=2;g.beginPath();g.moveTo(0,-34);g.lineTo(0,46);g.stroke();
 g.fillStyle='#0B0B0D';g.font='900 15px Doto';g.textAlign='center';g.save();g.transform(1,-.087,0,1,0,0);g.fillText('JARVIS',46,-16);g.restore();g.save();g.transform(1,.087,0,1,0,0);g.fillText('MATIN',-46,-16);g.restore();g.fillStyle='#8C8C94';for(let k=0;k<4;k++){g.fillRect(-82,-6+k*9,34,3);g.fillRect(-42,-4+k*9,34,3);g.fillRect(10,-4+k*9,k==3?20:34,3)}g.fillStyle=RED;g.fillRect(52,-6,30,24);
 if(tp){const c=Math.cos(Math.PI*tp);g.fillStyle='#D9D8D2';g.beginPath();g.moveTo(0,-34);g.lineTo(92*c,-42-24*Math.sin(Math.PI*tp));g.lineTo(92*c,38-24*Math.sin(Math.PI*tp));g.lineTo(0,46);g.closePath();g.fill()}g.restore()}
function chiffon(g,x,y,w){g.save();g.translate(x,y);g.fillStyle='#D9D9D6';g.beginPath();g.moveTo(-40,-5);g.quadraticCurveTo(-46-w*10,4,-38-w*8,8);g.lineTo(38-w*8,8);g.quadraticCurveTo(48-w*10,2,38,-6);g.closePath();g.fill();g.fillStyle=RED;g.fillRect(-30,1,60,3);g.restore()}
function eclat(g,x,y,k){const r=15*Math.sin(Math.PI*k);g.save();g.translate(x,y);g.rotate(k*.8);g.fillStyle=INK;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.28:r;g[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}g.closePath();g.fill();g.restore()}
const base=t=>({x:0,y:0,s:1+.012*Math.sin(t*2.2),l:0,ex:0,ey:0,eh:(t+.6)%3.3>3.17?.07:1,joie:0,pli:0,lx:-92,ly:-3,la:0,rx:92,ry:-3,ra:0});
const ETATS={
 veille(o,t){const r=t%13;if(r>3&&r<4.4){o.ex=-.9;o.l=-.2}else if(r>4.4&&r<6){o.ex=.9;o.ey=-.2;o.l=.22}else if(r>7.4&&r<9){o.ey=.8;o.ry-=8*Math.max(0,Math.sin(t*20))*(r<8.5)}else if(r>10&&r<11){o.lx=-27;o.rx=27;o.ly=o.ry=-80;o.tord=.35*Math.sin(t*20);o.ey=-.2}},
 dort(o,t){o.y=52+3*Math.sin(t*1.4);o.eh=.07;o.ey=.6;o.l=.25;o.s=.97+.02*Math.sin(t*1.4)},
 ecoute(o,t,v){o.l=.3+.1*v;o.eh=Math.max(.07,o.eh*1.15);o.ex=.25;o.ey=.05+.25*v;o.rx=96;o.ry=-152;o.ra=-.35;o.s+=.04*v},
 pense(o,t){const a=t*2.2;o.l=-.22;o.ex=.8*Math.cos(a);o.ey=-.72+.2*Math.sin(a);o.eh*=.82;o.rx=32;o.ry=-92;o.ra=-.3;o.ly-=9*Math.max(0,Math.sin(t*18))},
 parole(o,t,v){const G=ACTIF.geste(),u=ACTIF.t-G.d;o.s+=.1*(v-.3);o.y=-7*v;o.tord=.22*(v-.35);o.l=.05*Math.sin(t*1.3+G.k);o.ex=.25*Math.sin(t*1.1+G.k);
  GESTES[G.n](o,u,v,G.q,(q,x,y,a=0)=>{if(q>0){o.rx=x;o.ry=y;o.ra=a}else{o.lx=-x;o.ly=y;o.la=-a}})},
 sonne(o,t){const b=t%1.7<.95?1:0;o.eh=1.2;o.y=-12*b*Math.abs(Math.sin(t*13));o.rx=112;o.ry=-160;o.ra=.55*b*Math.sin(t*34);o.tord=.4*b*Math.sin(t*34);o.s+=.03*b},
 reveil(o,t){const p=K(t,'0:240 .3:240 .62:-26s .9:0b');o.y=p;o.eh=K(t,'0:1.35 .9:1.35 1.1:1');o.s=K(t,'0:1 .32:1.2 .75:.88 .95:1.04 1.1:1')},
 content(o,t){const u=t%.62/.62;o.joie=1;o.y=-30*Math.sin(Math.PI*u);o.s=u<.16||u>.9?.9:1.05;o.lx=-114;o.rx=114;o.ly=o.ry=-150-16*Math.sin(t*12);o.la=-.3;o.ra=.3},
 erreur(o,t){o.l=.12*Math.sin(t*9)*Math.exp(-t);o.ey=.7;o.eh*=.6;o.y=14;o.lx=-30;o.rx=30;o.ly=o.ry=-34},
 muet(o,t){o.eh*=.55;o.ey=.2;o.rx=10;o.ry=-104;o.ra=-.6},
 adieu(o,t){o.eh*=.7;o.l=.12;o.rx=118+16*Math.sin(t*15);o.ry=-168;o.ra=.3*Math.sin(t*15)}};
// Ce qu'il fait de ses mains en parlant. q : le côté ; M(côté,x,y,angle) pose un gant.
const GESTES={
 ouvre(o,u,v,q,M){o.l+=.14*q;o.ex=.5*q;M(q,124,-104-44*v,.3)},
 deux(o,u,v,q,M){o.ey=-.25;for(const k of[-1,1])M(k,120,-86-40*v,.3)},
 explique(o,u,v,q,M){const x=22*Math.sin(u*3.1)*q;o.eh*=.75;o.ex=x/40;o.rx=62+x;o.lx=-62+x;o.ry=-62-14*v;o.ly=-54-20*v;o.ra=.2;o.la=-.2},
 compte(o,u,v,q,M){o.ey=.55;o.ex=.35*q;o.l+=.08*q;M(q,58,-84,-.5);M(-q,-26,-98+15*Math.max(0,Math.sin(u*6.5)),.5)},
 noeud(o,u,v,q,M){for(const k of[-1,1])M(k,30,-76+3*Math.sin(u*9*k),-.15);o.tord=.32*Math.sin(u*9);o.ey=-.3;o.eh*=.85},
 hausse(o,u,v,q,M){const k=EZ.o(cl(u/.35));o.y-=12*k;o.l+=.16*q;o.eh*=1.12;for(const c of[-1,1])M(c,106,-58-30*k,.95)},
 menton(o,u,v,q,M){M(q,24,-112+4*v,-.6);o.ex=-.7*q;o.ey=-.55;o.eh*=.8;o.l-=.1*q},
 penche(o,u,v,q,M){o.s+=.13;o.y+=16;o.ex=0;o.eh*=1.15;M(q,72,-66-34*v,.1)},
 montre(o,u,v,q,M){M(q,74,-26+8*Math.abs(Math.sin(u*5)),1.25);o.ey=.85;o.ex=.4*q;o.l+=.12*q},
 confie(o,u,v,q,M){M(q,50,-142,-.9);o.l-=.2*q;o.ex=-.75*q;o.eh*=.7;o.y+=6},
 balance(o,u,v,q,M){M(q,108,-92,.55*Math.sin(u*6));o.l+=.07*Math.sin(u*3);o.ex=.4*q},
 calme(o,u,v){o.ey=.3*Math.sin(u*3.4);o.y+=3*Math.sin(u*3.4)}};
const SCENES={
 cloche:{d:5.7,f(o,u){const P=(k,s)=>o[k]=K(u,s);P('y','0:0 .18:-14 .45:230i 1.05:230 1.3:-24s 1.5:0b 3:0 3.12:8 3.28:-22s 3.5:0b 4.35:0 4.5:-30s 4.72:0b');P('s','0:1 .16:1.08 .3:1 1.2:1.18 1.45:.9 1.6:1 2.3:1 2.38:.95 2.5:1 3:1 3.12:.88 3.27:1.15 3.5:1 4.32:1 4.4:.88 4.5:1.15 4.75:1');
  P('ey','0:0 .12:1 .5:1 1.2:0 1.6:0 1.75:.5 2.5:.7 2.62:0 2.9:0 3:.7 3.2:-.1 4:0 4.12:1 5:1 5.2:0');P('ex','0:0 1.5:0 1.65:1s 2.5:1 2.62:0s 2.86:0 3:1s 4:.9 4.12:0');P('eh','0:1 2.62:1 2.75:.5 2.95:.5 3.2:1.4o 3.6:1.25 3.7:1');P('l','0:0 1.3:-.2o 2:-.1 2.35:.25 2.7:0 3.1:.3 3.25:-.25o 3.8:0');o.joie=u>4.42&&u<5.35?1:0;
  P('rx','0:92 .3:70 1.1:96 5.6:96');if(u>3.08&&u<4.8)o.rx+=16*Math.min(1,(u-3.08)*6,(4.8-u)*6);P('ry','0:-3 .18:-26 .42:120i 1.05:120 1.3:-104s 1.5:-84b 2:-84 2.12:-98 2.32:-22i 2.42:-22 2.62:-90s 2.98:-82 3.08:-76 3.25:-232s 3.45:-222 4.6:-222 4.95:-76 5.1:120i 5.35:120 5.5:-24s 5.6:-3b');o.ra=u>1.05&&u<2.42?1.35:0;
  P('lx','0:-92 3.15:-92 3.35:-118o 4.3:-116 4.5:-104 5:-92');P('ly','0:-3 .18:-26 .42:120i 1.05:120 1.25:-30s 1.4:-3b 3.12:-3 3.32:-132o 3.9:-126 4.4:-120 4.55:-168o 5:-150 5.3:-3b');o.la=u>3.2&&u<5?-.35:0;
  if(u>1.08&&u<5.1)o.clo=u<2.42?[o.rx+2,o.ry-20+K(u,'2.1:0 2.32:16'),K(u,'1.1:.2 1.3:-.16 1.5:.06 1.7:0')]:u<3.02?[98,-6,0]:[o.rx,o.ry+66,K(u,'3:0 3.25:.3o 4.6:.2 5:0')];
  if(u>3.05&&u<4.42)o.let=[K(u,'3.05:98 3.3:112s 4:110 4.4:0i'),K(u,'3.05:-14 3.3:-62o 4:-56 4.12:-88 4.4:80i'),K(u,'3.05:-.5 3.35:.1o 4:-.06 4.4:-.8i'),K(u,'3.05:.2 3.3:1.05o 4.1:1 4.4:.55')];o.ray=u>3.12&&u<3.75?(u-3.12)/.63:0;o.pose=u>4.4}},
 magie:{d:6.6,f(o,u,S){const P=(k,s)=>o[k]=K(u,s),fin=2.62+S.pas*(S.car.length-1)+.62;const q=u<fin?Math.min(u,4.02):4.02+(u-fin)*(2.58/(S.d-fin));
  P('ey','0:0 .12:1 .6:1 .8:-.2 1.15:.8 2.4:.9 2.6:1 2.75:-.8 '+fin+':-.4');P('eh','0:1 1.3:1 1.45:.62 2.35:.62 2.5:1.35o 2.8:1.15');if(u<2.4)P('ex','0:0 .5:-.8 1:-.6 1.2:0');else o.ex=.5*Math.sin(u*5);u=q;if(u>4.02){o.ex=0;P('ey','4.02:0 5.6:0 5.75:-.6 6:0');o.eh=1}
  o.pli=u>1.35&&u<2.38?.5:0;o.joie=u>4.12&&u<4.7?1:0;P('s','0:1 .14:.92 .8:1 2.42:1 2.5:.9 2.62:1.12 2.8:1 4:1 4.08:.9 4.2:1.12 4.4:1 4.95:1 5.05:.85 5.2:1.06 5.35:1');P('y','0:0 .14:12 .5:0 2.44:0 2.55:14 2.68:-14 2.85:0 4.02:0 4.1:12 4.22:-20s 4.45:0b');P('l','0:0 .2:-.35 .6:-.2 1:.05 1.5:-.12 2.4:-.12 2.55:0 5.3:0 5.5:.2 5.8:.15 6.1:0');
  P('lx','0:-92 .5:-80 .85:-84 1.15:-50s 4.05:-50 4.25:-122o 4.6:-116 4.72:-50 4.98:-70s 5.2:-70 5.4:-92 5.62:-72s 5.9:-96 6.15:-100 6.4:-92');P('ly','0:-3 .12:-22 .3:120i .5:120 .72:-104s .9:-92 1.15:-30b 4.05:-30 4.22:-146o 4.6:-140 4.72:-44 4.98:-196s 5.2:-196 5.4:-120 5.62:-192s 5.75:-206 6.05:120i 6.2:120 6.4:-3b');o.la=u>4.1&&u<4.6?-.4:0;
  P('rx','0:92 1.1:92 1.4:84 1.58:92 1.7:62i 1.82:88 1.95:62i 2.07:88 2.2:62i 2.36:98s 4.05:104 4.25:122o 4.8:116 5.3:92');P('ry','0:-3 1:-3 1.1:-20 1.22:110i 1.3:110 1.5:-104s 1.58:-118 1.7:-86i 1.82:-114 1.95:-86i 2.07:-122 2.2:-82i 2.36:-118s 4.05:-118 4.25:-150o 4.8:-140 5.1:-3b');o.ra=u>1.4&&u<4.05?-.55+(u<2.3?.3*Math.sin((u-1.58)*Math.PI*8):0):u>4.1&&u<4.9?.4:0;o.bag=u>1.3&&u<4.05;
  const tap=[1.7,1.95,2.2].reduce((a,b)=>a+(u>b?Math.exp(-(u-b)*16):0),0),r=S.u,jet=S.car.reduce((a,_,i)=>{const b=2.62+i*S.pas;return a+(r>b-.1&&r<b?.22*(1-(b-r)/.1):r>=b?-.3*Math.exp(-(r-b)*13):0)},0);
  if(u>.52&&u<6.1)o.chap=u<1.15?[o.lx+44,o.ly+K(u,'.52:8 .9:8 1.15:-32'),K(u,'.52:-.2 .75:.14 .9:0 1.15:3.1416'),0]:u<4.7?[(u>2.35&&u<2.62?3*Math.sin(u*70):0),-62,Math.PI,.2*tap+jet]:u<4.98?[0,K(u,'4.7:-62 4.86:-262s 4.98:-182i'),K(u,'4.7:3.1416 4.95:.08'),0]:u<5.62?'tete':[o.lx+66,o.ly+6,K(u,'5.62:.08 5.9:-.5'),0];if(u>4.98&&u<5.3)o.tasse=K(u,'4.98:.3 5.12:-.08 5.3:0')}},
 // Une seule fois : il sort la liasse, la lance, et regarde tout retomber.
 vente:{f(o,u,S){const P=(k,s)=>o[k]=K(u,s);P('eh','0:1 .1:1.4o .6:1.4 1.2:1.1 1.5:.6 1.62:1.45o 2.1:1.1 3.7:1.1 3.8:.7 4.75:.7 4.85:1');P('y','0:0 .1:14 .28:-46s .5:0b .62:0 .85:230i 1.05:230 1.25:0s 1.5:16 1.64:-34s 1.9:0b');P('s','0:1 .1:.84 .25:1.2 .5:.9 .62:1 1.15:1.12 1.3:1 1.5:.86 1.62:1.2 1.85:1');
  P('lx','0:-92 .28:-118o .6:-112 .85:-40 1.5:-30 1.64:-112s 2.2:-124 4.7:-120 5.2:-92');P('ly','0:-3 .1:8 .28:-150o .55:-140 .85:120i 1.05:120 1.25:-66s 1.5:-40 1.64:-214s 2.2:-150 4.7:-142 5.2:-3b');o.rx=-o.lx;o.ry=o.ly;
  if(u>1.02&&u<1.66)o.lias=[0,o.ly-10];
  if(u>1.7&&u<4.8){const v=u-1.7;o.la=-.4;o.ra=.4;o.ly-=9*Math.sin(v*7);o.ry+=9*Math.sin(v*7);o.ey=K(u,'1.7:-1 2.4:-.9 3.6:0');o.ex=u<3.6?.6*Math.sin(v*3.4):0;o.y-=20*Math.abs(Math.sin(v*4.2))*cl((3.5-u)*2);o.joie=u>2.5&&u<3.62?1:0}
  if(u>3.62&&u<4.72){o.ey=-1;o.pli=.6}if(u>4.72&&u<4.95)o.l=.3*Math.sin((u-4.72)*27)}},
 cafe:{d:5.4,f(o,u){const P=(k,s)=>o[k]=K(u,s);P('rx','0:92 .3:100 .7:88 1.6:84 1.95:30 3.3:30 3.7:92');P('ry','0:-3 .15:-20 .4:110i .6:110 .95:-52s 1.55:-52 1.95:-84s 2.3:-90 3.2:-90 3.7:-52 4.3:-40 4.6:110i 4.85:110 5.1:-3b');P('ra','0:0 1.6:0 2.1:-.5 3.2:-.62 3.6:0');
  P('ex','0:0 .4:.7 1.4:.6 2:0');P('ey','0:0 .4:1 .9:.3 1.6:.3 2:.35 3.3:0');P('eh','0:1 1.9:1 2.15:.1 3.25:.1 3.5:1.15 3.8:1');P('l','0:0 .5:.15 1.5:.06 2.2:-.12 3.3:-.14 3.7:0');P('y','0:0 3.4:0 3.6:-12s 3.85:0b');o.joie=u>3.7&&u<4.5?1:0;if(u>.55&&u<4.65)o.tas=[o.rx-34,o.ry-4,o.ra,u]}},
 essuie:{d:4.8,f(o,u){const P=(k,s)=>o[k]=K(u,s),a=cl((u-.7)*4)*cl((3-u)*4),w=Math.sin((u-.7)*8.5);P('ry','0:-3 .15:-24 .4:110i .55:110 .8:-8s 3.1:-8 3.4:110i 3.7:110 4:-3b');o.rx=mix(92,72+66*w,a);o.l=a*(.1+.14*w);o.ey=a*.95;o.ex=a*(.3+.5*w);o.ra=a*.2*w;P('y','0:0 3.3:0 3.7:34s 4.35:34 4.6:0b');if(u>3.5&&u<4.4){o.ey=.9;o.ex=.8;o.eh=.7;o.l=.22}o.joie=u>4.4?1:0;if(u>.5&&u<3.5)o.chi=[o.rx,o.ry+8,w*a];if(u>3.6&&u<4.5)o.ecl=[128,-14,(u-3.6)/.9]}},
 jongle:{d:6.2,f(o,u){const P=1.02,B=[];for(let i=0;i<3;i++){const v=u-.5-i*P/3;if(v<0)continue;const n=Math.floor(v/P),k=v/P-n,c=(n+i)%2?1:-1;if(i==1&&v>P*3.5){const w=v-P*3.5,x=60*Math.cos(Math.PI*.5)+34*w*2,y=-228+520*w*w;if(y<150)B.push([112+x*.4,y]);o.rate=w;continue}if(v>P*4)continue;B.push([c*-78*Math.cos(Math.PI*k),-46-182*4*k*(1-k)])}o.bal=B;
  const b=u*Math.PI*2/P,z=cl(u*3)*cl((4.2-u)*3);o.lx=mix(-92,-80+12*Math.cos(b),z);o.rx=mix(92,80+12*Math.cos(b),z);o.ly=mix(-3,-38+13*Math.sin(b),z);o.ry=mix(-3,-38-13*Math.sin(b),z);o.ey=-.8*z;o.ex=.6*Math.sin(b)*z;o.eh*=1+.12*z;
  if(o.rate>.1){const w=o.rate;o.ex=.9;o.ey=K(w,'0:-.6 .5:.9 1.1:1 1.4:0');o.l=K(w,'0:0 .5:.25 1.2:.2 1.5:0');o.eh=K(w,'0:1.2 .5:1.3 1:1 1.3:.6 1.9:.6 2.1:1');if(w>1.2&&w<1.95){const k=EZ.o(cl((w-1.2)*4))*cl((1.95-w)*8);o.lx=mix(o.lx,-106,k);o.rx=mix(o.rx,106,k);o.ly=o.ry=mix(-3,-86,k);o.la=-.9*k;o.ra=.9*k;o.y=-10*k}}}},
 // Il lance une pièce, la suit des yeux, la plaque sur son gant et regarde en cachette.
 piece:{d:5.2,f(o,u){const P=(k,s)=>o[k]=K(u,s);P('rx','0:92 .35:104 4.2:104 4.7:92');P('ry','0:-3 .35:-50 .8:-36 .93:-96s 1.3:-62 1.88:-72 2:-46 2.5:-54 2.85:-46 4.2:-46 4.7:-3b');P('ra','0:0 2.5:0 2.85:.5 4.1:.5 4.5:0');P('ey','0:0 .35:.6 .9:.5 1.15:-1s 1.6:-.9 1.98:.6 4.1:.45 4.5:0');P('ex','0:0 .35:.9 4.1:.9 4.5:0');P('l','0:0 2.4:0 2.9:.16 4:.16 4.4:0');P('eh','0:1 1.1:1.2 1.9:1 2.1:.6 2.6:1 2.85:1.3 3.4:1.3 3.6:1');P('y','0:0 .8:8 .95:-14s 1.2:0b 2:0 2.06:9 2.3:0b');o.joie=u>3.45&&u<4.4?1:0;
  if(u>.5&&u<.93)o.pie=[104,o.ry-30,1];else if(u>=.93&&u<2){const v=(u-.93)/1.07;o.pie=[104,-126-190*4*v*(1-v)+44*v,Math.cos(v*31)]}else if(u>2.7&&u<4.2)o.pie=[106,mix(-50,-86,EZ.o(cl((u-2.7)*4)))+30*cl((u-4.05)*7),1]}},
 baille:{d:4.6,f(o,u){const P=(k,s)=>o[k]=K(u,s);P('eh','0:1 .5:.8 .95:.12 2.5:.09 2.8:.5 3:.1 3.25:.8 3.45:.1 3.7:1');P('rx','0:92 .5:60 .9:14 2.4:14 3:92');P('ry','0:-3 .5:-70 .9:-104 1.7:-110 2.4:-104 3:-3b');P('ra','0:0 .9:-.6 2.4:-.6 3:0');P('s','0:1 .9:1.05 1.8:1.13s 2.5:.95 2.9:1');P('y','0:0 .8:-8 1.8:-20s 2.6:14 3.4:12 3.8:0');P('l','0:0 1.1:-.12 1.9:-.16 2.6:.12 3.3:.1 3.6:0');P('ey','0:0 1.2:-.5 2.4:-.4 3:.6 3.6:0')}},
 // Le journal du matin : il lit, tourne la page, jette un œil par-dessus, et quelque chose l'amuse.
 journal:{d:9.4,f(o,u){const P=(k,s)=>o[k]=K(u,s),h=K(u,'0:150 .3:150 .85:-4b 8.4:-4 8.9:150i'),tp=cl((u-4)/.8),lit=u>1&&u<3.9||u>4.9&&u<6.2;o.jou=[0,-52+h,tp>0&&tp<1?tp:0,K(u,'0:0 6.2:0 6.5:34s 7.6:34 7.9:0')];
  o.lx=-86;o.rx=mix(86,mix(86,-70,EZ.s(tp)),u>3.9&&u<4.8?1:0);if(u>=4.8&&u<5.3)o.rx=mix(-70,86,EZ.s((u-4.8)*2));o.ly=-44+h+o.jou[3];o.ry=-44+h+o.jou[3]-(u>3.9&&u<4.8?46*Math.sin(Math.PI*tp):0);
  if(u<.3){o.lx=-92;o.rx=92;o.ly=o.ry=-3}if(lit){const q=(u*.9)%1;o.ex=q<.8?mix(-.7,.7,q/.8):mix(.7,-.7,(q-.8)*5);o.ey=.75;o.eh*=.72}else if(u>6.4&&u<7.7){o.ey=-.15;o.eh*=1.2;o.ex=K(u,'6.4:0 6.7:-.9s 7.1:-.9 7.3:.9s 7.7:.6')}else if(u>1){o.ey=.5}
  if(u>7.9&&u<8.7){o.joie=1;o.y=-5*Math.abs(Math.sin(u*14))}P('l','0:0 .9:.03 4:.03 4.4:-.06 4.9:.03 8.9:0')}},
 // Variantes : trop chaud, la pièce lui échappe, le jonglage réussi.
 cafe2:{d:5.6,f(o,u){SCENES.cafe.f(o,Math.min(u,2.25));const P=(k,s)=>o[k]=K(u,s);if(u<2.2)return;P('eh','2.2:.2 2.35:1.5s 2.9:1.4 3.2:.5 4:.5 4.3:1');P('y','2.2:0 2.38:-34s 2.6:0b');P('rx','2.2:30 2.45:84s 3:70 4.1:70 4.5:92');P('ry','2.2:-90 2.45:-58s 3:-64 4.1:-64 4.6:110i 4.85:110 5.2:-3b');P('ra','2.2:-.5 2.45:0');P('lx','2.2:-92 2.45:-30s 2.95:-30 3.2:-92');P('ly','2.2:-3 2.45:-112s 2.95:-112 3.2:-3');P('ex','2.2:0 3:.7 4.1:.7 4.4:0');P('ey','2.2:0 3:.6 4.1:.6 4.4:0');P('l','2.2:-.1 2.4:.2 3:.12 4.2:.12 4.5:0');o.joie=0;
  if(u>3.1&&u<4.1){o.x=5*Math.sin((u-3.1)*6.3);o.s*=1+.04*Math.sin((u-3.1)*12.6)}o.tas=u<4.65?[o.rx-34,o.ry-4,o.ra,u]:null}},
 piece2:{d:6.4,f(o,u){SCENES.piece.f(o,Math.min(u,1.86));if(u<1.86)return;const P=(k,s)=>o[k]=K(u,s),v=u-1.86;P('rx','1.86:104 2.1:112 2.6:92');P('ry','1.86:-72 2:-40 2.6:-3');P('ey','1.86:.6 2.1:1 5.4:.9 5.8:0');P('ex','1.86:.9 2.6:.9 3.3:-.9s 4:-.9 4.4:0');P('eh','1.86:1 2:1.4 2.6:1.3 4.4:1.1 4.8:1');P('y','1.86:0 3.9:0 4.25:46s 4.7:46 4.95:-12s 5.2:0b');P('l','1.86:0 2.4:.2 3.4:-.2 4:-.2 4.3:0');
  if(u>4.05){P('lx','4.05:-92 4.3:-104 4.9:-104 5.9:-92');P('ly','4.05:-3 4.3:-14 4.75:-14 4.95:-92s 5.6:-92 6:-3b')}o.joie=u>5&&u<5.8?1:0;
  if(v<.32)o.pie=[104+14*v,-60+180*v*v+60*v,Math.cos(v*31)];else if(u<4.3){const q=EZ.o(cl((v-.32)/1.6));o.pie=[mix(108,-106,q),-19-26*Math.abs(Math.sin(cl((v-.32)/.7)*Math.PI*2))*(1-cl((v-.32)/.7)),q<1?Math.cos(v*16)*.5+.5:1]}else if(u<5.7)o.pie=[-104,o.ly-30,1]}},
 jongle2:{d:5.4,f(o,u){SCENES.jongle.f(o,Math.min(u,3.6));if(u>3.6)o.rate=0;const n=1.02,B=[];if(u<4.2)for(let i=0;i<3;i++){const v=u-.5-i*n/3;if(v<0)continue;const q=Math.floor(v/n),k=v/n-q,c=(q+i)%2?1:-1;B.push([c*-78*Math.cos(Math.PI*k),-46-182*4*k*(1-k)])}o.bal=B;
  if(u>3.9){const P=(k,s)=>o[k]=K(u,s);P('l','3.9:0 4.3:.24s 4.8:.24 5.2:0');P('y','3.9:0 4.3:16s 4.8:16 5.2:0');P('ly','3.9:-38 4.25:-3');P('rx','3.9:80 4.3:40s 4.8:40 5.2:92');P('ry','3.9:-38 4.3:-66s 4.8:-66 5.2:-3');o.lx=-92;o.ex=0;o.ey=.4;o.joie=1}}},
 change:{d:1.5,f(o,u){o.ey=K(u,'0:0 .25:1s 1.1:.9 1.4:0');o.y=K(u,'0:0 .3:10 1.2:10 1.5:0');o.rx=K(u,'0:92 .3:66s 1.1:66 1.5:92');o.ry=-3-9*Math.max(0,Math.sin(u*19))*(u>.3&&u<.8)}}};

let dernierSigne='';
function choisirSigne(q){q=(q||'').toLowerCase();const c=/cherch|trouv|vérifi|regarde|mails?\b|infos?\b|agenda|document/.test(q)?'loupe':/écri[st]|rédige|réponds|prépare|note\b/.test(q)?'crayon':/\d.*\d|combien|calcul|%/.test(q)?'calcul':'points';
  const oui=Math.random()<(c=='points'?.35:.6)&&c!==dernierSigne;dernierSigne=oui?c:'';return dernierSigne}
let ACTIF=null;
const J={qui:'jarvis',vus:[],G:null,mode:'veille',but:0,niv:0,buste:false,chif:[{g:'',l:''}],i:0,t:0,tm:0,S:null,o:null,av:null,tb:-9,file:[],res:{b:[0,0],h:[0,0],p:[0,0],pt:[0,0]},prochain:12,traine:Array(40).fill(0),tour:0,dernier:'',signe:'',sujetQ:'',ts:0,
 maj(m,v){this.but=v||0;if(m!==this.mode&&ETATS[m]){this.mode=m;this.tm=this.t;this.signe=m=='pense'&&this.sujetQ?choisirSigne(this.sujetQ):'';this.ts=this.t;if(m!='pense')this.sujetQ='';this.couper()}},
 couper(){this.av=this.o;this.tb=this.t},
 geste(){if(!this.G||this.t>=this.G.f){const l=Object.keys(GESTES).filter(n=>!this.vus.includes(n)),n=l[Math.floor(Math.random()*l.length)];this.vus=[n,...this.vus].slice(0,5);this.G={n,d:this.t,f:this.t+1.3+Math.random()*1.5,q:Math.random()<.5?-1:1,k:Math.random()*6};this.couper()}return this.G},
 chiffres(l){if(!l.length)return;const a=JSON.stringify(l);if(a===this.lu)return;this.lu=a;this.chif=l;if(!this.S)this.i=Math.min(this.i,l.length-1)},
 jouer(n,x={}){if(this.S){if(this.file.length<3)this.file.push([n,x]);return}const s=SCENES[n],S={n,t0:this.t,d:s.d,...x};if(n=='magie'){S.vers=x.vers??(this.i+1)%this.chif.length;S.car=[...this.chif[S.vers].g];S.pas=S.car.length>5?.2:.3;S.d=6.6+Math.max(0,S.pas*(S.car.length-4))}
  if(n=='cloche'&&S.vers==null)S.vers=this.i;if(n=='change')S.vers=x.vers??(this.i+1)%this.chif.length;if(n=='vente'){S.nb=Math.max(1,Math.round(S.eur/10));S.jet=1.5;S.d=5.6}this.S=S;this.couper()},
 avancer(dt){this.t+=dt;this.niv+=(this.but-this.niv)*(1-Math.exp(-dt*(this.but>this.niv?34:12)));this.pas=(this.pas||0)+dt;while(this.pas>1/48){this.pas-=1/48;this.traine.unshift(this.mode=='ecoute'?this.niv:0);this.traine.length=40}let S=this.S;if(S&&this.t-S.t0>=S.d){if(S.vers!=null)this.i=S.vers;this.S=S=null;this.couper();this.prochain=this.t+(this.tour%2?22+Math.random()*16:9);const f=this.file.shift();if(f){this.jouer(...f);S=this.S}}
  if(!S&&this.mode=='veille'&&this.t>this.prochain&&!this.buste){const h=new Date().getHours(),l=[...(h>=22||h<6?['baille','baille']:h<11?['journal','journal','cafe','cafe2']:['cafe','cafe2']),'essuie','jongle','jongle2','piece','piece2'].filter(n=>n.replace('2','')!=this.dernier.replace('2','')),tourne=this.chif.length>1&&this.tour++%2==0,n=tourne?'change':l[Math.floor(Math.random()*l.length)];if(!tourne)this.dernier=n;this.jouer(n);S=this.S}
  if(!S&&this.mode=='parole')this.geste();const o=base(this.t);if(S){S.u=this.t-S.t0;SCENES[S.n].f(o,S.u,S)}else{ACTIF=this;ETATS[this.mode](o,this.t-this.tm,this.niv)}MANIES[this.qui]?.(o,this.mode,this.t-this.tm,this.t,this.niv);
  const k=(this.t-this.tb)/.2;if(this.av&&k<1)for(const c of['x','y','s','l','ex','ey','eh','lx','ly','la','rx','ry','ra'])o[c]=mix(this.av[c],o[c],EZ.s(k));
  const a=this.o||o,h=dt?1/24/dt:0;o.v={};for(const c of['x','y','l','lx','ly','rx','ry'])o.v[c]=cl((o[c]-a[c])*h,-90,90);
  const sp=(r,but,ra,am)=>{const n=Math.max(1,Math.ceil(dt*200)),d=dt/n;for(let i=0;i<n;i++){r[1]=(r[1]+(but-r[0])*ra*d)*Math.exp(-am*d);r[0]+=r[1]*d}return r[0]};
  o.nb=sp(this.res.b,cl(o.v.y*.02+o.v.l*2+(o.tord||0),-.6,.6),300,11);o.hy=sp(this.res.h,-cl(o.v.y,-14,44)*.85,240,13);o.hp=sp(this.res.p,cl(-(o.v.l*60+o.v.x)*1.4-o.l*16,-16,16),130,8);o.ha=sp(this.res.pt,o.l*.45+o.ex*.07+.07,110,9);this.o=o},
 dessiner(g,w,h){const o=this.o,S=this.S,t=this.t,H=this.buste?318:500,z=Math.min(w/384,h/H);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.translate(w/2-CX*z,(h-H*z)/2);g.scale(z,z);const HAUT=-(h/z-H)/2,LARG=w/z,G0=CX-LARG/2;
  const tx=(m,x,y,c,q,f='Doto',p=900)=>{g.font=`${p} ${q}px ${f}`;g.fillStyle=c;g.textAlign='center';g.fillText(m,x,y)};
  const place=s=>{g.font='900 112px Doto';const l=[...s],L=l.map(m=>/\s/.test(m)?22:67),tot=L.reduce((a,b)=>a+b,0),p=Math.min(1,336/Math.max(1,tot));let x=-tot/2;return{l,q:112*p,X:L.map(w=>{x+=w;return(x-w/2)*p})}};
  const chiffre=(c,k=1,a=1,dy=0)=>{if(this.buste)return;const p=place(c.g);g.globalAlpha=a;g.save();g.translate(CX,LED+118+dy);g.scale(k,k);p.l.forEach((m,i)=>tx(m,p.X[i],0,m=='€'?RED:INK,p.q));g.restore();tx(c.l,CX,LED+154+dy,MUT,16,'Mono',400);g.globalAlpha=1};
  const u=S?S.u:0,ici=this.chif[this.i]||this.chif[0];let vol=null;
  const voix=/ecoute|parole/.test(this.mode)?this.niv:0;if(!S)chiffre(ici);else if(S.n=='cloche'){if(u<4.4)chiffre(S.avant||ici);else chiffre(this.chif[S.vers],K(u,'4.4:.5 4.6:1.18o 4.8:1'))}
  else if(S.n=='magie'){if(u<2.5)chiffre(ici,1,1-cl((u-2.2)/.3));vol=place(this.chif[S.vers].g);vol.l.forEach((m,i)=>{const v=(u-2.62-i*S.pas)/.62;if(v>=1)tx(m,CX+vol.X[i],LED+118+(v<1.5?-9*Math.sin((v-1)*6.28)*Math.exp(-(v-1)*5):0),m=='€'?RED:INK,vol.q)});const f=2.62+S.pas*(vol.l.length-1)+.62;g.globalAlpha=cl((u-f)/.2);tx(this.chif[S.vers].l,CX,LED+154,MUT,16,'Mono',400);g.globalAlpha=1}
  else if(S.n=='change'){const k=EZ.s(cl((u-.35)/.4));if(k<1)chiffre(ici,1,1-k,-70*k);chiffre(this.chif[S.vers],1,k,70*(1-k))}
  else if(S.n!='vente')chiffre(ici);
  else{const n=cl(Math.floor((u-1.62)/S.jet*S.nb)+1,0,S.nb);chiffre(u<1.62?ici:{g:(n>=S.nb?S.eur:Math.min(S.eur,n*10)).toLocaleString('fr-FR').replace(/\s/g,' ')+' €',l:'gagnés'},1+.05*Math.max(0,1-((u-1.62)%.1)*10)*(n<S.nb&&u>1.62))}
  const vib=S&&S.n!='magie'&&o.y>180?1.6*Math.sin(t*60):0,ec=this.mode=='ecoute';if(!this.buste)for(let i=0;i<34;i++){const x=27+i*10,q=Math.abs(i-16.5)-.5;
   if(ec){const p=this.traine[Math.floor(q*1.6)]||0,a=Math.max(.05+.05*Math.sin(t*2.6-q*.55),p*(1-q/26)),n=a*4.4;g.fillStyle=p>.05?RED:'#8C8C94';for(let k=0;k<=Math.ceil(n)&&k<5;k++){const e=k?cl(n-k+1):1;if(e<=0)break;g.globalAlpha=k?1-.13*k:1;g.beginPath();g.arc(x,LED+9+k*8.6,3.1*e,0,7);g.fill()}g.globalAlpha=1}
   else{g.fillStyle=voix>.04?INK:'#55555C';g.beginPath();g.arc(x,LED+9+vib*Math.sin(i*2.1)+voix*20*Math.sin(Math.PI*i/33)*Math.sin(i*.62-t*11),2.7,0,7);g.fill()}}
  g.save();g.translate(CX,LED);const L=o.l,pt=(x,y)=>{const q=-y/200;return[x/Math.sqrt(o.s)+L*q*Math.abs(q)*70+o.x,y*o.s+o.y+Math.abs(L)*q*8]};
  g.save();g.beginPath();g.rect(G0-CX,HAUT-LED,LARG,LED-HAUT);g.clip();
  if(TENUES[this.qui])TENUES[this.qui].corps(g,pt,o);else{
  poly(g,[pt(-40,-58),pt(40,-58),pt(25,60),pt(-25,60)],INK);for(const y of[-26,-8]){g.fillStyle='#000';g.beginPath();g.ellipse(...pt(0,y),3.2,3.2,0,0,7);g.fill()}
  for(const q of[-1,1])poly(g,[pt(q*4,-60),pt(q*44,-92),pt(q*56,-66),pt(q*29,-34)],'#D9D9D6');const n=pt(0,-60);g.save();g.translate(n[0],0);noeud(g,n[1],o.nb,1.08);g.restore();
  }
  for(const q of[-1,1]){const p=pt(q*27+o.ex*15,-146+o.ey*14);oeil(g,p[0],p[1],25,52*o.eh*Math.sqrt(o.s),o.joie,o.pli,q)}
  if(!S&&this.mode==='pense')TENUES[this.qui]?.outil?.(g,cl((t-this.tm)/.3),t);
  if(this.qui==='jarvis'&&o.chap==='tete'){const p=pt(o.ex*15,-180+o.ey*14),q=pt(o.ex*15,-120+o.ey*14);chapeau(g,p[0],p[1]+Math.min(3,o.hy),Math.atan2(p[0]-q[0],q[1]-p[1])+o.ha*.5,o.tasse||0,o.hp)}
  if(o.clo)cloche(g,...o.clo);if(this.qui==='jarvis'&&o.chap&&o.chap!=='tete')chapeau(g,...o.chap,cl(-o.v.lx*.5,-12,12));g.restore();
  if(!S&&this.mode=='pense'&&this.signe){const k=t-this.ts-.9;if(k>0){const p=pt(66+o.ex*6,-196),e=k<.35?EZ.o(cl(k/.35)):1;g.save();g.translate(p[0],p[1]);g.scale(e,e);g.globalAlpha=.8;g.strokeStyle=g.fillStyle=INK;g.lineWidth=2.4;g.lineCap=g.lineJoin='round';SIGNES[this.signe](g,k);g.restore()}}
  if(o.let){if(o.ray>0){g.strokeStyle=INK;g.lineCap='round';for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.62,c=Math.cos(a),s=Math.sin(a),e=1/Math.max(Math.abs(c)/50,Math.abs(s)/38),r=e+4+22*EZ.s(o.ray);g.lineWidth=5*(1-o.ray)+.1;g.beginPath();g.moveTo(o.let[0]+c*r,o.let[1]+s*r);g.lineTo(o.let[0]+c*(r+13*(1-o.ray)),o.let[1]+s*(r+13*(1-o.ray)));g.stroke()}}lettre(g,...o.let)}
  if(vol&&!this.buste)vol.l.forEach((m,i)=>{const v=(u-2.62-i*S.pas)/.62;if(v>0&&v<1){g.save();g.translate(vol.X[i]*v*v,-110*(1-v)+118*v-480*v*(1-v));g.rotate((1-v)*(i%2?1:-1)*1.4);const k=mix(.35,1,cl(v*1.7));g.scale(k*(1-.18*Math.sin(v*3.14)),k*(1+.25*Math.sin(v*3.14)));tx(m,0,0,m=='€'?RED:INK,vol.q);g.restore()}});
  const devant=[];if(S&&S.n=='vente'){const nb=Math.min(S.nb,140),toit=Math.max(HAUT-LED+20,-430);for(let i=0;i<nb;i++){const r=al(i,1),r2=al(i,2),e=u-1.62-.1*r;if(e<0)continue;
   if(!i){const y=e<.4?mix(-220,toit+30,EZ.s(e/.4)):Math.min(-196,toit+30+(e-.4)*(-196-toit-30)/1.6),w=u-4.74;if(w>1)continue;devant.push(w>0?[190*w,-196-120*w+420*w*w,5*w,1]:[e<2?26*Math.sin(e*4)*(1-e/2):0,y,e<2?.4*Math.sin(e*4):.06*Math.sin(u*3),1]);continue}
   const mt=.34+.16*r2,px=(al(i,5)-.5)*LARG*1.05,haut=mix(toit,-190,r*r),x=mix(0,px,EZ.s(cl(e/.55)))+24*Math.sin(e*3.4+r*6)*cl(e-.3),d=Math.max(0,e-mt),y=e<mt?mix(-200,haut,EZ.s(e/mt)):haut+(105+75*r2)*d+16*d*d,a=.55*Math.sin(e*3+r*9),f=Math.cos(e*(4+3*r)+r2*6);
   if(i%3==0&&Math.abs(x)<165){const sol=-8-al(i,3)*Math.min(40,nb*.22);if(y>sol)billet(g,cl(x,-150,150),sol,(al(i,4)-.5)*.9,.55+.35*r);else billet(g,x,y,a,f)}else if(y<LED)devant.push([x,y,a,f])}}
  if(o.jou||o.lias||o.tas||o.chi){g.save();g.beginPath();g.rect(G0-CX,HAUT-LED,LARG,LED-HAUT+(o.chi&&o.ry<4?8:0));g.clip();if(o.jou)journal(g,o.jou[0],o.jou[1]+o.jou[3],o.jou[2]);if(o.lias)liasse(g,...o.lias);if(o.tas)tasse(g,...o.tas);if(o.chi)chiffon(g,...o.chi);g.restore()}if(o.pie)piece(g,...o.pie);if(o.ecl)eclat(g,...o.ecl);if(o.bal){g.fillStyle=RED;for(const b of o.bal){g.beginPath();g.arc(b[0],b[1],10,0,7);g.fill()}}
  if(o.bag){g.save();g.beginPath();g.rect(G0-CX,HAUT-LED,LARG,LED-HAUT+2);g.clip();g.translate(o.rx,o.ry);g.rotate(o.ra);g.lineCap='round';g.strokeStyle='#000';g.lineWidth=9;g.beginPath();g.moveTo(-4,-6);g.lineTo(-28,-66);g.stroke();g.strokeStyle='#8C8C94';g.lineWidth=5;g.stroke();g.strokeStyle=INK;g.beginPath();g.moveTo(-25,-58);g.lineTo(-28,-66);g.stroke();g.restore()}
  g.save();g.beginPath();g.rect(G0-CX,HAUT-LED,LARG,LED-HAUT+(o.ly>20||o.ry>20?2:40));g.clip();gant(g,o.lx,o.ly,o.la,-1,o.v.lx,o.v.ly);gant(g,o.rx,o.ry,o.ra,1,o.v.rx,o.v.ry);g.restore();for(const b of devant)billet(g,...b);g.restore()}};

// Ce que l'appli appelle.
let ouvertE=0;      // part de l'écran prise par le panneau, de 0 à 1
// Les coéquipiers : le corps, les gestes et les gants de Jarvis. Seule la tenue change.
const forme=(g,c,d)=>{g.fillStyle=c;g.fill(new Path2D(d))},bouton=(g,p,c,q=3.2)=>{g.fillStyle=c;g.beginPath();g.ellipse(...p,q,q,0,0,7);g.fill()};
const TENUES={
 claude:{corps(g,pt,o){poly(g,[pt(-40,-58),pt(40,-58),pt(25,60),pt(-25,60)],INK);bouton(g,pt(0,2),'#000');bouton(g,pt(0,22),'#000');const n=pt(0,-60);g.save();g.translate(...n);g.rotate(o.nb*.3);forme(g,'#F08A62','M-44-8C-20 0 20 0 44-8L38 10C20 18-20 18-38 10Z');forme(g,'#F08A62','M-3 8L25 40L5 38L-9 47Z');forme(g,'#B95532','M-10 3h20v14h-20z');g.restore()},
  // Il dessine : une feuille, un crayon, un trait qui avance.
  outil(g,k,t){g.save();g.translate(-14,-34);g.scale(k,k);g.rotate(-.06);g.fillStyle='#000';g.beginPath();g.roundRect(-49,-41,98,82,9);g.fill();g.fillStyle='#FFF7F1';g.beginPath();g.roundRect(-44,-36,88,72,6);g.fill();g.strokeStyle='#F08A62';g.lineWidth=6;g.lineCap=g.lineJoin='round';g.beginPath();const n=t%2.4/2.4*40;for(let i=0;i<=n;i++){const x=-32+i*1.6,y=2+13*Math.sin(i*.42);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
   g.save();g.translate(...crayon(t));g.rotate(.5);g.fillStyle='#F2C14E';g.fillRect(-5,-46,10,38);forme(g,'#E8D3B0','M-5-8H5L0 4Z');g.restore()}},
 astra:{corps(g,pt,o){poly(g,[pt(-46,-58),pt(46,-58),pt(31,60),pt(-31,60)],'#6E9BF5');poly(g,[pt(-17,-58),pt(17,-58),pt(0,4)],INK);for(const q of[-1,1])poly(g,[pt(q*12,-62),pt(q*46,-86),pt(q*54,-56),pt(q*20,-20)],'#4470C9');const n=pt(0,-54);g.save();g.translate(...n);g.rotate(o.nb*.4);forme(g,'#15264D','M-8-6H8L5 6L10 40L0 52L-10 40L-5 6Z');g.restore();for(const y of[20,40])bouton(g,pt(12,y),'#15264D')},
  // Il code : un portable vu de dos, comme si tu étais en face de lui.
  outil(g,k,t){g.save();g.translate(0,-2);g.scale(k,k);g.fillStyle='#000';g.beginPath();g.roundRect(-57,-75,114,80,13);g.fill();g.fillStyle='#C9CDD6';g.beginPath();g.roundRect(-51,-69,102,66,9);g.fill();g.fillStyle='#8E95A3';g.beginPath();g.roundRect(-64,-7,128,10,5);g.fill();g.strokeStyle=t%1<.55?'#4470C9':'#8FB2FA';g.lineWidth=6;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-15,-47);g.lineTo(-4,-37);g.lineTo(-15,-27);g.moveTo(3,-26);g.lineTo(15,-26);g.stroke();g.restore()}},
 antigravity:{corps(g,pt,o){const a=pt(0,0);g.save();g.translate(...a);g.rotate(o.l*.35);forme(g,'#8A68E8','M-37-62C-40-88-20-94 0-94C20-94 40-88 37-62C24-44-24-44-37-62Z');forme(g,'#4A2F9E','M-25-68C-24-82-12-85 0-85C12-85 24-82 25-68C14-59-14-59-25-68Z');forme(g,'#B69BFF','M-37-64C-20-46 20-46 37-64C50-58 50-44 46-26L36 24C34 34 28 38 18 38H-18C-28 38-34 34-36 24L-46-26C-50-44-50-58-37-64Z');forme(g,'#9A7BF0','M-17 2H17C21 2 22 5 23 9L26 26H-26L-23 9C-22 5-21 2-17 2Z');g.strokeStyle=INK;g.lineWidth=5;g.lineCap='round';for(const q of[-1,1]){g.beginPath();g.moveTo(q*11,-50);g.quadraticCurveTo(q*13+o.nb*4,-38,q*12+o.nb*9,-24);g.stroke()}g.restore()},
}};
const crayon=t=>{const n=t%2.4/2.4*40;return[-44+n*1.6,-32+13*Math.sin(n*.42)]};
// Ce que chacun fait de ses mains. Jarvis garde ses gestes, les autres ont les leurs.
const MANIES={
 claude(o,m,u,t){if(m=='pense'){const c=crayon(t);Object.assign(o,{ex:-.45+.2*Math.sin(t*2.6),ey:.75,l:-.05,rx:c[0]+20,ry:c[1]-36,ra:-.4,lx:-64,ly:-20,la:.3,eh:o.eh*.85})}
  else if(m=='veille'){Object.assign(o,{lx:-92,ly:-3,rx:92,ry:-3,ra:0,la:0,tord:0});}
  else if(m=='parole'){o.lx=-88;o.ly=-24-14*Math.sin(t*4);o.la=-.2;o.rx=78+18*Math.cos(t*3);o.ry=-92-22*Math.sin(t*3);o.ra=.3*Math.sin(t*3)}},
 astra(o,m,u,t){if(m=='pense')Object.assign(o,{ex:.35*Math.sin(t*1.9),ey:.55,l:0,y:3,lx:-50,rx:50,ly:-6-9*Math.max(0,Math.sin(t*21)),ry:-6-9*Math.max(0,Math.sin(t*21+2.4)),la:.15,ra:-.15,eh:o.eh*.8});
  else if(m=='veille'){Object.assign(o,{lx:-92,ly:-3,rx:92,ry:-3,ra:0,la:0,tord:0});}
  else if(m=='parole'){const f=Math.sin(t*2.2)>0;o.lx=-26;o.ly=-44;o.la=.2;o.rx=f?98:84;o.ry=(f?-104:-70)-9*Math.sin(t*9);o.ra=f?.2:-.1}},
 antigravity(o,m,u,t){o.y+=-20+8*Math.sin(t*1.7);o.l+=.07*Math.sin(t*1.1);
  if(m=='pense')Object.assign(o,{ex:.5*Math.sin(t*1.4),ey:-.8,lx:-22,ly:-62+5*Math.sin(t*2),rx:22,ry:-58+5*Math.sin(t*2),la:.4,ra:-.4});
  else{const a=m=='parole'?t*4:t*1.7,h=m=='parole'?-74:-34;Object.assign(o,{lx:-94,rx:94,ly:h+16*Math.sin(a),ry:h+16*Math.sin(a+(m=='parole'?Math.PI:0)),la:-.25*Math.cos(a),ra:.25*Math.cos(a),tord:0})}}};
function neuf(qui,t){const x={};for(const k in J)x[k]=typeof J[k]=='function'?J[k]:(typeof structuredClone==='function'?structuredClone(J[k]):JSON.parse(JSON.stringify(J[k])));return Object.assign(x,{qui,t,buste:true})}
return{J,neuf}})();