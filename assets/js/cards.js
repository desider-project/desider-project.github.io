(()=>{const list=document.querySelector('.repos .list'),TAU=Math.PI*2,W=TAU/30,
wide=matchMedia('(min-width: 961px)'),still=matchMedia('(prefers-reduced-motion: reduce)');
const cards=[...list.children].map((el,i)=>{const c={el,i,held:false,h:0,v:0,lag:0,t:i*1.3};
['pointerenter','focus'].forEach(e=>el.addEventListener(e,()=>c.held=true));
['pointerleave','blur'].forEach(e=>el.addEventListener(e,()=>c.held=false));return c;});
let phase=-Math.PI*5/6,time=0,last=0,raf=0,seen=false;
function tick(now){const dt=last?Math.min(now-last,50)/1000:0;last=now;time+=dt;phase+=W*dt;
const rx=(list.clientWidth-244)/2;
for(const c of cards){
// critically damped spring: no jump in speed when starting or stopping
c.v+=(36*((c.held?1:0)-c.h)-12*c.v)*dt;c.h+=c.v*dt;
const h=Math.min(1,Math.max(0,c.h));c.t+=dt*h;
let x=h*4*Math.sin(c.t*1.6),y=-14*h+h*4*Math.cos(c.t*1.6);
if(c.i<2){y+=(1-h)*7*Math.sin(time*.9+c.i*2.4);x+=(1-h)*2*Math.sin(time*.6+c.i*1.7);}
else{c.lag+=W*dt*h;c.lag=((c.lag%TAU)+TAU*1.5)%TAU-TAU/2;
 c.lag*=Math.exp(-dt*.7*(1-h)*(1-h));
 const p=phase+(c.i-2)*TAU/3-c.lag,a=p+.3*Math.sin(2*p);
 x+=rx+Math.min(rx,260)*Math.cos(a);y+=222+165*Math.sin(a)+(1-h)*4*Math.sin(time*1.1+c.i*2);}
c.el.style.transform=`translate3d(${x}px,${y}px,0) scale(${1+.06*h})`;
c.el.style.zIndex=h>.02?5:'';c.el.classList.toggle('up',c.held);}
raf=requestAnimationFrame(tick);}
function update(){const run=seen&&wide.matches&&!still.matches;
if(run&&!raf){last=0;raf=requestAnimationFrame(tick);}
if(!run&&raf){cancelAnimationFrame(raf);raf=0;}
if(!wide.matches)cards.forEach(c=>{c.el.style.transform='';c.el.style.zIndex='';});}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;update();}).observe(list);
wide.addEventListener('change',update);still.addEventListener('change',update);})();
