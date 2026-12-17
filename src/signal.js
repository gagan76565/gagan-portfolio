const projectData = [
  {id:'sri-anantha-cart',name:'Sri Anantha Cart',type:'product',status:'Client project · live storefront',color:'#ffb49c',
    lead:'A quick-commerce platform for pooja essentials in Tirupati, co-built with one fellow intern.',
    diagram:['STOREFRONT','ADMIN / PARTNER','FASTIFY API','POSTGRESQL + JOBS'],
    problem:'Connect a customer’s order to catalogue, inventory, delivery and back-office operations in one system.',
    built:['Integrated the Next.js storefront and admin with the API, background jobs and a React Native customer app.','Worked on PostgreSQL migrations, order workflows, authentication and Razorpay integration with my co-intern.','Handled deployment coordination, integration tests and debugging across application boundaries.'],
    caveat:'Two-person client project. Source and internal tools are private. The schematic is illustrative; it is not a screenshot or an assertion that every payment method is live.',
    stack:['Next.js','Fastify','PostgreSQL','Supabase','React Native'],live:'https://www.sriananthacart.com/',liveLabel:'Visit storefront',
    architecture:[['Storefront','Customers browse the catalogue and submit a cart for server-side validation.'],['Order API','The backend owns authentication, pricing checks and order state.'],['Operations','Staff use admin and delivery surfaces, while background jobs reconcile provider work.']]},
  {id:'talentlens',name:'TalentLens',type:'ai',status:'Personal project · public demo',color:'#d6c7ff',
    lead:'Evidence-first résumé review. Edit requirements before scoring and inspect exact résumé excerpts with PDF page references.',
    diagram:['JOB REQUIREMENT','PDF PAGE 02','LISTED VS. SHOWN','EVIDENCE REVIEW'],
    problem:'A ranking is hard to trust if reviewers cannot tell which part of a résumé supports it.',
    built:['Built a review workflow with editable job requirements and exact source excerpts.','Added a guided synthetic comparison that distinguishes demonstrated evidence from a skill mention.','Created a reproducible synthetic evaluation across three roles, with browser and backend regression coverage.'],
    caveat:'Synthetic evaluation, not real-world hiring validation. This is a review aid, not a hiring recommendation. The free demo may take a moment to wake.',
    stack:['Python','Flask','scikit-learn','PostgreSQL / SQLite'],live:'https://ai-resume-ranker-lowa.onrender.com/',repo:'https://github.com/gagan76565/ai-resume-ranker'},
  {id:'triageflow-ai',name:'TriageFlow AI',type:'ai',status:'Personal project · public demo',color:'#e0fa8e',
    lead:'Support-ticket triage that explains its suggested route. Try changing a sample ticket’s category and see the team update.',
    diagram:['SUPPORT TICKET','CHANGE CATEGORY','SUGGESTED TEAM','NO DATA SAVED'],
    problem:'A mixed support queue needs a useful first route without hiding the classification from the person reviewing it.',
    built:['Built category suggestions, urgency cues and similarity checks on support tickets.','Made a public synthetic-only demo that previews category overrides without saving visitor input.','Built separate operational components for authenticated intake and deduplication; they are not open in the public demo.'],
    caveat:'The public demo uses synthetic tickets. Its confidence scores are not calibrated probabilities, and readers should not enter real customer information.',
    stack:['Python','Flask','scikit-learn','SQLAlchemy'],live:'https://triageflow-ai.onrender.com/',repo:'https://github.com/gagan76565/triageflow-ai'},
  {id:'flowpilot',name:'FlowPilot',type:'product',status:'Personal project · local-first',color:'#b8dbff',
    lead:'A local-first task manager with quick capture, due-date filters, goals and keyboard shortcuts.',
    diagram:['CAPTURE','PRIORITIZE','FOCUS','COMPLETE'],
    problem:'A personal task tool should be fast to open and useful without requiring an account.',
    built:['Built responsive task views, search, priorities, tags and deadline filters.','Added goal notes, focus mode, keyboard shortcuts and local persistence.'],
    caveat:'Data is saved in browser storage on the current device; there is no cloud account or sync.',
    stack:['React','Vite','Browser storage'],live:'https://task-manager-react-8up6.onrender.com/',repo:'https://github.com/gagan76565/task-manager'},
  {id:'smartstock-ai',name:'SmartStock AI',type:'product',status:'Personal project · public demo',color:'#fbd59b',
    lead:'Stock and sales tracking with a transparent estimate of when to reorder.',
    diagram:['STOCK LEVEL','RECENT SALES','DAYS TO STOCKOUT','REORDER SIGNAL'],
    problem:'Small shops need a simpler way to decide what to reorder and when.',
    built:['Built the inventory dashboard, product and sales records, reorder signals and CSV export.','Used recent sales and lead times for a simple explanation of each restocking suggestion.'],
    caveat:'The stock projection is a heuristic, not a validated demand forecast.',
    stack:['Python','Flask','SQLAlchemy','SQLite'],live:'https://smartstock-ai-tv9f.onrender.com/',repo:'https://github.com/gagan76565/smartStock-ai'},
  {id:'eventpulse-ai',name:'EventPulse AI',type:'ai',status:'Personal project · public demo',color:'#ffcce1',
    lead:'Turns a pile of event feedback into positive highlights, repeated complaints and a readable sentiment summary.',
    diagram:['FEEDBACK','THEMES','POSITIVES','FRICTION POINTS'],
    problem:'Event organizers need a faster way to see recurring concerns in attendee comments.',
    built:['Built text and CSV/TXT input, sentiment summaries and a view of repeated feedback patterns.'],
    caveat:'Automatic sentiment is approximate; read the original comments before making important decisions.',
    stack:['Python','NLP','Hugging Face Spaces'],live:'https://huggingface.co/spaces/gagan76565/eventpulse-ai',liveLabel:'Open public Space'}
];
const $=(s,parent=document)=>parent.querySelector(s);
const $$=(s,parent=document)=>[...parent.querySelectorAll(s)];
const read=key=>{try{return localStorage.getItem(key)}catch{return null}};
const save=(key,v)=>{try{localStorage.setItem(key,v)}catch{}};
const escape=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const external=(url,label)=>'<a class="cta outline" href="'+escape(url)+'" target="_blank" rel="noopener">'+escape(label)+' <span aria-hidden="true">↗</span></a>';
const card=(p,i)=>`
<article class="work-card" id="project-${p.id}" data-type="${p.type}">
  <div class="work-art" style="--art:${p.color}" aria-hidden="true"><span class="art-label">EXHIBIT 0${i+1} / ${p.type==='ai'?'APPLIED AI':'PRODUCT'}</span>
    <div class="diagram"><div class="diagram-row"><b>${p.diagram[0]} <span>＋</span></b><b>${p.diagram[1]} <span>↗</span></b></div><i>${p.diagram[2]} <span>↓</span></i><b class="sample-evidence">${p.diagram[3]} <span>◉</span></b></div><span class="art-stamp">ILLUSTRATIVE SCHEMATIC</span>
  </div><div class="work-copy"><p class="eyebrow">${escape(p.status)}</p><h3>${escape(p.name)}</h3><p>${escape(p.lead)}</p>
  <div class="work-links"><button class="cta primary" type="button" data-case="${p.id}" aria-label="Case study: ${escape(p.name)}">Case study <span aria-hidden="true">↗</span></button>${external(p.live,p.liveLabel||'Open live demo')}</div></div>
</article>`;
$('#work-grid').innerHTML=projectData.map(card).join('');
function selectGroup(buttons,active){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===active)))}
const filters=$$('[data-filter]');
function filterProjects(button){
  selectGroup(filters,button);
  const match=button.dataset.filter;
  const cards=$$('.work-card');
  cards.forEach(el=>el.hidden=match!=='all'&&el.dataset.type!==match);
  $('#project-count').textContent=cards.filter(el=>!el.hidden).length+' PROJECTS';
}
filters.forEach(b=>b.addEventListener('click',()=>filterProjects(b)));
filterProjects(filters[0]);
const palettes=$$('.palette button');
function setPalette(name){
  const p=palettes.find(b=>b.dataset.palette===name)||palettes[0];
  document.documentElement.dataset.palette=p.dataset.palette;selectGroup(palettes,p);save('signal-palette',p.dataset.palette);
}
palettes.forEach(b=>b.addEventListener('click',()=>setPalette(b.dataset.palette)));
setPalette(read('signal-palette'));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const motionButton=$('#motion-toggle');
function setMotion(mode){
  document.documentElement.dataset.motion=mode?'reduce':'full';
  motionButton.setAttribute('aria-pressed',String(mode));
  motionButton.textContent=mode?'Motion reduced':'Reduce motion';
}
setMotion(read('signal-motion')==='reduce'||reduce.matches);
motionButton.addEventListener('click',()=>{if(reduce.matches){setMotion(true);return}const on=motionButton.getAttribute('aria-pressed')!=='true';setMotion(on);save('signal-motion',on?'reduce':'full')});
reduce.addEventListener('change',()=>setMotion(reduce.matches||read('signal-motion')==='reduce'));
const effect=$('#poster');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
let tiltId=0;
effect.addEventListener('pointermove',e=>{
  if(!fine.matches||reduce.matches||document.documentElement.dataset.motion==='reduce')return;
  cancelAnimationFrame(tiltId);tiltId=requestAnimationFrame(()=>{
    const rect=effect.getBoundingClientRect();
    effect.style.setProperty('--ry',((e.clientX-rect.left)/rect.width-.5)*9+'deg');
    effect.style.setProperty('--rx',(.5-(e.clientY-rect.top)/rect.height)*7+'deg');
  })
});
effect.addEventListener('pointerleave',()=>{cancelAnimationFrame(tiltId);effect.style.setProperty('--rx','0deg');effect.style.setProperty('--ry','0deg')});
let scrollFrame=0;
function progress(){scrollFrame=0;const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--progress',max>0?Math.min(1,scrollY/max):0)}
addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(progress)},{passive:true});addEventListener('resize',progress,{passive:true});progress();
if('IntersectionObserver' in window){
  const watcher=new IntersectionObserver(entries=>{for(const ent of entries){if(!ent.isIntersecting)continue;if(!reduce.matches&&document.documentElement.dataset.motion!=='reduce')ent.target.animate([{transform:'translateY(13px)',opacity:.78},{transform:'translateY(0)',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'});watcher.unobserve(ent.target)}},{threshold:.12});
  $$('.section-heading,.lab-card,.about-grid article').forEach(x=>watcher.observe(x));
}
const evid={
  listed:['SKILL MENTION','“Skills: Python, Flask, SQL.”','No project or outcome is described in this line.'],
  proof:['DEMONSTRATED EVIDENCE','“Built a Flask API in Python to validate and queue inventory updates.”','The excerpt names an implementation and what it does. Synthetic example, not a score.']
};
const route={technical:'Engineering Team',billing:'Finance Team',feature:'Product Team'};
const eb=$$('[data-evidence]'),rb=$$('[data-route]');
eb.forEach(b=>b.addEventListener('click',()=>{selectGroup(eb,b);const [tag,quote,body]=evid[b.dataset.evidence];$('#evidence-result').innerHTML='<span>'+tag+'</span><blockquote>'+escape(quote)+'</blockquote><p>'+escape(body)+'</p>'}));
rb.forEach(b=>b.addEventListener('click',()=>{selectGroup(rb,b);$('#routing-result strong').textContent=route[b.dataset.route]}));
const cmd=$('#command-dialog'),cases=$('#project-dialog'),search=$('#command-search'),list=$('#command-list');
let restoreFocus=null;
function showDialog(d,trigger){
  restoreFocus=trigger||document.activeElement;
  if(!d.open)d.showModal();
}
function openCase(id,trigger){
  const p=projectData.find(x=>x.id===id);if(!p)return;
  const walk=p.architecture?'<h3>Walk the order flow</h3><div class="lab-controls" role="group" aria-label="Commerce architecture">'+p.architecture.map(([name],i)=>'<button type="button" data-stage="'+i+'" aria-pressed="'+(i===0)+'">'+escape(name)+'</button>').join('')+'</div><p id="architecture-note" aria-live="polite" style="margin-top:.55rem">'+escape(p.architecture[0][1])+'</p>':'';
  $('#case-content').innerHTML='<div class="case-inner"><div class="dialog-top"><div><p class="eyebrow">'+escape(p.status)+'</p><h2 id="case-title">'+escape(p.name)+'</h2></div><button class="close" type="button" data-close aria-label="Close case study">×</button></div><p>'+escape(p.problem)+'</p><h3>What I built</h3><ul>'+p.built.map(v=>'<li>'+escape(v)+'</li>').join('')+'</ul>'+walk+'<h3>Tools</h3><div class="stack">'+p.stack.map(x=>'<span>'+escape(x)+'</span>').join('')+'</div><h3>What to know</h3><p class="caveat">'+escape(p.caveat)+'</p><div class="work-links">'+external(p.live,p.liveLabel||'Open live demo')+(p.repo?external(p.repo,'GitHub source'):'')+'</div></div>';
  $('[data-close]',cases).addEventListener('click',()=>cases.close());
  const steps=$$('[data-stage]',cases);steps.forEach(b=>b.addEventListener('click',()=>{selectGroup(steps,b);$('#architecture-note').textContent=p.architecture[Number(b.dataset.stage)][1]}));
  showDialog(cases,trigger);cases.scrollTop=0;
}
$$('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case,b)));
const destinations=[['Selected work','#projects'],['Interaction lab','#lab'],['About and education','#about'],['Contact','#contact'],['Résumé (PDF)','/resume/I-Gagan-Resume.pdf']];
function renderCommands(){
  const q=search.value.trim().toLowerCase();
  const matches=projectData.filter(p=>[p.name,p.type,p.lead,...p.stack].join(' ').toLowerCase().includes(q));
  list.replaceChildren();
  for(const p of matches){const b=document.createElement('button');b.type='button';b.textContent=p.name+'  ↗';b.addEventListener('click',()=>{const origin=restoreFocus;cmd.close();openCase(p.id,origin)});list.append(b)}
  for(const [name,href] of destinations.filter(([x])=>x.toLowerCase().includes(q))){
    const a=document.createElement('a');a.href=href;a.textContent=name;
    if(href.startsWith('#'))a.addEventListener('click',event=>{event.preventDefault();cmd.close();location.hash=href;const section=$(href);if(section){section.tabIndex=-1;section.focus({preventScroll:true});section.scrollIntoView({block:'start'})}});
    else{a.target='_blank';a.rel='noopener'}list.append(a);
  }
  if(!list.children.length){const p=document.createElement('p');p.textContent='No matching project or section.';list.append(p)}
}
function openCommand(trigger){
  if(cases.open||cmd.open)return;
  search.value='';renderCommands();showDialog(cmd,trigger);search.focus();
}
$('[data-command]').addEventListener('click',event=>openCommand(event.currentTarget));
$('[data-close]',cmd).addEventListener('click',()=>cmd.close());
search.addEventListener('input',renderCommands);
cmd.addEventListener('keydown',e=>{
  const opts=$$('button,a',list);
  if(e.key==='Enter'&&e.target===search&&opts.length){e.preventDefault();opts[0].click()}
  if(!['ArrowDown','ArrowUp'].includes(e.key)||!opts.length)return;
  e.preventDefault();const current=opts.indexOf(document.activeElement),shift=e.key==='ArrowDown'?1:-1;
  if(current<0){opts[shift>0?0:opts.length-1].focus();return}
  const next=current+shift;(next<0||next>=opts.length?search:opts[next]).focus();
});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cmd.open?cmd.close():openCommand(document.activeElement)}});
for (const d of [cmd,cases]){
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('close',()=>{if(!cmd.open&&!cases.open&&restoreFocus?.isConnected&&document.activeElement===document.body)restoreFocus.focus()});
}
