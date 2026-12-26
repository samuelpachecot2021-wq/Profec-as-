// Motor de dibujo del estilo animado (canvas 1080x1920). Ver ../README.md
const W=1080,H=1920,c=document.getElementById('c').getContext('2d');let S=[],D=[],X=[];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),E=x=>1-(1-cl(x))**3,mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
const rnd=i=>{let x=Math.sin(i*127.1+3.3)*43758.5;return x-Math.floor(x)};
const G=(x0,y0,x1,y1,...s)=>{let g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const P=(d,f,s,w=3)=>{let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}};
const C=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,r,0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
const L=(x,y,X,Y,s,w)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=s;c.lineWidth=w;c.stroke()};
function wheel(x,y,R,rim,rot,front,glow){c.save();c.translate(x,y);
 if(glow){c.shadowColor=glow;c.shadowBlur=60;C(0,0,R,null,glow,9);C(0,0,R,null,glow,9);c.shadowBlur=0}
 c.save();c.rotate(rot);let n=front?38:32;
 for(let i=0;i<n;i++){c.save();c.rotate(i*6.28318/n);c.fillStyle=i%2?'#17181f':'#23252e';let w=R*(front?.085:.12);c.beginPath();c.moveTo(R*.93,-w);c.lineTo(R*1.03,-w*.62);c.lineTo(R*1.03,w*.62);c.lineTo(R*.93,w);c.fill();c.restore()}
 c.restore();
 let m=(R*.97+rim)/2;C(0,0,m,null,'#1b1c24',R*.97-rim);C(0,0,m+4,null,'#30323e',2);C(0,0,rim+3,null,'#2c2e39',2);
 C(0,0,rim-3,null,'#10b9b0',7);C(0,0,rim-7,null,'#7df3ea',1.6);
 c.save();c.rotate(rot);for(let i=0;i<36;i++){let a=i*6.28318/36,b=a+(i%2?.75:-.75);L(Math.cos(b)*13,Math.sin(b)*13,Math.cos(a)*(rim-7),Math.sin(a)*(rim-7),'#c9d0dd',1)}
 let d=front?38:32;C(0,0,d-4,null,'#8d95a6',8);for(let i=0;i<14;i++){let a=i*.4488;C(Math.cos(a)*(d-4),Math.sin(a)*(d-4),2,'#3c4252')}
 if(!front){for(let i=0;i<44;i++){c.save();c.rotate(i*6.28318/44);c.fillStyle='#d9a441';c.fillRect(37,-1.8,8,3.6);c.restore()}C(0,0,36,null,'#d9a441',5)}
 C(0,0,14,'#3b4152','#aeb6c7',3);c.restore();C(0,0,6,'#e8ecf4');c.restore()}
function bike(rot,o={}){c.lineCap=c.lineJoin='round';let b=o.bob||0;
 wheel(0,0,98,70,rot,false,o.gr);wheel(430,o.fy||0,101,78,rot*.97,true,o.gf);
 c.save();c.translate(0,b);
 // escape
 P('M205 -95 C260 -110 262 -20 215 -22','','#6f7686',15);P('M205 -95 C260 -110 262 -20 215 -22','','#c3cad8',7);
 P('M170 -100 C120 -108 90 -118 60 -130',null,'#7c8496',12);
 c.save();c.translate(60,-130);c.rotate(.2);c.fillStyle=G(0,-17,0,17,'#eef1f7','#8b93a4','#4c5363');c.beginPath();c.roundRect(-92,-16,104,32,10);c.fill();c.fillStyle='#22242e';c.beginPath();c.roundRect(-100,-14,16,28,6);c.fill();c.restore();
 // chasis
 P('M318 -205 L262 -60 L240 18 L150 20 L128 -50 L160 -140 L310 -190','','#59627a',15);P('M318 -205 L262 -60 L240 18 L150 20 L128 -50 L160 -140 L310 -190','','#aab3c8',6);
 // amortiguador
 L(135,-120,150,-15,'#d6dbe6',8);for(let i=0;i<8;i++)L(127+i*2,-105+i*11,147+i*2,-100+i*11,'#ff3b30',5);
 // motor
 P('M140 5 C130 -45 165 -58 195 -52 L245 -48 C268 -30 262 12 240 22 L160 24 Z',G(0,-60,0,25,'#9aa3b5','#4a5164'),'#2b2f3c',3);
 c.save();c.translate(212,-52);c.rotate(-.1);for(let i=0;i<6;i++){c.fillStyle=i%2?'#59627a':'#b9c1d1';c.beginPath();c.roundRect(-26,-i*9-8,56,7,3);c.fill()}c.fillStyle=G(0,-82,0,-52,'#d8dde8','#70788b');c.beginPath();c.roundRect(-24,-82,52,28,6);c.fill();c.restore();
 C(180,-12,29,G(155,-40,205,15,'#cfd5e1','#5a6274'),'#343a49',3);C(180,-12,17,null,'#7b8498',3);C(232,-12,18,'#8a93a6','#343a49',3);for(let i=0;i<6;i++)C(180+23*Math.cos(i*1.047),-12+23*Math.sin(i*1.047),2.5,'#343a49');
 // cadena y basculante
 L(4,-41,148,-28,'#a98235',4);L(4,41,148,2,'#a98235',4);
 P('M-12 -9 L60 -20 L150 -28 L156 -4 L60 8 L-12 9 Z',G(0,-25,0,10,'#e3e8f2','#7e879b'),'#454c5e',2);C(0,0,8,'#2b2f3c','#cfd5e1',3);
 L(150,38,186,38,'#c3cad8',6);L(168,20,168,38,'#7c8496',6);
 // plásticos
 P('M-78 -192 C-30 -196 30 -178 95 -172 L88 -150 C30 -158 -30 -176 -80 -184 Z',G(0,-195,0,-150,'#ffffff','#b9c4d8'));
 P('M40 -176 L150 -168 L172 -92 C130 -88 95 -110 70 -138 Z',G(40,-180,160,-90,'#19d3c8','#077f86'),'#056a70',2);
 c.fillStyle='#fff';c.font='900 38px F';c.textAlign='center';c.save();c.translate(122,-124);c.transform(1,.05,-.15,1,0,0);c.fillText('21',0,0);c.restore();
 P('M-22 -190 C60 -184 150 -186 236 -214 L262 -206 L240 -176 C150 -160 60 -166 -20 -180 Z',G(0,-215,0,-165,'#3a3d4c','#15161d'));
 P('M190 -188 C230 -216 275 -226 312 -216 L322 -190 L300 -150 L276 -78 L238 -92 L222 -140 L176 -160 Z',G(190,-220,290,-80,'#2ae6da','#0aa3a6','#067178'),'#056a70',2);
 P('M205 -172 L298 -196 L288 -166 L228 -148 Z','#ffffff');P('M244 -130 L286 -146 L272 -98 L250 -104 Z','#ff3b30');
 c.restore();
 // horquilla
 let fy=o.fy||0;L(430,fy,398,mix(-63,-63+b,.5),'#cfd5e1',13);L(398,-63,398,-63,'#cfd5e1',13);
 L(396,-66+b,320,-216+b,'#a9781f',20);L(394,-68+b,319,-217+b,'#f3bf52',10);
 L(430,fy,396,-66+b,'#8f98ab',14);L(428,fy,395,-66+b,'#eef1f7',5);
 P(`M404 ${fy-52} L446 ${fy-8} L430 ${fy+12} L392 -58 Z`,G(390,0,450,0,'#ffffff','#b9c4d8'));C(430,fy,9,'#2b2f3c','#cfd5e1',3);
 c.save();c.translate(0,b);
 P('M318 -150 C370 -172 455 -160 528 -112 C470 -130 410 -136 372 -124 L336 -128 Z',G(320,-170,520,-110,'#2ae6da','#0a8f95'),'#056a70',2);
 P('M322 -232 L362 -224 L378 -162 L346 -158 Z','#fff','#c3cad8',2);c.fillStyle='#14121f';c.font='900 30px F';c.textAlign='center';c.save();c.translate(351,-184);c.rotate(.18);c.fillText('21',0,0);c.restore();
 L(318,-216,306,-248,'#7c8496',11);P('M306 -248 L286 -264 L262 -262',null,'#22242e',9);L(284,-264,258,-262,'#ff3b30',13);L(290,-258,322,-250,'#c3cad8',4);
 c.restore()}
function hills(y,a,col,off,seed){c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=20){let u=(x+off)/190+seed;c.lineTo(x,y-a*(Math.sin(u)*.5+Math.sin(u*2.3)*.3+Math.sin(u*.47)*.6))}c.lineTo(W,H);c.fill()}
function land(t,sp,gy=1430,pal=0){c.fillStyle=pal?G(0,300,0,gy,'#1b1236','#143b56','#1f8f91'):G(0,300,0,gy,'#1b1236','#5a2a6e','#e0584a','#ffb057');c.fillRect(0,0,W,H);
 for(let i=0;i<60;i++){c.globalAlpha=.25+.5*Math.abs(Math.sin(t*1.5+i));C(rnd(i)*W,rnd(i+99)*760,1+rnd(i+7)*2.2,'#fff')}c.globalAlpha=1;
 let g=c.createRadialGradient(760,1090,40,760,1090,420);g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(.3,'rgba(255,200,120,.45)');g.addColorStop(1,'rgba(255,160,90,0)');c.fillStyle=g;c.fillRect(0,500,W,1200);C(760,1090,115,pal?'#d9fff4':'#ffe3a1');
 hills(1200,110,pal?'#1b5268':'#7a315f',t*sp*.08,1);hills(1290,90,pal?'#133a50':'#4b2154',t*sp*.18,5);hills(1370,55,pal?'#0d2739':'#2d1740',t*sp*.4,9);
 c.fillStyle=G(0,gy,0,H,'#8a4a2e','#4a2525','#1c1022');c.fillRect(0,gy,W,H);c.fillStyle='#c4723f';c.fillRect(0,gy,W,9);
 for(let i=0;i<70;i++){let z=rnd(i+20),x=((rnd(i)*1400-t*sp*(1+z*.6))%1400+1400)%1400-150;c.fillStyle=i%3?'rgba(30,12,22,.45)':'rgba(230,150,95,.4)';c.beginPath();c.ellipse(x,gy+25+z*430,14+z*34,3+z*7,0,0,7);c.fill()}}
function dust(t,x,y,n=46,s=1){for(let i=0;i<n;i++){let l=((t*1.5+rnd(i))%1),k=Math.floor(t*1.5+rnd(i));let a=rnd(i+k*7);c.globalAlpha=(1-l)*.5;C(x-l*(260+a*260)*s,y-l*(40+a*210)*s+l*l*60,(8+l*52*a+8)*s,i%2?'#d99a6a':'#a8623f')}
 for(let i=0;i<n;i++){let l=((t*2+rnd(i+500))%1),a=rnd(i+300);c.globalAlpha=1-l*.6;c.fillStyle=i%2?'#5d2f22':'#8a4a2e';let q=(5+a*9)*s;c.save();c.translate(x-l*(320+a*240)*s,y-(l*(220+a*420)-l*l*520)*s);c.rotate(l*9+i);c.fillRect(-q/2,-q/2,q,q);c.restore()}c.globalAlpha=1}
function grid(t){c.fillStyle=G(0,0,0,H,'#1b1236','#17204a','#0d1230');c.fillRect(0,0,W,H);c.strokeStyle='rgba(120,160,255,.13)';c.lineWidth=2;for(let x=(-t*22%72);x<W;x+=72){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=72){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
function head(lines,u,y=270){// [txt,color,size]
 c.fillStyle=G(0,0,0,760,'rgba(20,13,42,.96)','rgba(20,13,42,.75)','rgba(20,13,42,0)');c.fillRect(0,0,W,760);
 c.textAlign='center';lines.forEach(([s,k,z],i)=>{y+=z*(i?1.04:0);let e=back((u-i*.12)/.35);c.save();c.globalAlpha=cl((u-i*.12)/.12);c.translate(W/2,y-z*.35);c.scale(mix(.6,1,e),mix(.6,1,e));c.font=`900 ${z}px F`;let w=c.measureText(s).width;if(w>960)c.scale(960/w,960/w);c.fillStyle='rgba(0,0,0,.55)';c.fillText(s,5,z*.35+7);c.fillStyle=k;c.fillText(s,0,z*.35);c.restore()})}
function box(s,u,y,rot=-.03,z=58){let ls=s.split('|');if(u<0)return;c.save();c.translate(W/2,y);c.rotate(rot);let e=back(u/.25);c.scale(e,e);c.font=`800 ${z}px F`;c.textAlign='center';let w=Math.max(...ls.map(l=>c.measureText(l).width))+80,h=ls.length*z*1.18+44;
 c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.roundRect(-w/2+6,-h/2+12,w,h,20);c.fill();c.fillStyle='#b98d00';c.beginPath();c.roundRect(-w/2,-h/2+7,w,h,20);c.fill();c.fillStyle='#ffcf1f';c.beginPath();c.roundRect(-w/2,-h/2,w,h,20);c.fill();c.fillStyle='#17121f';ls.forEach((l,i)=>c.fillText(l,0,-h/2+22+z*.92+i*z*1.18));c.restore()}
function tag(s,x,y,u,col='#ff3b30',z=62){if(u<0)return;let e=back(u/.3);c.save();c.translate(x,y);c.scale(e,e);c.font=`900 ${z}px F`;c.textAlign='center';let w=c.measureText(s).width+50;c.fillStyle='rgba(12,9,28,.92)';c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.roundRect(-w/2,-z*.75,w,z*1.5,18);c.fill();c.stroke();c.fillStyle='#fff';c.fillText(s,0,z*.35);c.restore()}
const w0='#fff',r0='#ff3b30';
let AUTOS=0; // 1 = autos voladores en la ciudad
function city(t,p=0,gy=1430){c.fillStyle=p==1?G(0,300,0,gy,'#140f30','#1c2c66','#2f8fa8'):p==2?G(0,300,0,gy,'#150d26','#4a1836','#a8323c'):G(0,300,0,gy,'#1b1236','#5a2a6e','#e0584a','#ffb057');c.fillRect(0,0,W,H);
 for(let i=0;i<50;i++){c.globalAlpha=.25+.5*Math.abs(Math.sin(t*1.5+i));C(rnd(i)*W,rnd(i+99)*760,1+rnd(i+7)*2,'#fff')}c.globalAlpha=1;
 let g=c.createRadialGradient(540,1200,30,540,1200,600);g.addColorStop(0,p==1?'rgba(150,240,255,.6)':'rgba(255,225,160,.75)');g.addColorStop(1,'rgba(255,160,90,0)');c.fillStyle=g;c.fillRect(0,500,W,1100);
 for(let l=0;l<3;l++){let col=[['#8a3f66','#5b2754','#2c173d'],['#2b5f86','#1d3f68','#111f42'],['#6e2540','#481a35','#240f24']][p][l];for(let i=-1;i<13-l*2;i++){let w=95+l*28,x=i*w-(t*(5+l*8))%w,k=i+Math.floor(t*(5+l*8)/w)+l*40,h=(560-l*130)*(.5+rnd(k)*.55),y=gy-h;c.fillStyle=col;c.beginPath();let q=Math.floor(rnd(k+9)*4);
  if(q==0){c.moveTo(x,gy);c.lineTo(x,y+50);c.lineTo(x+w*.5,y-40);c.lineTo(x+w-6,y+50);c.lineTo(x+w-6,gy)}else if(q==1)c.roundRect(x,y,w-8,h+10,[45,45,0,0]);else c.rect(x,y,w-8,h);c.fill();if(q==2)c.fillRect(x+w*.45,y-70,6,72);
  if(l)for(let a=0;a<4;a++)for(let b=0;b<h/38-2;b++)if(rnd(k*31+a*7+b)>.55){c.fillStyle=rnd(k+a+b)>.5?'rgba(255,214,120,.75)':'rgba(130,235,255,.55)';c.fillRect(x+14+a*(w-30)/4,y+66+b*38,9,15)}}}
 for(let i=0;i<(AUTOS?4:0);i++){let s=.7+rnd(i+3)*.6,dr=i%2?1:-1,x=((t*(120+i*45)+rnd(i)*1500)%1500)-200;if(dr<0)x=W-x;car(x,790+i*75,s,dr)}
 c.fillStyle=G(0,gy,0,H,'#3a2a55','#1b1534','#0e0a1f');c.fillRect(0,gy,W,H);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(0,gy,W,5);for(let i=0;i<9;i++){let y=gy+30+i*i*6;c.fillStyle='rgba(140,200,255,.07)';c.fillRect(0,y,W,4+i)}}
function car(x,y,s,d){c.save();c.translate(x,y);c.scale(s*d,s);let g=c.createLinearGradient(-190,0,-55,0);g.addColorStop(0,'rgba(90,230,255,0)');g.addColorStop(1,'rgba(90,230,255,.8)');c.fillStyle=g;c.fillRect(-190,-3,135,8);P('M-60 8 C-55 -10 -30 -12 -18 -14 C0 -34 35 -32 48 -10 C66 -8 72 2 66 10 Z','#cfd6e6');P('M-8 -14 C4 -27 28 -26 38 -11 Z','#1f3b5c');c.fillStyle='#5fe9ff';c.fillRect(-45,10,95,5);c.restore()}
function limb(p,w,a='#f2f5fb',b='#a9b3c7'){c.lineCap=c.lineJoin='round';let q=(s,v)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=s;c.lineWidth=v;c.stroke()};q('#1b1e2b',w+7);q(b,w);c.save();c.translate(-w*.12,-w*.08);q(a,w*.6);c.restore();C(p[1][0],p[1][1],w*.42,'#232736','#5fe9ff',3)}
// robot: pies en y=0, altura ~600
function robot(x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);let w=o.walk?Math.sin(t*5):0,br=Math.sin(t*2.2)*3,e=o.eye||'#5fe9ff';
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,4,130,16,0,0,7);c.fill();
 c.translate(0,-Math.abs(w)*8);
 let leg=(sx,k)=>{limb([[sx,-265],[sx+k*30+6,-140],[sx+k*62-4,-22]],42);P(`M${sx+k*62-34} 0 q0 -34 32 -34 q46 2 50 34 Z`,'#262a3a','#5b6480',3)};
 let arm=(sx,k,d)=>{let ex=sx+(d<0?-24:24)+k*20,hx=sx+k*55+(d<0?-14:14);let pts=o.arm&&d>0?o.arm(sx):[[sx,-455],[ex,-350],[hx,-252]];limb(pts,32);let h=pts[2];C(h[0],h[1],19,'#262a3a','#aab3c8',3);return h};
 arm(-88,-w,-1);leg(-36,w);leg(36,-w);
 P('M-52 -300 L52 -300 L44 -248 Q0 -232 -44 -248 Z','#2a2e3f','#5b6480',3);
 c.translate(0,br);P('M-98 -480 Q-60 -512 0 -512 Q60 -512 98 -480 L74 -330 Q0 -300 -74 -330 Z',G(-98,0,98,0,'#ffffff','#e3e8f3','#97a1b8'),'#4a5269',3);P('M-66 -362 Q0 -338 66 -362 L62 -326 Q0 -304 -62 -326 Z','#262a3a');
 c.shadowColor=e;c.shadowBlur=25;C(0,-432,17,e);c.shadowBlur=0;C(0,-432,26,null,'#4a5269',5);
 c.fillStyle='#262a3a';c.fillRect(-20,-535,40,34);c.save();c.translate(0,-590);c.rotate((o.tilt||0)+Math.sin(t*1.3)*.04);
 c.beginPath();c.roundRect(-58,-68,116,132,56);c.fillStyle=G(-58,0,58,0,'#fff','#dfe5f1','#8e98b0');c.fill();c.strokeStyle='#4a5269';c.lineWidth=3;c.stroke();c.beginPath();c.roundRect(-45,-50,90,98,42);c.fillStyle='#11131d';c.fill();
 c.shadowColor=e;c.shadowBlur=20;c.fillStyle=e;let bl=(t%3.1)<.12?.15:1;c.beginPath();c.ellipse(-20,-6,9,15*bl,0,0,7);c.ellipse(20,-6,9,15*bl,0,0,7);c.fill();if(o.smile){c.strokeStyle=e;c.lineWidth=5;c.beginPath();c.arc(0,8,18,.5,2.64);c.stroke()}c.shadowBlur=0;c.restore();c.translate(0,-br);
 let h=arm(88,w,1);if(o.bag){let bx=h[0],by=h[1]+20;P(`M${bx-22} ${by} q0 -24 22 -24 q22 0 22 24`,null,'#161821',8);c.beginPath();c.roundRect(bx-68,by,136,92,12);c.fillStyle=G(0,by,0,by+92,'#8a5434','#4d2c1d');c.fill();c.fillStyle='#ffcf1f';c.fillRect(bx-12,by+30,24,18);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(bx-68,by+36,136,5)}
 c.restore()}
// persona genérica
function man(x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);let k=o.col||'#ff7a4d',sk=o.skin||'#d99a6c',up=o.up?Math.sin(t*6)*12:0;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,4,100,14,0,0,7);c.fill();c.lineCap='round';
 L(-30,-230,-34,-20,'#26305a',52);L(30,-230,34,-20,'#26305a',52);P('M-70 0 q0 -30 36 -30 l20 0 0 30Z M14 0 l0 -30 20 0 q36 0 36 30Z','#fff');
 if(o.up){L(-72,-420,-125,-500+up,k,36);L(72,-420,125,-500-up,k,36);C(-130,-520+up,20,sk);C(130,-520-up,20,sk)}else{L(-74,-420,-100,-265,k,36);L(74,-420,100,-265,k,36);C(-102,-245,20,sk);C(102,-245,20,sk)}
 c.beginPath();c.roundRect(-82,-456,164,240,46);c.fillStyle=k;c.fill();c.fillStyle=sk;c.fillRect(-20,-485,40,45);C(0,-535,58,sk);P('M-62 -535 C-74 -625 74 -630 62 -535 C46 -572 -10 -580 -62 -535Z',o.hair||'#2b1a17');C(-20,-530,6,'#22151a');C(20,-530,6,'#22151a');c.strokeStyle='#22151a';c.lineWidth=5;c.beginPath();c.arc(0,-514,18,.4,2.74);c.stroke();c.restore()}
function coin(x,y,r,a=0,al=1){c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(Math.max(.12,Math.abs(Math.cos(a))),1);C(0,0,r,'#b98100');C(0,-r*.06,r*.94,G(0,-r,0,r,'#ffe884','#f2b01e'));C(0,-r*.06,r*.72,null,'#c98d08',r*.07);c.fillStyle='#a87200';c.font=`900 ${r*1.15}px F`;c.textAlign='center';c.fillText('$',0,r*.34);c.restore()}
function card(x,y,w,h,col='rgba(255,255,255,.14)'){c.beginPath();c.roundRect(x,y,w,h,34);c.fillStyle='rgba(12,9,28,.78)';c.fill();c.strokeStyle=col;c.lineWidth=5;c.stroke()}
function txt(s,x,y,z,col='#fff',al='center',w=900){c.font=`${w} ${z}px F`;c.textAlign=al;c.fillStyle=col;c.fillText(s,x,y)}
const pop=(u,x,y,f)=>{if(u<0)return;let e=back(u/.35);c.save();c.translate(x,y);c.scale(e,e);f();c.restore()};
const cap=(u,d,a,b,k=.5,y=1580)=>{let m=d*k;if(u<m)box(a,u-.55,y,-.02,56);else box(b,u-m,y,.02,56)};
const src=s=>{c.globalAlpha=.75;txt(s,W/2,1745,32,'#fff','center',800);c.globalAlpha=1};
function scroll(u,y,lines,ref,z=60){if(u<0)return;let e=E(u/.7),h=lines.length*z*1.28+150,w=900;c.save();c.translate(W/2,y);c.shadowColor='rgba(255,207,110,.55)';c.shadowBlur=60;c.fillStyle=G(-w/2,0,w/2,0,'#d9b777','#f8e8bf','#fdf2d2','#f8e8bf','#d2ad6b');c.fillRect(-w/2+20,-h/2*e,w-40,h*e);c.shadowBlur=0;c.save();c.beginPath();c.rect(-w/2,-h/2*e,w,h*e);c.clip();
 lines.forEach((l,i)=>{c.globalAlpha=cl((u-.5-i*.28)/.35);let k='#2b1710';if(l[0]=='*'){l=l.slice(1);k='#c3201a'}c.font=`900 ${z}px F`;let m=c.measureText(l).width;c.save();c.translate(0,-h/2+45+z+i*z*1.28);if(m>800)c.scale(800/m,1);txt(l,0,0,z,k);c.restore()});c.globalAlpha=cl((u-1.2)/.4);txt(ref,0,h/2-32,44,'#8a5a1c');c.globalAlpha=1;c.restore();
 for(let s of[-1,1]){c.save();c.translate(0,s*h/2*e);c.fillStyle=G(0,-24,0,24,'#f3d79a','#b98642','#7a4f20');c.beginPath();c.roundRect(-w/2,-24,w,48,24);c.fill();for(let q of[-1,1]){c.fillStyle='#5b3315';c.beginPath();c.roundRect(q*(w/2+8)-22,-17,44,34,10);c.fill()}c.restore()}c.restore()}
function rays(x,y,t,a,col='255,225,150'){c.save();c.translate(x,y);c.globalCompositeOperation='lighter';for(let i=0;i<14;i++){c.save();c.rotate(i*.4488+t*.08);let g=c.createLinearGradient(0,0,0,-1200);g.addColorStop(0,`rgba(${col},${a*(.7+.3*Math.sin(t*2+i))})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1200);c.lineTo(90,-1200);c.fill();c.restore()}c.restore()}
function bolt(t,u,at){let v=u-at;if(v<0||v>.45)return;c.globalAlpha=1-v/.45;c.fillStyle='rgba(255,200,200,.3)';c.fillRect(0,0,W,H);let x=200+at*137%700,y=560;for(let i=0;i<9;i++){let X=x+(rnd(i+at*9)-.5)*150,Y=y+80;L(x,y,X,Y,'#fff',9-i*.7);x=X;y=Y}c.globalAlpha=1}
function crowd(y,t,n=11){for(let i=0;i<n;i++){let x=(i+.5)*W/n,z=y+Math.sin(i*2.3)*18;c.fillStyle='#0c0818';C(x,z-105,30,'#0c0818');c.beginPath();c.roundRect(x-44,z-72,88,190,38);c.fill()}}
let PH=[],SI=0;const at=k=>PH[SI][k][0];
function capt(u){let ph=PH[SI];if(!ph)return;for(let k=ph.length-1;k>=0;k--){let [s,l,x]=ph[k];if(u<s-.05)continue;if(u>s+l+.55&&!(SI==PH.length-1&&k==ph.length-1&&u<s+l+9))return;
 let w=x.split(' '),g=[[]];for(let q of w){let c0=g.at(-1);if(c0.join(' ').length+q.length>19&&c0.length)g.push([q]);else c0.push(q)}if(g.length>1&&g.at(-1).join(' ').length<6){let e=g.pop();g.at(-1).push(...e)}
 let pr=[];for(let i=0;i<g.length;i+=2)pr.push(g.slice(i,i+2));let tot=x.length,acc=0,v=(u-s)/l*tot;for(let i=0;i<pr.length;i++){let n=pr[i].flat().join(' ').length+1;if(v<acc+n||i==pr.length-1){let st=s+acc/tot*l,ls=pr[i];subs(ls,u-st,v-acc);return}acc+=n}}}
function subs(ls,u,v){const z=60,y=1590;c.save();c.translate(W/2,y);let e=mix(.86,1,back(u/.18));c.scale(e,e);c.font=`900 ${z}px F`;let w=Math.max(...ls.map(l=>c.measureText(l.join(' ')).width))+84,h=ls.length*76+42;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.roundRect(-w/2+5,-h/2+11,w,h,22);c.fill();c.fillStyle='#b98d00';c.beginPath();c.roundRect(-w/2,-h/2+7,w,h,22);c.fill();c.fillStyle='#ffcf1f';c.beginPath();c.roundRect(-w/2,-h/2,w,h,22);c.fill();let n=0;ls.forEach((l,i)=>{let x=-c.measureText(l.join(' ')).width/2;for(let q of l){let on=v>=n-.5&&v<n+q.length+.5;c.textAlign='left';c.fillStyle=on?'#c8141b':'#17121f';c.fillText(q,x,-h/2+74+i*76);x+=c.measureText(q+' ').width;n+=q.length+1}});c.restore()}
function night(t,o={}){c.fillStyle=o.red?G(0,200,0,1450,'#12081c','#3d1230','#8e2531'):o.dawn?G(0,200,0,1450,'#1b1236','#5a2a6e','#e0584a','#ffb057'):G(0,200,0,1450,'#0d0b26','#1c1f55','#3a4a96','#7b7fc0');c.fillRect(0,0,W,H);for(let i=0;i<110;i++){c.globalAlpha=.25+.65*Math.abs(Math.sin(t*1.3+i));C(rnd(i)*W,rnd(i+99)*1050,1+rnd(i+7)*2.4,'#fff')}c.globalAlpha=1}
function star(x,y,s,t){c.save();c.translate(x,y);c.globalCompositeOperation='lighter';let g=c.createRadialGradient(0,0,2,0,0,230*s);g.addColorStop(0,'rgba(255,245,200,.95)');g.addColorStop(.25,'rgba(255,220,130,.35)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(-240*s,-240*s,480*s,480*s);c.scale(s*(1+.07*Math.sin(t*4)),s*(1+.07*Math.sin(t*4)));P('M0 -190 L13 -13 L105 0 L13 13 L0 430 L-13 13 L-105 0 L-13 -13Z','rgba(255,245,205,.95)');c.rotate(.785);P('M0 -62 L9 -9 L62 0 L9 9 L0 62 L-9 9 L-62 0 L-9 -9Z','#fff');c.restore()}
function dune(y,a,col,s,dx=0){c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=18)c.lineTo(x,y-a*(.5+.5*Math.sin((x+dx)/210+s))-a*.3*Math.sin((x+dx)/93+s*2));c.lineTo(W,H);c.fill()}
function town(x,y,s,col,lit=1,wall=0){c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<9;i++){let w=70+rnd(i+3)*50,h=80+rnd(i+11)*130,X=i*66-290;c.fillStyle=col[i%col.length];c.fillRect(X,-h,w,h);if(rnd(i+20)>.55){c.beginPath();c.arc(X+w/2,-h,w*.36,3.1416,0);c.fill()}else{c.fillRect(X-4,-h-9,w+8,11)}if(lit){c.fillStyle='rgba(255,205,110,.95)';c.beginPath();c.roundRect(X+w*.4,-h*.62,15,26,[8,8,0,0]);c.fill()}}
 if(wall){c.fillStyle=col[0];c.fillRect(-345,-62,730,62);for(let i=0;i<19;i++)c.fillRect(-345+i*39,-82,24,22);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.roundRect(-10,-58,56,58,[28,28,0,0]);c.fill()}c.restore()}
// figura con túnica; base en y=0, alto ~480
function robe(x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);let k=o.col||'#7a4bb0',k2=o.col2||'#fff',sk=o.skin||'#c98d62',b=Math.sin(t*2+x)*3;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,4,125,16,0,0,7);c.fill();
 let H0=o.kneel?-150:o.sit?-110:0;c.save();if(o.kneel){P('M-95 0 Q-120 -120 -40 -190 L70 -190 Q130 -90 150 0Z',k)}else if(o.sit){c.fillStyle='#6b4630';c.beginPath();c.roundRect(-110,-105,210,105,12);c.fill();P('M-85 -100 Q-90 -230 -50 -260 L60 -260 Q90 -160 145 -120 L150 0 L70 0 L60 -90 Z',k)}
 c.translate(0,-H0*(o.kneel?1.15:.9)-0+b*.5);if(!(o.kneel||o.sit))P('M-60 -345 Q-105 -160 -112 0 L112 0 Q105 -160 60 -345 Z',G(-110,0,110,0,k,k),'rgba(0,0,0,.25)',3);
 else P('M-62 -345 Q-90 -260 -86 -180 L86 -180 Q90 -260 62 -345Z',k);
 P('M-22 -350 L22 -350 L30 '+(o.kneel||o.sit?-185:-4)+' L-30 '+(o.kneel||o.sit?-185:-4)+'Z',k2);
 if(!(o.kneel||o.sit)){c.fillStyle=o.belt||'#d9a441';c.fillRect(-84,-205,168,18)}
 let arm=(sx,hx,hy)=>{L(sx,-325,hx,hy,k,40);C(hx,hy,19,sk)};
 if(o.kneel){arm(40,105,-300);arm(-30,80,-280)}else if(o.point){arm(-55,-75,-190);arm(55,165,-395)}else if(o.up){arm(-55,-125,-450+b*3);arm(55,125,-450-b*3)}else if(o.shrug){arm(-55,-130,-265+b*2);arm(55,130,-265+b*2)}else{arm(-55,-50,-215);arm(55,50,-215)}
 if(o.scroll){c.fillStyle='#f4e2b4';c.beginPath();c.roundRect(-62,-262,124,74,6);c.fill();c.fillStyle='#a8713a';c.fillRect(-72,-268,14,86);c.fillRect(58,-268,14,86);for(let i=0;i<4;i++){c.fillStyle='#9b7b4c';c.fillRect(-46,-248+i*14,i%2?70:92,4)}}
 if(o.gift){let gy=o.kneel?-318:-235,gx=o.kneel?100:0;c.fillStyle='#ffcf1f';c.beginPath();c.roundRect(gx-32,gy-26,64,48,8);c.fill();c.fillStyle='#e0304a';c.fillRect(gx-32,gy-8,64,9)}
 if(o.phone){c.fillStyle='#11131d';c.beginPath();c.roundRect(-34,-262,68,108,12);c.fill();c.fillStyle='#8fe3ff';c.beginPath();c.roundRect(-27,-253,54,90,7);c.fill()}
 c.fillStyle=sk;c.fillRect(-16,-372,32,30);if(o.veil)P('M-66 -400 Q-68 -478 0 -482 Q68 -478 66 -400 L78 -318 Q50 -340 48 -400 L-48 -400 Q-50 -340 -78 -318Z',o.veil);C(0,-412,49,sk);if(o.veil)P('M-52 -418 Q-50 -480 0 -482 Q50 -480 52 -418 Q0 -452 -52 -418Z',o.veil);
 if(o.hair)P('M-52 -412 C-62 -488 62 -492 52 -412 C40 -442 -8 -450 -52 -412Z',o.hair);
 if(o.beard)P('M-47 -404 Q-46 -330 0 -326 Q46 -330 47 -404 Q24 -384 0 -388 Q-24 -384 -47 -404Z',o.beard);
 if(o.crown){P('M-52 -440 L-60 -505 L-28 -474 L0 -520 L28 -474 L60 -505 L52 -440Z','#ffcf1f','#c98d08',4);C(0,-460,7,'#e0304a')}if(o.turban){P('M-58 -430 Q-66 -500 0 -506 Q66 -500 58 -430 Q0 -462 -58 -430Z',o.turban);C(0,-468,9,'#ffcf1f')}
 let bl=(t+x*.01)%3.3<.12;C(-17,-414,5.5,bl?sk:'#1e1216');C(17,-414,5.5,bl?sk:'#1e1216');c.strokeStyle='#5a2a20';c.lineWidth=4;c.beginPath();if(o.sad)c.arc(0,-380,10,3.6,5.8);else c.arc(0,-398,12,.5,2.6);c.stroke();c.restore();c.restore()}
function camel(x,y,s,t,o){c.save();c.translate(x,y+Math.abs(Math.sin(t*3.5))*-6);c.scale(s,s);c.rotate(Math.sin(t*3.5)*.015);let k='#c08a52',k2='#99683a';[[-95,0],[-60,1.6],[75,3.1],[108,4.7]].forEach(([a,p],i)=>{let q=Math.sin(t*3.5+p)*26;L(a,-150,a+q*.4,-75,i%2?k2:k,24);L(a+q*.4,-75,a+q,-8,i%2?k2:k,16);L(a+q,-4,a+q+12,-4,'#5b3a1e',14)});
 P('M-130 -170 C-140 -240 -70 -255 -45 -262 C-20 -330 30 -330 50 -262 C90 -255 130 -240 135 -200 C170 -190 175 -290 205 -330 C225 -355 285 -350 292 -325 C290 -300 250 -300 238 -292 C225 -230 200 -130 130 -130 C60 -105 -110 -110 -130 -170Z',G(0,-340,0,-110,'#dba368','#b07a44'));C(228,-328,5,'#1e1216');P('M212 -345 l-6 -20 16 14Z',k2);L(-130,-205,-155,-140,k2,9);P('M-62 -262 Q0 -345 62 -262 L70 -165 L-66 -165Z',o.cl||'#b0263c');for(let i=0;i<7;i++)C(-60+i*20,-165,7,'#ffcf1f');c.restore();
 robe(x+2*s,y-225*s+Math.abs(Math.sin(t*3.5))*-6,s*.62,t,o)}
function ref(s){c.globalAlpha=.85;txt(s,W/2,1762,36,'#fff','center',800);c.globalAlpha=1}
const SCH=[{col:'#3f5f8f',col2:'#e8ecf5',veil:'#eef1f8',beard:'#6d6a70'},{col:'#5b6d4a',col2:'#efe8d2',veil:'#e9dfc3',beard:'#3b2a22',skin:'#b97d54'},{col:'#7c4a3a',col2:'#efe3d2',veil:'#f3ead8',beard:'#a7a3a3',skin:'#d6a076'}];
const MAG=[{col:'#7a2fb0',col2:'#ffd77a',turban:'#e0304a',beard:'#2b1a17',gift:1,skin:'#8d5a3b'},{col:'#0f8f8a',col2:'#f7e9c0',crown:1,beard:'#8b8890',gift:1},{col:'#c2551c',col2:'#ffe3a1',turban:'#2f6fd0',gift:1,skin:'#c98d62',beard:'#3b2a22'}];
const JC=['#3a3566','#4a4379','#2f2b57'];
// --- Naciones, Babilonia y juicio ---
const LZ=document.createElement('canvas');LZ.width=760;LZ.height=400;{const q=LZ.getContext('2d');for(let i=0;i<13;i++){q.fillStyle=i%2?'#f5f5f5':'#c8283c';q.fillRect(0,i*400/13,760,400/13+1)}q.fillStyle='#26336e';q.fillRect(0,0,304,400*7/13);q.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){const x=(r%2?50.7:25.3)+k*50.7,y=21.5+r*21.5;q.beginPath();for(let a=0;a<10;a++){const R=a%2?4:10,g=a*.6283-1.5708;q.lineTo(x+R*Math.cos(g),y+R*Math.sin(g))}q.fill()}}
// bandera de EE. UU.; x,y = esquina superior izquierda, w = ancho
function bandera(x,y,w,t,amp=1){const h=w*400/760,n=95;for(let i=0;i<n;i++){const k=i/n,o=Math.sin(k*7-t*4)*16*k*amp*w/600;c.drawImage(LZ,i*8,0,8,400,x+k*w,y+o,w/n+1,h);c.fillStyle=`rgba(${Math.cos(k*7-t*4)>0?'255,255,255':'0,0,0'},${Math.abs(Math.cos(k*7-t*4))*.16*k})`;c.fillRect(x+k*w,y+o,w/n+1,h)}}
// capitolio; base en y=0, ancho ~700, alto ~520
function capitolio(x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);const a=o.a||'#f4f1ea',b=o.b||'#b9b6c6',v=o.v||'#3c4a78';
 for(const q of[-1,1]){c.fillStyle=G(0,-190,0,0,a,b);c.fillRect(q*245-110,-170,220,170);c.fillStyle=a;c.fillRect(q*245-120,-186,240,20);for(let i=0;i<6;i++){c.fillStyle=v;c.fillRect(q*245-92+i*34,-140,16,48);c.fillRect(q*245-92+i*34,-68,16,42)}}
 c.fillStyle=G(0,-220,0,0,a,b);c.fillRect(-140,-205,280,205);P('M-160 -205 L0 -272 L160 -205Z',a,b,4);for(let i=0;i<7;i++){c.fillStyle=v;c.fillRect(-122+i*37,-188,20,188);c.fillStyle='#fff';c.fillRect(-133+i*37+31,-192,11,192)}
 c.fillStyle=G(-90,0,90,0,b,a,b);c.fillRect(-92,-335,184,85);for(let i=0;i<8;i++){c.fillStyle=v;c.fillRect(-80+i*21,-325,10,62)}c.fillStyle=a;c.fillRect(-102,-347,204,14);
 P('M-86 -347 C-86 -440 -40 -468 0 -470 C40 -468 86 -440 86 -347Z',G(-86,0,86,0,b,'#fffdf6',b));for(let i=-2;i<3;i++){c.strokeStyle='rgba(90,90,120,.35)';c.lineWidth=3;c.beginPath();c.moveTo(i*34,-347);c.quadraticCurveTo(i*32,-430,i*8,-468);c.stroke()}
 c.fillStyle=a;c.fillRect(-16,-500,32,34);P('M-20 -500 Q0 -522 20 -500Z',b);c.fillRect(-4,-545,8,40);c.fillStyle=b;for(let i=0;i<4;i++){c.fillStyle=i%2?a:b;c.fillRect(-160-i*16,i*10,320+i*32,11)}c.restore()}
// zigurat y murallas de Babilonia; base en y=0
function babilonia(x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);const k=o.k||['#c78a4a','#a86c36','#7c4a26'];for(let i=0;i<6;i++){const w=560-i*88,Y=-i*78;c.fillStyle=G(-w/2,0,w/2,0,k[0],k[1]);c.fillRect(-w/2,Y-78,w,78);c.fillStyle=k[2];for(let j=0;j<w/34-1;j++)c.fillRect(-w/2+10+j*34,Y-62,12,62);c.fillStyle=k[0];c.fillRect(-w/2-6,Y-84,w+12,12)}c.fillStyle='#2f5fa8';c.fillRect(-46,-540,92,72);c.fillStyle='#ffcf1f';c.fillRect(-54,-548,108,12);P('M-40 0 L-22 -468 L22 -468 L40 0Z',k[0],k[2],4);for(let i=0;i<22;i++){c.fillStyle=k[2];c.fillRect(-38+i*.8,-20-i*21,76-i*1.6,4)}
 for(const q of[-1,1]){c.save();c.translate(q*400,0);c.fillStyle=G(0,-300,0,0,o.w||'#2f6fb8',o.w2||'#1d3f78');c.fillRect(-85,-260,170,260);for(let i=0;i<5;i++)c.fillRect(-85+i*37,-288,22,30);c.fillStyle='#ffcf1f';c.fillRect(-85,-236,170,9);c.fillRect(-85,-120,170,7);for(let r=0;r<2;r++)for(let i=0;i<3;i++){c.fillStyle='#e9c46a';c.beginPath();c.ellipse(-50+i*50,-178+r*106,15,9,0,0,7);c.fill();c.fillRect(-62+i*50,-176+r*106,5,17);c.fillRect(-42+i*50,-176+r*106,5,17)}c.restore()}c.restore()}
// balanza; base en y=0, alto ~620; incl>0 baja la derecha; izq/der dibujan sobre cada platillo
function balanza(x,y,s,incl,izq,der){c.save();c.translate(x,y);c.scale(s,s);const o=G(-60,0,60,0,'#a86c00','#ffe58a','#c98d08');P('M-130 0 L130 0 L95 -34 L-95 -34Z','#c98d08','#7a5200',4);c.fillStyle=o;c.fillRect(-15,-600,30,570);C(0,-600,30,'#ffd84d','#7a5200',5);const a=incl,R=290;for(const q of[-1,1]){const X=q*R*Math.cos(a),Y=-600+q*R*Math.sin(a);L(X,Y,X-95,Y+270,'#e9c46a',4);L(X,Y,X+95,Y+270,'#e9c46a',4);L(X,Y,X,Y+270,'rgba(233,196,106,.5)',3);c.save();c.translate(X,Y+270);const f=q<0?izq:der;if(f)f();P('M-125 0 L125 0 Q95 62 0 62 Q-95 62 -125 0Z',G(0,0,0,62,'#ffe58a','#a86c00'),'#7a5200',4);c.restore()}c.save();c.translate(0,-600);c.rotate(a);P(`M-${R+12} -9 Q0 -40 ${R+12} -9 L${R+12} 9 Q0 -8 -${R+12} 9Z`,'#ffd84d','#7a5200',4);c.restore();C(0,-600,13,'#7a5200');c.restore()}
// Biblia abierta con luz
function biblia(x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.save();c.globalCompositeOperation='lighter';P('M-300 -40 L300 -40 L460 -620 L-460 -620Z',G(0,-40,0,-620,'rgba(255,225,140,.6)','rgba(255,225,140,0)'));c.restore();P('M-345 20 Q-180 -45 0 22 Q180 -45 345 20 L345 62 Q180 0 0 66 Q-180 0 -345 62Z','#5b1f24','#35101a',5);for(const q of[-1,1]){c.save();c.scale(q,1);P('M0 20 Q160 -52 325 6 L285 -110 Q140 -150 0 -84Z',G(0,0,325,0,'#e2cfa0','#fff6dc'),'#a98a55',3);for(let i=0;i<6;i++){c.strokeStyle='rgba(90,60,30,.5)';c.lineWidth=5;c.beginPath();c.moveTo(24,-66+i*13);c.quadraticCurveTo(140,-128+i*16,270-(i%2)*30,-94+i*15);c.stroke()}c.restore()}c.restore();for(let i=0;i<18;i++){const l=(t*.35+rnd(i))%1;c.globalAlpha=(1-l)*Math.min(1,l*6);C(x+(rnd(i+9)-.5)*600*s,y-60*s-l*560*s,3+rnd(i)*5,'#ffe9a0')}c.globalAlpha=1}
// mano que escribe; la punta del dedo queda en 0,0
function mano(x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.shadowColor='#fff3c4';c.shadowBlur=60;const k=G(0,0,200,260,'#fff6dc','#e6b98a');P('M-6 2 Q-16 -10 0 -18 L92 38 Q132 30 168 62 L262 178 L196 262 L96 178 Q60 160 66 118 L74 78Z',k,'#b9835a',4);c.shadowBlur=0;for(let i=0;i<3;i++)P(`M${76+i*10} ${92+i*24} q-34 -2 -30 20 q8 18 44 10`,'#f7dcb8','#b9835a',4);P('M196 262 L262 178 L420 330 L340 430Z',G(200,200,400,400,'#fff','#cfc4ee'),'#8d80b8',4);c.restore()}
// soldados en silueta con lanzas y antorchas; pies en y+60
function ejercito(y,t,n=10){for(let i=0;i<n;i++){const x=(i+.5)*W/n,b=Math.abs(Math.sin(t*4+i))*8,z=y-b+(i%2)*22,k='#0c0616';L(x+34,z+50,x+34,z-250,k,8);if(i%3){P(`M${x+20} ${z-246} L${x+34} ${z-300} L${x+48} ${z-246}Z`,'#8d95a6')}else{const f=Math.sin(t*11+i)*8;P(`M${x+14} ${z-244} Q${x+12} ${z-290} ${x+34+f} ${z-335} Q${x+58} ${z-290} ${x+54} ${z-244}Z`,'#ff8a1e');P(`M${x+24} ${z-244} Q${x+24} ${z-272} ${x+34+f*.5} ${z-296} Q${x+46} ${z-272} ${x+44} ${z-244}Z`,'#ffe9a0')}C(x,z-125,30,k);P(`M${x-34} ${z-128} Q${x} ${z-190} ${x+34} ${z-128}Z`,'#2a1a3c');c.fillStyle=k;c.beginPath();c.roundRect(x-42,z-94,84,160,30);c.fill();C(x-16,z-30,34,'#3a1c3a','#8a5a2a',5)}}
// --- Engaño y discernimiento ---
// encapuchado sin rostro; base en y=0, alto ~560; o.ojos color, o.claro = disfraz: manto turquesa con máscara.
// Usar o.claro siempre con o.mascara; al caer la máscara, dibujar la versión oscura. Evitar capucha blanca (KKK) y ropa de clero.
function encapuchado(x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);const k=o.claro?'#2bb3ad':'#1a1026',k2=o.claro?'#12666e':'#0a0612',b=Math.sin(t*1.6)*4;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,4,190,20,0,0,7);c.fill();c.translate(0,b*.4);P('M-88 -400 Q-150 -200 -178 0 L178 0 Q150 -200 88 -400Z',G(-180,0,180,0,k2,k,k2),o.claro?'#0b4a52':'#3a2550',4);if(o.abre)for(const q of[-1,1]){P(`M${q*70} -390 Q${q*190} -360 ${q*250} -${300-b} L${q*225} -${225-b} Q${q*150} -260 ${q*84} -240Z`,G(0,-390,0,-220,k,k2),o.claro?'#0b4a52':'#3a2550',4);C(q*246,-262+b,22,o.claro?'#e6b98a':'#6d5a80')}if(o.claro){P('M-92 -396 Q0 -340 92 -396 L74 -352 Q0 -300 -74 -352Z','#ffe9a0','#a8641c',4);for(let i=0;i<9;i++){const a=3.35+i*.3425;C(Math.cos(a)*74,-468+Math.sin(a)*74,30,'#3a2118')}C(0,-456,72,'#3a2118')}else{P('M-108 -385 C-122 -520 -58 -585 0 -590 C58 -585 122 -520 108 -385 Q0 -330 -108 -385Z',G(-108,0,108,0,k2,k,k2),o.claro?'#0b4a52':'#3a2550',4);c.fillStyle='#050308';c.beginPath();c.ellipse(0,-452,66,84,0,0,7);c.fill();}if(o.mascara)mascara(0,-452,.62*o.mascara);else{const e=o.ojos||r0;c.shadowColor=e;c.shadowBlur=28;c.fillStyle=e;for(const q of[-1,1])P(`M${q*12} -448 L${q*44} -470 L${q*40} -446Z`,e);c.shadowBlur=0}c.restore()}
// máscara blanca sonriente
function mascara(x,y,s,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);P('M-100 -90 Q0 -140 100 -90 Q112 40 0 130 Q-112 40 -100 -90Z',G(-100,0,100,0,'#fff','#fdf6e6','#cfc4b0'),'#b9a98a',4);for(const q of[-1,1])P(`M${q*22} -24 Q${q*48} -58 ${q*74} -24 Q${q*48} -40 ${q*22} -24Z`,'#1a1026');P('M-48 38 Q0 96 48 38 Q0 66 -48 38Z','#c3303f');for(const q of[-1,1]){c.globalAlpha=.35;C(q*62,22,18,'#ff8a8a')}c.restore()}
// oveja; base en y=0; o.lobo = lobo disfrazado
function oveja(x,y,s,t,o={}){c.save();c.translate(x,y-Math.abs(Math.sin(t*2+x))*5);c.scale(s*(o.flip?-1:1),s);const L0=o.lobo?'#3b3a48':'#4a3b3b';for(const X of[-62,-32,36,64])L(X,-60,X,-4,L0,17);if(o.lobo)P('M-108 -112 Q-190 -120 -204 -40 Q-160 -62 -100 -78Z','#4a4959','#2a2938',4);const f=o.lobo?'#ece6da':'#fff';for(const[a,b,r]of[[-70,-110,52],[-20,-140,58],[40,-132,56],[72,-100,46],[0,-90,64],[-50,-80,46],[45,-78,46]])C(a,b,r,f);for(const[a,b]of[[-50,-120],[0,-150],[30,-100],[-20,-90]]){c.strokeStyle='rgba(120,110,130,.35)';c.lineWidth=5;c.beginPath();c.arc(a,b,16,.3,3.6);c.stroke()}
 if(o.lobo){P('M80 -150 L96 -232 L126 -178 L152 -236 L166 -160 L236 -112 Q236 -92 206 -88 L150 -78 Q92 -84 80 -150Z','#4a4959','#2a2938',4);P('M168 -92 L230 -100 L222 -84 L214 -94 L206 -80 L198 -92 L188 -78 L180 -91Z','#fff');C(236,-114,9,'#15131d');c.shadowColor=r0;c.shadowBlur=22;P('M136 -146 L168 -136 L142 -130Z',r0);c.shadowBlur=0;for(const[a,b,r]of[[92,-180,24],[112,-200,22],[136,-196,20]])C(a,b,r,f)}
 else{c.fillStyle='#4a3b3b';c.beginPath();c.ellipse(116,-140,34,44,-.3,0,7);c.fill();c.beginPath();c.ellipse(84,-160,24,11,.5,0,7);c.fill();C(100,-178,24,'#fff');C(122,-150,6,'#fff');C(124,-150,3.5,'#111')}c.restore()}
// iglesia sencilla; base en y=0, alto ~560
function iglesia(x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);const a=o.a||'#f4efe6',b=o.b||'#c2b7c9';c.fillStyle=G(-190,0,190,0,a,b);c.fillRect(-190,-230,380,230);P('M-220 -225 L0 -345 L220 -225Z','#7a3b4a');c.fillStyle=G(-60,0,60,0,a,b);c.fillRect(-58,-400,116,180);P('M-74 -395 L0 -500 L74 -395Z','#7a3b4a');c.fillStyle='#fff6dc';c.fillRect(-5,-570,10,75);c.fillRect(-25,-548,50,10);const v=o.v||'#ffd77a';c.fillStyle=v;for(const q of[-130,130]){c.beginPath();c.roundRect(q-24,-170,48,92,[24,24,0,0]);c.fill()}C(0,-330,24,v);c.fillStyle='#5b3620';c.beginPath();c.roundRect(-42,-125,84,125,[42,42,0,0]);c.fill();c.restore()}
// cruz luminosa; centro del cruce en x,y
function cruz(x,y,s,al=1){c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(s,s);c.shadowColor='#ffe9b0';c.shadowBlur=70;c.fillStyle='#fff6dc';c.fillRect(-25,-135,50,480);c.fillRect(-165,-25,330,50);c.restore()}
