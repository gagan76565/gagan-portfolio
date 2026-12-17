const root=document.documentElement, poster=document.querySelector('#poster'), canvas=document.querySelector('#kinetic-canvas');
const ctx=canvas.getContext('2d');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
const system=matchMedia('(prefers-reduced-motion: reduce)');
const allowed=()=>root.dataset.motion!=='reduce'&&!system.matches&&!document.hidden;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const palettes={violet:['#7845ff','#e84d9a','#deff5c','#ff865e'],blue:['#286dff','#00abae','#d8fa62','#fe804e'],rose:['#e13382','#a847fa','#ffc060','#fe7752']};
const sceneBtns=[...document.querySelectorAll('#scene-select button')], pulse=document.querySelector('#pulse');
let scene='orbit', dpr=1,w=0,h=0,frame=0,last=null,tail=[],sparks=[],waves=[],active=[],hoverArt=null, magnetic=null;
function fit(){if(!ctx)return;dpr=Math.min(1.5,devicePixelRatio||1);w=innerWidth;h=innerHeight;canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
fit();addEventListener('resize',fit,{passive:true});
function resetNode(node){
 if(!node)return;
 for(const prop of ['--px','--py','--dx','--dy','--rx','--ry','--mag-x','--mag-y'])node.style.removeProperty(prop);
 node.classList.remove('kinetic-hover');
}
function stop(){
 if(frame)cancelAnimationFrame(frame);frame=0;last=null;tail=[];sparks=[];waves=[];
 for(const n of [poster,hoverArt,magnetic])resetNode(n);
 hoverArt=magnetic=null;
 for(const a of active)a.cancel();active=[];
 if(ctx)ctx.clearRect(0,0,w,h);
}
function schedule(){if(allowed()&&ctx&&!frame)frame=requestAnimationFrame(draw)}
function dot(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function draw(now){
 frame=0;if(!allowed()){stop();return}
 const colors=palettes[root.dataset.palette]||palettes.violet;
 ctx.clearRect(0,0,w,h);
 tail=tail.filter(p=>now-p.t<430);
 waves=waves.filter(p=>now-p.t<710);
 sparks=sparks.filter(p=>now-p.t<p.life);
 for(let i=1;i<tail.length;i++){
  const a=tail[i-1],b=tail[i];if(b.t-a.t>115)continue;
  const life=1-(now-b.t)/430;
  ctx.globalAlpha=life*.47;ctx.lineWidth=scene==='prism'?1.4+life*4:1+life*2.4;
  ctx.lineCap='round';ctx.strokeStyle=colors[b.c%colors.length];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
 }
 for(const wave of waves){
  const u=(now-wave.t)/710, r=8+u*155;
  ctx.globalAlpha=(1-u)*.59;ctx.strokeStyle=colors[wave.c];ctx.lineWidth=2-u;
  ctx.beginPath();ctx.ellipse(wave.x,wave.y,r,r*(wave.c===1?.56:.86),wave.c*.26,0,7);ctx.stroke();
 }
 for(const p of sparks){
  const s=(now-p.t)/1000,l=1-(now-p.t)/p.life;
  const x=p.x+p.vx*s,y=p.y+p.vy*s+42*s*s;
  ctx.globalAlpha=l*.85;
  if(p.diamond){ctx.save();ctx.translate(x,y);ctx.rotate(s*5);ctx.fillStyle=colors[p.c];ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r);ctx.restore()}
  else dot(x,y,p.r*(.6+l*.4),colors[p.c]);
 }
 ctx.globalAlpha=1;
 if(tail.length||sparks.length||waves.length)schedule();
}
function burst(x,y,count=36){
 if(!allowed()||!ctx)return;
 const t=performance.now();
 waves.push(...[0,1,2].map(c=>({x,y,t,c})));waves=waves.slice(-6);
 for(let i=0;i<count;i++){
  const a=2*Math.PI*i/count+(Math.random()-.5)*.18, v=(40+Math.random()*200)*(scene==='warp'?1.45:1);
  sparks.push({x,y,t,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:450+Math.random()*460,r:2+Math.random()*4,c:i%4,diamond:scene==='prism'||i%3===0});
 }
 sparks=sparks.slice(-120);schedule();
}
function position(node,x,y,turn){
 const r=node.getBoundingClientRect(),nx=clamp((x-r.left)/r.width,0,1),ny=clamp((y-r.top)/r.height,0,1);
 node.style.setProperty('--px',nx*100+'%');node.style.setProperty('--py',ny*100+'%');
 node.style.setProperty('--dx',(nx-.5).toFixed(3));node.style.setProperty('--dy',(ny-.5).toFixed(3));
 if(turn){node.style.setProperty('--rx',( .5-ny)*13+'deg');node.style.setProperty('--ry',(nx-.5)*16+'deg')}
 node.classList.add('kinetic-hover');
}
let pending=null,pointerFrame=0;
function onPointer(){
 pointerFrame=0;if(!pending||!fine.matches||!allowed())return;
 const {clientX:x,clientY:y,target}=pending;pending=null;const t=performance.now();
 const node=target.closest?.('.work-art');
 if(node!==hoverArt){resetNode(hoverArt);hoverArt=node}
 if(poster.contains(target))position(poster,x,y,true);else if(poster.classList.contains('kinetic-hover'))resetNode(poster);
 if(hoverArt)position(hoverArt,x,y,false);
 const button=target.closest?.('.hero .cta,.contact-links a');
 if(button!==magnetic){resetNode(magnetic);magnetic=button}
 if(button){
  const box=button.getBoundingClientRect();
  button.style.setProperty('--mag-x',clamp((x-box.left-box.width/2)*.15,-9,9).toFixed(1)+'px');
  button.style.setProperty('--mag-y',clamp((y-box.top-box.height/2)*.23,-7,7).toFixed(1)+'px');
 }
 const speed=last?Math.hypot(x-last.x,y-last.y):0;
 if(speed>2){tail.push({x,y,t,c:Math.floor(t/110)%4});tail=tail.slice(-30)}
 else if(!tail.length)tail.push({x,y,t,c:0});
 if(speed>16){
  const n=scene==='warp'?3:scene==='prism'?2:1;
  for(let i=0;i<n;i++)sparks.push({x,y,t,vx:(Math.random()-.5)*128,vy:(Math.random()-.68)*145,life:220+Math.random()*355,r:1+Math.random()*3,c:Math.floor(t/90+i)%4,diamond:scene==='prism'});
  sparks=sparks.slice(-120);
 }
 last={x,y};schedule()
}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!fine.matches||!allowed())return;pending=e;if(!pointerFrame)pointerFrame=requestAnimationFrame(onPointer)},{passive:true});
document.documentElement.addEventListener('pointerleave',stop);
addEventListener('blur',stop);addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function speedFrame(node,frames,timing){
 if(!allowed()||!node?.animate)return;
 active=active.filter(a=>a.playState==='running');
 if(active.length>=12)active.shift().cancel();
 active.push(node.animate(frames,timing));
}
function heroPulse(x,y){
 burst(x,y);
 if(!allowed())return;
 speedFrame(poster.querySelector('.rings'),[{scale:'0.68',opacity:.95},{scale:'1.15',opacity:.76},{scale:'1',opacity:.7}],{duration:750,easing:'cubic-bezier(.13,.8,.2,1)'});
 speedFrame(poster.querySelector('.poster-grid'),[{opacity:.88},{opacity:.32}],{duration:620});
}
pulse.addEventListener('click',()=>{const r=poster.getBoundingClientRect();heroPulse(r.left+r.width*.53,r.top+r.height*.48)});
poster.addEventListener('click',e=>{if(e.target===pulse||pulse.contains(e.target))return;if(e.pointerType==='touch'||fine.matches)heroPulse(e.clientX,e.clientY)});
for(const b of sceneBtns)b.addEventListener('click',()=>{
 scene=b.dataset.scene;poster.dataset.scene=scene;
 sceneBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 const r=poster.getBoundingClientRect();
 if(r.top<innerHeight&&r.bottom>0)heroPulse(r.left+r.width*.5,r.top+r.height*.46);
});
for(const a of document.querySelectorAll('.lab-controls button,.palette button')){
 a.addEventListener('click',()=>{
  if(!allowed())return;
  const r=a.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,16);
  const panel=a.closest('.lab-card')?.querySelector('.lab-result');
  if(panel)speedFrame(panel,[{transform:'translateY(7px) scale(.98)',filter:'saturate(1.8)',opacity:.66},{transform:'translateY(0) scale(1)',filter:'saturate(1)',opacity:1}],{duration:400,easing:'cubic-bezier(.16,1,.3,1)'});
 })
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   if(allowed())speedFrame(target,[{translate:'0 30px',scale:'.98',opacity:.3},{translate:'0 0',scale:'1',opacity:1}],{duration:670,easing:'cubic-bezier(.16,1,.3,1)'});
   observer.unobserve(target);
  }
 },{threshold:.12});
 document.querySelectorAll('.work-art').forEach(el=>observer.observe(el))
}
new MutationObserver(()=>{if(!allowed())stop()}).observe(root,{attributes:true,attributeFilter:['data-motion']});
system.addEventListener('change',()=>{if(system.matches)stop()});
