const crypto=require('node:crypto');const fs=require('node:fs/promises');const path=require('node:path');const {chromium}=require('playwright');

const compactCoverStyles=`
@media print {
 .compact-print-cover .copy > p {font-size:16px;line-height:1.25;margin:6px 0}
 .compact-print-cover .scope {font-size:14px;line-height:1.3;margin:8px 0;padding:7px 10px}
 .compact-print-cover .badge {font-size:13px;line-height:1.2;padding:3px 9px}
 .compact-print-cover .copy > p.key {font-size:13px;line-height:1.25;padding:5px 7px}
 .compact-print-cover .steps {gap:6px}
 .compact-print-cover .step-chip {font-size:14px;line-height:1.25;gap:9px;padding:5px 9px;align-items:center}
 .compact-print-cover .number {min-width:24px;min-height:24px}
}
`;

async function fitPrintCover(page){
 await page.emulateMedia({media:'print'});
 await page.addStyleTag({content:compactCoverStyles});
 return page.locator('.slide').first().evaluate(cover=>{
  const chips=[...cover.querySelectorAll('.step-chip')];
  const footer=cover.querySelector('.slide-footer');
  if(chips.length!==3||!footer)throw new Error('Cover agenda or footer is missing');
  const fits=()=>chips.at(-1).getBoundingClientRect().bottom<=footer.getBoundingClientRect().top;
  if(fits())return false;
  cover.classList.add('compact-print-cover');
  if(!fits())throw new Error('Agenda still overlaps the print footer');
  return true;
 });
}

module.exports={fitPrintCover};
if(require.main===module)(async()=>{
 const root=path.resolve(process.argv[2]);
 const selected=process.argv[3]?new Set(JSON.parse(await fs.readFile(process.argv[3],'utf8')).map(name=>name+'.html')):null;
 const files=(await fs.readdir(path.join(root,'decks/persona-features/formats'))).filter(n=>n.endsWith('.html')&&(!selected||selected.has(n)));
 if(selected&&files.length!==selected.size)throw new Error('A selected presentation is missing');
 const statePath=process.env.PDF_STATE_PATH||path.join(root,'decks/build/.pdf-state.json');
 const state=await fs.readFile(statePath,'utf8').then(JSON.parse).catch(()=>({}));
 const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{}),args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  for(const name of files){
   const full=path.join(root,'decks/persona-features/formats',name);
   await page.goto('file://'+full,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
   const broken=await page.locator('img[src]').evaluateAll(els=>els.filter(e=>!e.complete||e.naturalWidth===0).length);
   if(broken)throw new Error('Broken screenshot in '+name);
   const count=await page.locator('.slide').count();if(count!==6)throw new Error('Expected six short slides');
   await page.getByRole('button',{name:'Next slide',exact:true}).click();
   if(await page.locator('#count').innerText()!=='2 / 6')throw new Error('Presentation navigation failed');
   await page.keyboard.press('Home');
   if(await page.locator('#count').innerText()!=='1 / 6')throw new Error('Presentation Home shortcut failed');
   const report=[];
   for(let i=0;i<count;i++){
    if(i)await page.getByRole('button',{name:'Next slide',exact:true}).click();
    const geometry=await page.locator('.slide.active').evaluate(el=>({title:el.querySelector('h1,h2').textContent,copyOverflow:[...el.querySelectorAll('.copy')].some(n=>n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2),footerOverlap:el.querySelector('.layout').getBoundingClientRect().bottom>el.querySelector('.slide-footer').getBoundingClientRect().top}));
    if(geometry.copyOverflow||geometry.footerOverlap)throw new Error('Slide content does not fit: '+name+' slide '+(i+1));
    report.push(geometry);
   }
   await page.keyboard.press('Home');
   await page.locator('.slide.active img[data-zoom]').click();
   if(!await page.locator('#zoom').evaluate(e=>e.open))throw new Error('Screenshot zoom failed');
   await page.keyboard.press('Escape');
   await page.locator('.slide.active img[data-zoom]').focus();await page.keyboard.press('Enter');
   if(!await page.locator('#zoom').evaluate(e=>e.open))throw new Error('Keyboard screenshot zoom failed');
   await page.keyboard.press('Escape');
   await page.setViewportSize({width:360,height:800});
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))throw new Error('Mobile horizontal overflow: '+name);
   await page.setViewportSize({width:1440,height:1000});
   // Preserve explicit public documentation references without local file links.
   await page.locator('a').evaluateAll(els=>els.forEach(e=>{
    const target=e.dataset.printHref;
    if(target?.startsWith('https://github.com/mykelu/mh-clinic-docs/blob/'))e.href=target;
    else e.removeAttribute('href');
   }));
   let compactPrintCover;
   try {
    compactPrintCover=await fitPrintCover(page);
    await page.pdf({path:full.replace(/\.html$/,'.pdf'),printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
   } finally {
    await page.emulateMedia({media:'screen'});
   }
   const fingerprint=await page.locator('meta[name="mh-deck-source"]').getAttribute('content').catch(()=>null);
   if(fingerprint){
    const stem=name.replace(/\.html$/,'');
    const [pdf,pptx]=await Promise.all(['.pdf','.pptx'].map(ext=>fs.readFile(full.replace(/\.html$/,ext))));
    state[stem]={fingerprint,pdfSha:crypto.createHash('sha256').update(pdf).digest('hex'),pptxSha:crypto.createHash('sha256').update(pptx).digest('hex')};
    const tmpPath=statePath+'.'+process.pid+'.tmp';
    await fs.writeFile(tmpPath,JSON.stringify(state,null,2)+'\n');await fs.rename(tmpPath,statePath);
   }
   if(process.env.GUIDE_RENDER_SAMPLE==='true')await page.screenshot({path:full.replace(/\.html$/,'.preview.png'),fullPage:false});
   console.log(JSON.stringify({file:name,slides:count,brokenScreenshots:broken,checks:report,compactPrintCover}));
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exitCode=1});
