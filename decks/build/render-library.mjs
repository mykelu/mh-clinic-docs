import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const args=Object.fromEntries(process.argv.slice(2).map((x,i,a)=>x.startsWith('--')?[x.slice(2),a[i+1]]:null).filter(Boolean));
if(!args.catalog||!args.root)throw new Error('Use --catalog catalogue.json --root repository [--photos photos.json] [--limit number]');
const root=path.resolve(args.root),catalog=JSON.parse(await fs.readFile(args.catalog,'utf8'));
const photos=args.photos?JSON.parse(await fs.readFile(args.photos,'utf8')):[];
const library=path.join(root,'decks/persona-features');
const formats=path.join(library,'formats');
await fs.mkdir(formats,{recursive:true});
const registryPath=path.join(library,'id-registry.json');
let registry=await fs.readFile(registryPath,'utf8').then(JSON.parse).catch(()=>({}));
let next=Math.max(3,...Object.values(registry))+1;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=v=>v.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,92);
const date='29 November 2026';
const coverage=[],generated=[],changed=[];
const rendererHash=crypto.createHash('sha256').update(await fs.readFile(new URL(import.meta.url))).update(await fs.readFile(new URL('./render-pdf.cjs',import.meta.url))).digest('hex');
const verified=await fs.readFile(path.join(root,'decks/build/.pdf-state.json'),'utf8').then(JSON.parse).catch(()=>({}));
const previousPlan=await fs.readFile(args.plan||path.join(library,'coverage.json'),'utf8').then(JSON.parse).catch(()=>[]);
const pptxModule=args.pptx||'pptxgenjs';
const pptxCtor=require(pptxModule);
const CSS=`:root{color-scheme:light;--ink:#132b3b;--paper:#f6f8fa;--teal:#12685f;--muted:#43596b;--line:#d5dfe6}*{box-sizing:border-box}body{margin:0;background:#e8edf1;color:var(--ink);font:18px/1.5 Arial,sans-serif}a{color:#12685f}button{font:inherit;min-height:44px;min-width:44px;border:1px solid var(--line);border-radius:8px;background:white;color:var(--ink);cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #a75716;outline-offset:4px}.toolbar{position:sticky;top:0;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 24px;background:#132b3b;color:white;z-index:2}.toolbar a{color:white}.controls{display:flex;gap:12px;align-items:center}.slide{background:var(--paper);aspect-ratio:16/9;max-width:1440px;margin:24px auto;padding:4% 4.5%;display:none;position:relative;overflow:hidden;border-radius:12px;box-shadow:0 8px 32px #132b3b18}.slide.active{display:block}.kicker{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--teal)}h1{font-size:clamp(26px,3.5vw,48px);line-height:1.12;margin:.3em 0 .5em}h2{font-size:clamp(24px,3vw,40px);line-height:1.15;margin:.3em 0 .7em}.layout{display:grid;grid-template-columns:1fr 1.15fr;gap:4%;height:65%}.copy{font-size:clamp(17px,1.65vw,25px)}.scope{font-size:16px;border-left:4px solid var(--teal);padding:12px 16px;background:#e6f2ef;margin:20px 0}.continuations{margin:10px 0 0;padding-left:20px;font-size:15px;line-height:1.35}.continuations li{margin:4px 0}.capture{margin:0;display:flex;flex-direction:column;justify-content:center;min-height:0}.capture img{width:100%;height:100%;max-height:365px;object-fit:contain;object-position:center;background:white;border:1px solid var(--line);border-radius:8px;cursor:zoom-in}[data-zoom]:focus-visible{outline:3px solid #a75716;outline-offset:4px}.capture figcaption{font-size:12px;line-height:1.3;color:var(--muted);margin-top:8px}.pending{height:100%;min-height:250px;display:grid;place-content:center;border:2px dashed #8a683d;padding:32px;color:#6e4d24;background:#fff8eb}.badge{display:inline-block;border:1px solid #12685f;border-radius:24px;padding:5px 12px;font-size:14px;font-weight:700}.slide-footer{position:absolute;bottom:3%;left:4.5%;right:4.5%;display:flex;justify-content:space-between;font-size:12px;color:var(--muted);border-top:1px solid var(--line);padding-top:8px}.steps{display:grid;gap:12px}.step-chip{display:flex;gap:14px;align-items:flex-start;background:#e6f2ef;padding:12px 16px;border-radius:10px}.number{background:var(--teal);color:white;font-weight:700;min-width:34px;min-height:34px;border-radius:50%;display:grid;place-content:center}.key{font-size:14px;padding:12px;background:white;border-radius:8px}dialog{border:0;border-radius:10px;max-width:96vw;max-height:96vh;padding:16px}dialog{overflow:auto}dialog img{max-width:none;max-height:none}dialog button{position:sticky;top:0;left:0;z-index:1}dialog::backdrop{background:#071623d9}.slide.wide .layout{display:block;height:auto}.wide .copy p{font-size:clamp(18px,1.4vw,22px);margin:.2em 0 .5em}.wide .scope{font-size:14px;padding:6px 12px;margin:8px 0}.wide .capture{margin-top:14px}.wide .capture img{max-height:290px;height:auto}@media(max-width:760px){.toolbar{padding:8px 12px}.slide{aspect-ratio:auto;min-height:calc(100vh - 110px);margin:12px;padding:24px 20px 70px}.layout{display:block;height:auto}.capture{margin-top:20px}.capture img{height:auto;max-height:45vh}.copy{font-size:18px}.slide-footer{bottom:16px}.toolbar .meta{display:none}}@media print{@page{size:13.333in 7.5in;margin:0}body{background:white}.toolbar,dialog{display:none!important}.slide,.slide.active{display:block!important;width:13.333in;height:7.5in;max-width:none;margin:0;border-radius:0;box-shadow:none;page-break-after:always;padding:.48in .6in;aspect-ratio:auto}.slide:last-of-type{page-break-after:auto}.layout{height:4.7in;grid-template-columns:1fr 1.15fr}.capture img{max-height:3.9in}.wide .capture img{max-height:2.9in}h1{font-size:34px}h2{font-size:29px}.copy{font-size:19px}.slide-footer{bottom:.22in;left:.6in;right:.6in}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}`;
function uiText(d,value,html=false){
 const defaults=d.route==='/sign-in'?['Staff sign-in','Continue with Google','Sign in with a passkey','Forgot your staff password?']:[];
 const labels=[...new Set([...(d.ui_labels||[]),...defaults])].sort((a,b)=>b.length-a.length);
 const input=html?esc(value):String(value);if(!labels.length)return input;
 const rx=new RegExp(labels.map(v=>{const raw=html?esc(v):v;const escRx=raw.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return (/^[A-Za-z0-9]/.test(v)?'(?<![A-Za-z0-9])':'')+escRx+(/[A-Za-z0-9]$/.test(v)?'(?![A-Za-z0-9])':'');}).join('|'),'g');
 let formatted=input.replace(rx,v=>html?'<strong>'+v+'</strong>':'**'+v+'**');
 for(const term of d.glossary_terms||[]){
  const label=html?esc(term):term;
  const printHref=esc(d.glossary_url||'https://github.com/mykelu/mh-clinic-docs/blob/main/GLOSSARY.md');
  formatted=formatted.split(label).join(html?'<a href="../../../GLOSSARY.md" data-print-href="'+printHref+'">'+label+'</a>':'['+label+'](../../GLOSSARY.md)');
 }
 return formatted;
}
function hasPhase(p,name,d){const phases=d&&p.guide_phases?.[d.feature];return phases?phases.includes(name):p.phase===name||(Array.isArray(p.phases)&&p.phases.includes(name));}
function caption(p){const actor=(p.capture_persona||'training workspace').replace(/^synthetic\s+/i,'');return `Synthetic ${actor} capture, ${p.captured||date}. Contact details anonymized; setup values hidden.${p.shared?' Shared interface example; role-specific access still applies.':''}`;}
function figure(p){if(!p)return '<div class="pending"><strong>Screenshot capture pending</strong><span>This view is not yet illustrated with a checked capture.</span></div>';const href=path.posix.relative('decks/persona-features/formats',p.file);return `<figure class="capture"><img src="${esc(href)}" alt="${esc(p.alt||'Synthetic workspace showing the selected task and available controls')}" data-zoom role="button" tabindex="0" aria-label="Open full-size screenshot"><figcaption>${esc(caption(p))}</figcaption></figure>`;}
function selectPhotos(d){return photos.filter(p=>p.reviewed&&p.application===d.application&&(p.route===d.route||p.guide_routes?.includes(d.route))&&(p.persona===d.persona||p.shared)&&(!p.guide_features||p.guide_features.includes(d.feature))).sort((a,b)=>(a.persona===d.persona?-1:1)-(b.persona===d.persona?-1:1));}
function slides(d,ps){
 const personaRole=d.persona_name.split(' ').map(w=>w==='CRM'||w==='HMO'?w:w.toLowerCase()).join(' ');
 const resPhoto=ps.find(p=>hasPhase(p,'result',d))||ps.at(-1);
 const summaryOutcome=d.variant==='action'?'the recorded outcome':'the displayed boundary or status';
 return [
 {title:d.feature,tag:'Your goal',body:`Use this short guide as ${personaRole}.`,extra:d.entry_note||`Work within ${d.scope}. The page and action must already be available to your account.`,photo:ps[0]},
 ...d.steps.map((s,i)=>({title:(i+1)+'. '+(d.step_titles?.[i]||['Open the right workspace','Review the required details',d.variant==='action'?'Take the permitted action':'Choose the supported next step'][i]),tag:d.variant==='action'?'Action walkthrough':'Workspace walkthrough',body:s,photo:ps.find(p=>p.guide_steps?.[d.feature]===i+1)||ps.find(p=>p.slide_step===i+1)||ps.find(p=>hasPhase(p,['entry','form','action'][i],d))||ps[Math.min(i,ps.length-1)]})),
 {title:'Check the result',tag:'Expected check',body:d.result,extra:'If the intended result is not shown, read the message and keep the current record until the outcome is clear.'+(resPhoto?.evidence_note?' '+resPhoto.evidence_note:''),photo:resPhoto},
 {title:'Continue from here',tag:'Summary & next steps',body:`Summary — ${d.feature}: confirm ${summaryOutcome} above within ${d.scope}.`,extra:'Opening screen shown as scope context only; confirm results on Slide 5. Return to the library for a different persona, action or outcome. Practise only with fictional data.',photo:ps[0],continuations:d.continuations||[]}
 ];
}
function markdown(d,id,name,ss){
 const date=d.revised||'29 November 2026';
 let text=`# ${d.feature} — ${d.persona_name}\n\n> **Navigation:** [Knowledge Base Home](../../README.md) · [Short Deck Library](../04-persona-feature-library.md) · [Role Guide](../../${d.manual})\n>\n> **Doc ID:** \`${id}\` · **Type:** Explanation · **Audience:** ${d.persona_name} · **Revised:** ${date} · All examples use synthetic data.\n\n**Application:** ${d.application} · **Workspace:** \`${d.route}\` · **Path:** ${d.variant}\n\n[HTML presentation](formats/${name}.html) · [PDF](formats/${name}.pdf) · [PowerPoint](formats/${name}.pptx)\n\n## Agenda\n\n- Goal and required access.\n- Three steps for this task.\n- Expected result and next guide.\n\n`;
 ss.forEach((s,i)=>{
  text+=`## Slide ${i+1}: ${s.title}\n\n${uiText(d,s.body)}\n\n`;
  if(s.extra)text+=uiText(d,s.extra)+'\n\n';
  if(s.continuations?.length){text+=s.continuations.map(c=>`- **Next (${c.role}):** [${c.label}](${c.stem}.md) (${c.grant})`).join('\n')+'\n\n';}
  if(s.photo){const href=path.posix.relative('decks/persona-features',s.photo.file);text+=`![${s.photo.alt||'Synthetic task workspace and relevant controls'}](${href})\n\n*${caption(s.photo)}*\n\n`;}
  else text+='*Screenshot capture pending for this view.*\n\n';
 });
 const contLinks=(d.continuations||[]).map(c=>`\n- **Next (${c.role}):** [${c.label}](${c.stem}.md) (${c.grant}).`).join('');
 return text+`## Summary & Next Steps\n\n- Confirm the selected scope and recorded outcome.\n- Use the [role guide](../../${d.manual}) for context.${contLinks}\n- Return to the [short deck library](../04-persona-feature-library.md) for another path.\n\n---\n\n← Previous: [Short Deck Library](../04-persona-feature-library.md) · [Knowledge Base Home](../../README.md) · [Getting Started](../../GETTING_STARTED.md) · [FAQ](../../FAQ.md) · Next: [Role Guide](../../${d.manual}) →\n`;
}
function htmlDeck(d,id,name,ss){
 const date=d.revised||'29 November 2026';
 const sections=ss.map((s,i)=>`<section class="slide ${i===0?'active':''} ${i>0&&i<5&&s.photo?.layout==='wide'?'wide':''}" aria-label="Slide ${i+1} of ${ss.length}"><div class="kicker">${esc(d.persona_name)} · ${esc(s.tag)}</div><${i===0?'h1':'h2'}>${esc(s.title)}</${i===0?'h1':'h2'}><div class="layout"><div class="copy"><p>${uiText(d,s.body,true)}</p>${s.extra?`<aside class="scope">${uiText(d,s.extra,true)}</aside>`:''}${s.continuations?.length?`<ul class="continuations">${s.continuations.map(c=>`<li><strong>${esc(c.role)}:</strong> <a href="${esc(c.stem)}.html">${esc(c.label)}</a> (${esc(c.grant)})</li>`).join('')}</ul>`:''}${i===0?`<span class="badge">${esc(d.application)}</span><p class="key">Workspace: ${esc(d.route)}</p><div class="steps">${d.steps.map((_,j)=>`<div class="step-chip"><span class="number">${j+1}</span><span>${(d.step_titles||['Open the workspace','Review the details',d.variant==='action'?'Complete the action':'Choose the next step'])[j]}</span></div>`).join('')}</div>`:''}</div>${figure(s.photo)}</div><footer class="slide-footer"><span>${esc(id)} · ${esc(date)} · Fictional training example</span><span>${i+1} / ${ss.length}</span></footer></section>`).join('');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.feature+' — '+d.persona_name)}</title><style>${CSS}</style></head><body><nav class="toolbar" aria-label="Presentation controls"><a href="../index.html">Library</a><span class="meta">${esc(id)}</span><div class="controls"><button id="prev" aria-label="Previous slide">←</button><span id="count" role="status" aria-live="polite">1 / ${ss.length}</span><button id="next" aria-label="Next slide">→</button><button onclick="window.print()">Print</button></div></nav><main>${sections}</main><dialog id="zoom"><button id="close-zoom">Close full-size view</button><br><img alt="Full-size synthetic training screenshot"></dialog><script>const slides=[...document.querySelectorAll('.slide')];let n=0;function show(v){n=Math.max(0,Math.min(slides.length-1,v));slides.forEach((s,i)=>s.classList.toggle('active',i===n));document.getElementById('count').textContent=(n+1)+' / '+slides.length;location.hash='slide-'+(n+1)}document.getElementById('prev').onclick=()=>show(n-1);document.getElementById('next').onclick=()=>show(n+1);document.addEventListener('keydown',e=>{if(document.getElementById('zoom').open)return;if(e.key==='ArrowRight'||e.key==='PageDown')show(n+1);if(e.key==='ArrowLeft'||e.key==='PageUp')show(n-1);if(e.key==='Home')show(0);if(e.key==='End')show(slides.length-1)});document.querySelectorAll('[data-zoom]').forEach(img=>img.onclick=()=>{document.querySelector('#zoom img').src=img.src;document.querySelector('#zoom img').alt=img.alt;document.getElementById('zoom').showModal()});document.querySelectorAll('[data-zoom]').forEach(img=>img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}));document.getElementById('close-zoom').onclick=()=>document.getElementById('zoom').close();const initial=Number(location.hash.replace('#slide-',''));if(initial>0)show(initial-1);</script></body></html>`;
}
async function powerPoint(d,id,file,ss){
 const date=d.revised||'29 November 2026';
 const pptx=new pptxCtor();pptx.layout='LAYOUT_WIDE';pptx.author='MH-Clinic Documentation';pptx.subject='Synthetic persona and feature walkthrough';pptx.title=d.feature+' — '+d.persona_name;pptx.company='MH-Clinic';pptx.lang='en-PH';pptx.theme={headFontFace:'Arial',bodyFontFace:'Arial',lang:'en-PH'};
 for(let i=0;i<ss.length;i++){
  const s=ss[i],wide=i>0&&i<5&&s.photo?.layout==='wide',slide=pptx.addSlide();slide.background={color:'F6F8FA'};
  slide.addText(d.persona_name.toUpperCase()+' · '+s.tag.toUpperCase(),{x:.6,y:.38,w:12,h:.3,fontSize:12,bold:true,color:'12685F',margin:[2,5,2,5]});
  slide.addText(s.title,{x:.6,y:.85,w:12,h:1.05,fontSize:s.title.length>70?24:30,bold:true,color:'132B3B',margin:[2,5,2,5],breakLine:false,fit:'shrink'});
  slide.addText(s.body,{x:.6,y:2.05,w:wide?12.1:5.45,h:wide?0.95:1.9,fontSize:20,color:'132B3B',margin:[2,5,2,5],breakLine:false,fit:'shrink',valign:'top'});
  const extraText=s.extra+(s.continuations?.length?' Next: '+s.continuations.map(c=>`${c.role}: ${c.label} (${c.grant})`).join(' · ')+'.':'');
  if(s.extra){slide.addShape(pptx.ShapeType.rect,{x:.6,y:wide?6.42:4.15,w:wide?12.1:5.45,h:wide?0.48:1.5,fill:{color:'E6F2EF'},line:{color:'D5DFE6'}});slide.addText(extraText,{x:.77,y:wide?6.46:4.28,w:wide?11.75:5.1,h:wide?0.38:1.2,fontSize:wide?11:15,color:'132B3B',margin:[2,5,2,5],fit:'shrink',valign:'top'});}
  if(s.photo){const img=path.join(root,s.photo.file);const png=await fs.readFile(img);const iw=png.readUInt32BE(16),ih=png.readUInt32BE(20),box={x:wide?0.6:6.5,y:wide?3.08:2,w:wide?12.1:6.2,h:wide?2.78:3.9},scale=Math.min(1/96,box.w/iw,box.h/ih);slide.addImage({path:img,x:box.x+(box.w-iw*scale)/2,y:box.y+(box.h-ih*scale)/2,w:iw*scale,h:ih*scale,altText:s.photo.alt||'Synthetic task workspace'});slide.addText(caption(s.photo),{x:wide?0.6:6.5,y:wide?5.95:6.05,w:wide?12.1:6.2,h:wide?0.4:0.55,fontSize:10,color:'43596B',margin:[2,5,2,5],fit:'shrink'});}
  else{slide.addShape(pptx.ShapeType.rect,{x:6.5,y:2.1,w:6.2,h:3.8,fill:{color:'FFF8EB'},line:{color:'8A683D',dash:'dash'}});slide.addText('Screenshot capture pending\nThis view still needs a checked synthetic capture.',{x:6.9,y:3.2,w:5.4,h:1.1,fontSize:20,color:'6E4D24',align:'center',margin:[2,5,2,5]});}
  slide.addText(id+' · '+date+' · Fictional training example',{x:.6,y:7.08,w:11,h:.2,fontSize:9,color:'43596B',margin:[2,5,2,5]});slide.addText((i+1)+' / '+ss.length,{x:12,y:7.08,w:.7,h:.2,fontSize:9,color:'43596B',align:'right',margin:[2,5,2,5]});
  slide.addNotes([d.feature,s.body,s.extra||'',...(s.continuations||[]).map(c=>`Next (${c.role}): ${c.label} [${c.grant}]`),`Required scope: ${d.scope}.`,'All examples are fictional. Setup values are hidden in screenshots.']);
 }
 await pptx.writeFile({fileName:file,compression:true});
}
let count=0;
for(const d of catalog.decks){
 const identity=crypto.createHash('sha256').update(JSON.stringify([d.application,d.route,d.persona,d.feature,d.variant])).digest('hex').slice(0,20);
 const ps=selectPhotos(d);const phases=d.variant==='action'?['entry','form','result']:['entry'];
 const missingPhases=phases.filter(p=>!ps.some(x=>(hasPhase(x,p,d)||(p==='entry'&&hasPhase(x,'overview',d)))&&(d.variant!=='action'||p==='entry'||x.guide_features?.includes(d.feature))));
 const status=missingPhases.length?'capture-pending':'screenshots-complete';
 const eligible=!d.content_review_required&&!(args.readyOnly==='true'&&missingPhases.length)&&!(args.limit&&count>=Number(args.limit));
 if(eligible&&!registry[identity])registry[identity]=next++;
 const id=registry[identity]?'MHD-DCK-'+String(registry[identity]).padStart(2,'0'):null;
 const name=id?String(registry[identity]).padStart(4,'0')+'-'+slug(d.persona+'-'+d.feature):null;
 coverage.push({plan_key:identity,id,persona:d.persona,persona_name:d.persona_name,application:d.application,area:d.area,feature:d.feature,route:d.route,variant:d.variant,content_review:d.content_review_required?'pending':'checked',screenshot_status:status,missing_phases:missingPhases,photo_count:ps.length,file:name?'decks/persona-features/'+name+'.md':null,formats:['md','html','pdf','pptx'],exported:eligible});
 if(!eligible)continue;
 const ss=slides(d,ps);
 const mdFile=path.join(library,name+'.md'),htmlFile=path.join(formats,name+'.html');
 const fingerprint=crypto.createHash('sha256').update(JSON.stringify({d,ps,rendererHash})).digest('hex');
 const md=markdown(d,id,name,ss),html=htmlDeck(d,id,name,ss).replace('</head>','<meta name="mh-deck-source" content="'+fingerprint+'"></head>');
 const old=await Promise.all([fs.readFile(mdFile,'utf8').catch(()=>null),fs.readFile(htmlFile,'utf8').catch(()=>null),fs.readFile(path.join(formats,name+'.pptx')).then(bytes=>crypto.createHash('sha256').update(bytes).digest('hex')).catch(()=>null),fs.readFile(path.join(formats,name+'.pdf')).then(bytes=>crypto.createHash('sha256').update(bytes).digest('hex')).catch(()=>null)]);
 const unchanged=args.incremental==='true'&&old[0]===md&&old[1]===html&&verified[name]?.fingerprint===fingerprint&&old[2]===verified[name]?.pptxSha&&old[3]===verified[name]?.pdfSha;
 if(!unchanged){
  await fs.writeFile(mdFile,md);await fs.writeFile(htmlFile,html);
  if(pptxCtor)await powerPoint(d,id,path.join(formats,name+'.pptx'),ss);
  changed.push(name);
 }
 generated.push({id,name,persona:d.persona,feature:d.feature,application:d.application,area:d.area,photo_count:ps.length,slide_count:ss.length});count++;
}
const currentKeys=new Set(coverage.map(r=>r.plan_key));
for(const old of previousPlan)if(!old.exported&&!currentKeys.has(old.plan_key))coverage.push(old);
await fs.writeFile(registryPath,JSON.stringify(registry,null,2)+'\n');
await fs.writeFile(path.join(library,'coverage.json'),JSON.stringify(coverage,null,2)+'\n');
await fs.writeFile(path.join(library,'generated.json'),JSON.stringify(generated,null,2)+'\n');
if(args.changed)await fs.writeFile(args.changed,JSON.stringify(changed,null,2)+'\n');
console.log(JSON.stringify({planned:coverage.length,generated:count,changed:changed.length,with_screenshots:coverage.filter(x=>x.photo_count).length,missing_screenshots:coverage.filter(x=>!x.photo_count).length}));
