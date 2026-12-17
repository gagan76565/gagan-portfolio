const stage = document.querySelector('#field-stage');
const canvas = document.querySelector('#field-canvas');
const ctx = canvas?.getContext('2d', {alpha:true});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const forms = [...document.querySelectorAll('[data-field-form]')];
const slider = document.querySelector('#field-energy');
const value = document.querySelector('#field-value');
const status = document.querySelector('#field-status');
const root = document.documentElement;
const palettes = {violet:['#f4f0ff','#baa3ff','#ff79c7','#e6ff69','#735cff'],blue:['#e2f3ff','#61a5ff','#5bfff0','#e6ff69','#336cff'],rose:['#fff0df','#ff9ac6','#ff775f','#ffe974','#d569ff']};
let form='orbit', energy=45, width=0, height=0, frame=0, burst=0, flashUntil=0, lastInput=0, pointer=[0,0], origin=[0,0], shown=false;
const motionOK=()=>!motion.matches&&root.dataset.motion!=='reduce'&&!document.hidden;
const label=()=>form[0].toUpperCase()+form.slice(1);
const say=(text='Ready')=>{status.textContent=label()+' · '+text};
function resize(){
  if(!ctx)return;
  const r=stage.getBoundingClientRect();
  width=r.width;height=r.height;
  if(!width||!height)return;
  const dpr=Math.min(devicePixelRatio||1,1.5,1000/Math.max(width,height));
  canvas.width=Math.ceil(width*dpr);canvas.height=Math.ceil(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0); paint(performance.now(),false);
}
function point(theta, strand, time, force, radius) {
  const v=strand/29, t=theta+v*.14+time*.24;
  const phase=v*Math.PI*2, turn=time*.13;
  if(form==='ribbon'){
    const x=Math.sin(t)*radius*(1.15-v*.24);
    return [x, (Math.sin(t*2+v*2.7+turn)*.45+Math.cos(t+phase)*.18)*radius+force*Math.sin(t)*13];
  }
  if(form==='bloom'){
    const petal=.64+(.24+force*.08)*Math.cos(5*t+turn+v*.85);
    return [Math.cos(t)*radius*petal*(1.22-v*.15),Math.sin(t)*radius*petal*(1.14-v*.36)];
  }
  const r=radius*(.68+v*.26+Math.sin(3*t+phase)*(.10+force*.035));
  const x=Math.cos(t)*r, y=Math.sin(t)*r*(.43+v*.47);
  return [x*Math.cos(phase*.44)-y*Math.sin(phase*.44),x*Math.sin(phase*.44)+y*Math.cos(phase*.44)];
}
function paint(now, animate){
  if(!ctx||!width||!height)return;
  ctx.clearRect(0,0,width,height);
  const p=palettes[root.dataset.palette]||palettes.violet;
  const moving=animate&&now<flashUntil;
  const intensity=energy/100;
  const boost=moving?Math.max(0,(flashUntil-now)/1100):0;
  const f = animate ? 0.13 : 1;
  origin[0]+=(pointer[0]-origin[0])*f;origin[1]+=(pointer[1]-origin[1])*f;
  const x=width/2,y=height/2, radius=Math.min(width*.39,height*.38)*(1+boost*.08);
  ctx.strokeStyle='#9481e733';ctx.lineWidth=1;ctx.beginPath();
  for(let i=20;i<width;i+=24){ctx.moveTo(i,10);ctx.lineTo(i,height-10);}
  for(let i=20;i<height;i+=24){ctx.moveTo(10,i);ctx.lineTo(width-10,i);}ctx.stroke();
  ctx.save();ctx.translate(x+origin[0]*18,y+origin[1]*13);
  const time=animate&&moving?(now-burst)/1000:0;
  for(let n=0;n<30;n++){
    ctx.beginPath();const line=n/29;
    ctx.strokeStyle=p[Math.floor(n/6)];ctx.globalAlpha=.24+line*.48+boost*.15;
    ctx.lineWidth=n%6===0?2.1:.85;
    for(let i=0;i<=112;i++){
      const theta=i*Math.PI*2/112,[a,b]=point(theta,n,time,intensity+boost,radius);
      const bend=radius*.25*intensity;
      const rx=a+Math.sin(theta*2+line*2)*origin[0]*bend, ry=b+Math.cos(theta+line*3)*origin[1]*bend;
      if(i===0)ctx.moveTo(rx,ry);else ctx.lineTo(rx,ry);
    }
    ctx.closePath();ctx.stroke();
  }
  ctx.globalAlpha=.8;
  for(let i=0;i<52;i++){
    const a=i*2.39996323,r=radius*(.15+((i*67)%53)/53);
    const cx=Math.cos(a+time*.2)*r,cy=Math.sin(a+time*.2)*r*.87;
    ctx.fillStyle=p[i%p.length];const n=i%9===0?2:1;
    ctx.fillRect(cx,cy,n,n);
  }
  ctx.restore();
  stage.dataset.painted='true';
}
function tick(now){
  frame=0;
  if(!motionOK()||!shown){paint(now,false);return;}
  const active=now<flashUntil||now-lastInput<490;
  paint(now,active);
  if(active)frame=requestAnimationFrame(tick);
}
function update(animate=false){
  if(!ctx)return;
  if(animate&&shown&&motionOK()){
    burst=performance.now();flashUntil=burst+1050;
    if(!frame)frame=requestAnimationFrame(tick);
  }else paint(performance.now(),false);
}
for(const button of forms)button.addEventListener('click',()=>{
  form=button.dataset.fieldForm;
  for(const b of forms)b.setAttribute('aria-pressed',String(b===button));
  say();update(true);
});
slider.addEventListener('input',()=>{energy=Number(slider.value);value.value=String(energy);update();});
document.querySelector('#field-ignite').addEventListener('click',()=>{say(motionOK()?'Transmission sent':'Still view · motion off');update(true);});
document.querySelector('#field-reset').addEventListener('click',()=>{
  energy=45;slider.value='45';value.value='45';origin=[0,0];pointer=[0,0];flashUntil=0;
  form='orbit';for(const b of forms)b.setAttribute('aria-pressed',String(b.dataset.fieldForm===form));
  say('Reset to defaults');update();
});
stage.addEventListener('pointermove',e=>{
  if(!shown||!motionOK()||!ctx||e.pointerType==='touch'&&!e.isPrimary)return;
  const r=stage.getBoundingClientRect();
  pointer=[2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1];lastInput=performance.now();
  if(!frame)frame=requestAnimationFrame(tick);
},{passive:true});
for(const name of ['pointerleave','pointercancel'])stage.addEventListener(name,()=>{
  pointer=[0,0];lastInput=performance.now();
  if(shown&&motionOK()&&ctx&&!frame)frame=requestAnimationFrame(tick);
},{passive:true});
function refresh(){
  if(!motionOK()){if(frame)cancelAnimationFrame(frame);frame=0;flashUntil=0;origin=[0,0];pointer=[0,0];}
  update();
}
new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-motion','data-palette']});
motion.addEventListener('change',refresh);
document.addEventListener('visibilitychange',refresh);
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([entry])=>{
  shown=entry.isIntersecting;
  if(!shown&&frame){cancelAnimationFrame(frame);frame=0;flashUntil=0;}
  if(shown)update();
}).observe(stage);
if (ctx) stage.closest('.field-console').dataset.ready = 'true';
