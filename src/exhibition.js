const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const allowMotion = () => !reduced.matches && document.documentElement.dataset.motion !== 'reduce' && !document.hidden;
const running=new Map();
function play(el,frames,options){
  running.get(el)?.cancel();
  if(!allowMotion()||!el?.animate)return;
  const motion=el.animate(frames,options);
  running.set(el,motion);
  const clear=()=>{if(running.get(el)===motion)running.delete(el)};
  motion.onfinish=clear;motion.oncancel=clear;
}
const stop=()=>{if(!allowMotion()){for(const animation of running.values())animation.cancel();running.clear();}};
new MutationObserver(stop).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
reduced.addEventListener('change',stop);document.addEventListener('visibilitychange',stop);
const timing={duration:620,easing:'cubic-bezier(.2,.72,.22,1)'};
const rise=[{clipPath:'inset(0 0 100% 0)',transform:'translateY(13px)'},{clipPath:'inset(0 0 0 0)',transform:'translateY(0)'}];
['.hero-lettering','.hero-line>span','.hero-line>em'].forEach((selector,i)=>play(document.querySelector(selector),rise,{...timing,delay:i*100,fill:'backwards'}));
if('IntersectionObserver' in window){
  const chapters=[...document.querySelectorAll('#home,#projects,#lab,#about,#contact')];
  const links=[...document.querySelectorAll('.story-rail a,.mast nav a')];
  let pending=0;
  const locate=()=>{
    pending=0;
    const line=window.innerHeight*.40;
    let current=chapters[0];
    for(const chapter of chapters)if(chapter.getBoundingClientRect().top<=line)current=chapter;
    if(window.scrollY>0&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)current=chapters.at(-1);
    for(const link of links)if(link.hash==='#'+current.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  };
  const defer=()=>{if(!pending)pending=requestAnimationFrame(locate)};
  addEventListener('scroll',defer,{passive:true});addEventListener('resize',defer,{passive:true});locate();
  const unveil=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const target=entry.target;
      play(target,[{opacity:.58,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],
        {...timing,delay:Math.min(3,Number(target.dataset.sequence)||0)*65,fill:'backwards'});
      unveil.unobserve(target);
    }
  },{threshold:.17});
  for(const sel of ['.work-card','.about-grid article','.contact-links a']){
    [...document.querySelectorAll(sel)].forEach((el,i)=>{el.dataset.sequence=String(i%4);unveil.observe(el)});
  }
}
for(const result of document.querySelectorAll('.lab-result')){
  new MutationObserver(()=>{
    result.dataset.liveSignal='';
    const old=running.get(result);
    if(old)old.cancel();
    play(result,[{transform:'translateX(5px)',opacity:.77},{transform:'translateX(0)',opacity:1}],
      {duration:375,easing:timing.easing});
  }).observe(result,{childList:true,characterData:true,subtree:true});
}
const field=document.querySelector('#field');
function openFieldLink(){if(location.hash==='#field')field.open=true;}
openFieldLink();addEventListener('hashchange',openFieldLink);
for(const trigger of document.querySelectorAll('[data-trace]')){
  const card=trigger.closest('.work-card');
  const trace=card.querySelector('.trace-status');
  const stages=[card.querySelector('.diagram-row'),card.querySelector('.diagram>i'),card.querySelector('.sample-evidence')];
  let step=-1;
  trigger.addEventListener('click',()=>{
    step=(step+1)%stages.length;
    const stage=stages[step];
    stages.forEach((node,i)=>node.classList.toggle('is-trace',i===step));
    const names=[...stage.cloneNode(true).childNodes]
      .filter(node=>node.nodeType===Node.TEXT_NODE || node.nodeName==='B')
      .map(node=>node.textContent.replace(/[＋↗↓◉]/g,'').trim()).filter(Boolean);
    trace.textContent=(step+1)+' / 3 · '+names.join(' + ');
    play(stage,[{boxShadow:'0 0 0 5px #ffffffab'},{boxShadow:'0 0 0 1px #ffffff22'}],
      {duration:450,easing:timing.easing});
  });
}
