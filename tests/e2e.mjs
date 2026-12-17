import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const { chromium }=require('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const base=process.env.TEST_BASE_URL||'http://localhost:4173';
let checks=0;
function check(value,label){assert.ok(value,label);console.log('✓ '+label);checks++}
try{
 const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const missing=[];p.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)missing.push(r.url())});
 await p.goto(base,{waitUntil:'networkidle'});
 check(await p.getByRole('heading',{level:1}).isVisible(),'hero renders without a preloader');
 check(await p.locator('#poster img').evaluate(i=>i.complete&&i.naturalWidth>0),'portrait loaded');
 check(await p.locator('.work-card:visible').count()===6,'six case studies');
 await p.getByRole('button',{name:'Applied AI',exact:true}).click();
 check(await p.locator('.work-card:visible').count()===3,'AI filter changes visible cases');
 await p.getByRole('button',{name:'Products',exact:true}).click();
 check(await p.locator('.work-card:visible').count()===3,'product filter changes visible cases');
 await p.getByRole('button',{name:'Case study: Sri Anantha Cart',exact:true}).click();
 check(await p.getByRole('dialog',{name:'Sri Anantha Cart'}).isVisible(),'case opens');
 await p.getByRole('button',{name:'Order API',exact:true}).click();
 check((await p.locator('#architecture-note').textContent()).includes('order state'),'architecture walkthrough changes');
 await p.keyboard.press('Escape');
 check(await p.locator('#project-dialog').count()===1&&!(await p.locator('#project-dialog').isVisible()),'Escape closes dialog');
 await p.getByRole('button',{name:'Open quick navigation'}).click();
 await p.getByRole('searchbox').fill('TalentLens');
 check(await p.locator('#command-list button').count()===1,'command finds the correct project');
 await p.keyboard.press('Enter');
 check(await p.getByRole('dialog',{name:'TalentLens'}).isVisible(),'command Enter opens the project');
 check((await p.locator('#case-content').innerText()).includes('Synthetic evaluation'),'synthetic caveat is explicit');
 await p.keyboard.press('Escape');
 await p.getByRole('button',{name:'Cherry and peach'}).click();
 check(await p.locator('html').getAttribute('data-palette')==='rose','palette changes');
 await p.reload({waitUntil:'networkidle'});
 check(await p.locator('html').getAttribute('data-palette')==='rose','palette persists');
 await p.getByRole('button',{name:'Demonstrated',exact:true}).click();
 check((await p.locator('#evidence-result').innerText()).includes('DEMONSTRATED EVIDENCE'),'evidence lab updates');
 await p.getByRole('button',{name:'Billing',exact:true}).click();
 check((await p.locator('#routing-result').innerText()).includes('Finance Team'),'ticket lab changes suggested team');
 check(await p.evaluate(()=>getComputedStyle(document.querySelector('.ticker div')).animationName==='none'),'system reduced motion respected');
 const response=await p.request.get(base+'/resume/I-Gagan-Resume.pdf');
 check(response.ok()&&(await response.body()).subarray(0,4).toString()==='%PDF','résumé PDF returns valid bytes');
 check(!errors.length&&!missing.length,'no page errors or missing local assets');
 for(const w of [320,360,390,480,760,1024,1280]){
  await p.setViewportSize({width:w,height:850});
  await p.goto(base,{waitUntil:'networkidle'});
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow at '+w+'px');
 }
}finally{await browser.close()}
console.log(checks+' checks passed');
