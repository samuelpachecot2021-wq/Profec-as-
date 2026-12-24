// Recorre las escenas, pone subtítulos, destello de corte y barra de avance
function draw(t){let i=0;while(i<D.length-1&&t>=X[i+1])i++;let u=t-X[i];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowBlur=0;c.save();SI=i;scenes[i](u,D[i],t);c.restore();c.save();capt(u);c.restore();
 // la licencia de la voz exige avisar que es generada por máquina: no quitar
 if(PH[i]&&(i==0||i==D.length-1))ref('Voz generada con IA');
 
 if(i&&u<.13){c.fillStyle=`rgba(255,255,255,${.75*(1-u/.13)})`;c.fillRect(0,0,W,H)}
 let T=X.at(-1)+D.at(-1);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(0,H-10,W,10);c.fillStyle=r0;c.fillRect(0,H-10,W*t/T,10)}
async function init(o){let d=o.d;PH=o.p||[];D=d;let s=0;X=d.map(v=>(s+=v)-v);await document.fonts.load('900 50px F');await document.fonts.load('800 50px F');return s}
const shot=t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.93)};
