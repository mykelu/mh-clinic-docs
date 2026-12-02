import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(process.argv[2]||'.');
const dir=path.join(root,'decks/persona-features');
const catalogue=JSON.parse(await fs.readFile(path.join(dir,'catalogue.json'),'utf8'));
const revised=catalogue.revised||'29 November 2026';
const coverage=JSON.parse(await fs.readFile(path.join(dir,'coverage.json'),'utf8'));
const generated=JSON.parse(await fs.readFile(path.join(dir,'generated.json'),'utf8'));
const pending=coverage.filter(row=>!row.exported).length;
const count=value=>value.toLocaleString('en-US');
const coverageSummary=pending
 ? `${count(generated.length)} of ${count(coverage.length)} planned paths are available as short decks. ${count(pending)} still need review, screenshots or exports.`
 : `All ${count(coverage.length)} paths in the current plan are available as short decks.`;
const statusFilter=pending
 ? '<label>Show<select id="status"><option value="exported">Exported guides</option><option value="">All planned paths</option><option value="pending">Capture or export pending</option></select></label>'
 : '';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const heads=['id','persona_name','application','area','feature','route','variant','screenshot_status','missing_phases','exported'];
const csv=v=>'"'+String(Array.isArray(v)?v.join('; '):v??'').replaceAll('"','""')+'"';
await fs.writeFile(path.join(dir,'coverage.csv'),[heads.join(','),...coverage.map(x=>heads.map(k=>csv(x[k])).join(','))].join('\n')+'\n');
const rows=generated.map(g=>`| \`${g.id}\` | ${coverage.find(c=>c.id===g.id)?.persona_name||g.persona} | ${g.feature.replaceAll('|','/')} | [Markdown](${g.name}.md) · [HTML](formats/${g.name}.html) · [PDF](formats/${g.name}.pdf) · [PowerPoint](formats/${g.name}.pptx) |`).join('\n');
let hub=`# Persona and Feature Short Deck Library

> **Navigation:** [Knowledge Base Home](../README.md) · [Visual Guide](../VISUAL_GUIDE.md) · [Document Register](../DOCUMENT_REGISTER.md)
>
> **Doc ID:** \`MHD-REF-08\` · **Type:** Reference · **Audience:** All platform personas and documentation reviewers · **Revised:** ${revised} · All examples use synthetic data.

Choose a short guide for one persona, task and outcome. Each exported guide has Markdown, a browser presentation, a printable PDF and an editable PowerPoint file.

## Open the library

- [Search and filter the browser library](persona-features/index.html).
- [Reviewed screenshot index](persona-features/screenshots.md) · [Searchable screenshot gallery](persona-features/screenshots.html), including supporting close-ups.
- [Screenshot and export coverage (CSV)](persona-features/coverage.csv) · [JSON](persona-features/coverage.json).
- [Reviewed source-path consolidations (JSON)](persona-features/coverage-decisions.json) explain which page/control candidates belong to the same checked user task.
- Download the repository ZIP, extract it, and open \`decks/persona-features/index.html\` to use the browser library offline with its screenshots. GitHub displays HTML source when you open an HTML file in the repository.
- PDFs open in a PDF reader; PowerPoint files contain editable text, shapes and embedded screenshots.

## Coverage and completion

${coverageSummary} The coverage files track the steps and screenshots for each path. New workflows can be added when another meaningful user choice is identified.

A separate deck is planned when a persona, task, access boundary or outcome changes the instructions. Arbitrary dates and record IDs are examples within a path. The route shown in each guide is a workspace pattern, not a public login address. Open the workspace supplied by your organization.

Preview and unavailable views explain the displayed boundary. An unavailable measure is not a zero result. A preview screen does not demonstrate a live consultation, AI response, delivery to a provider or completed clinical action.

A role title alone does not grant access. Company, brand, assignment, professional qualification and the page's current permissions still apply. These are public demonstrations, not internal operating procedures.

## Exported guides

| Doc ID | Persona | Task | Formats |
| :--- | :--- | :--- | :--- |
${rows}

## Screenshots

Captures retain the individual dates shown in their captions and use fictional training records. Contact details are anonymized and setup values are hidden. The guide caption identifies shared interface examples; a shared screenshot does not prove another persona has the same permissions.

Only checked captures are used in exported guides. Action guides require screenshots of their own form and result; a screenshot from a different action on the same page cannot fill those gaps. A captured click alone does not prove success.

Older images elsewhere in this repository retain their original capture dates. See the [Visual Guide](../VISUAL_GUIDE.md) for their provenance.

## Maintain this library

The editable source is in \`decks/persona-features/catalogue.json\` and \`photo-selections.json\`. Pending paths are retained in \`coverage.json\` when rebuilding the completed catalogue. Author content and photo selections as JSON, then run the tools in \`decks/build/\` with the output repository path. \`render-library.mjs\` produces the Markdown, HTML and editable PowerPoint. \`render-pdf.cjs\` verifies browser navigation and renders PDFs. \`render-index.mjs\` refreshes this page and the offline index. \`render-screenshot-index.mjs\` refreshes the reviewed-capture Markdown index and offline screenshot gallery. Set catalogue and new-deck revision dates in Philippine Time; each capture retains its own date. Earlier decks keep their recorded revision dates. The renderer accepts \`--catalog\`, \`--root\`, \`--photos\`, \`--pptx\` and \`--readyOnly true\`.

For incremental builds, pass \`--incremental true --changed changed-names.json\` to the renderer, then pass that JSON file as the third argument to \`render-pdf.cjs\`. Unchanged exports are reused only when their source fingerprint and checked PDF/PowerPoint file hashes match. An interrupted PDF build remains pending and is rendered on the next run. The local verification cache is ignored by Git; a clean checkout performs a full first build.

Keep screenshot captures, content review and export verification separate. Before publishing, inspect visible fields, check all links and formats, add document-register rows, and update the changelog. Only the Product Owner approves and merges documentation changes.

---

← Previous: [Visual Guide](../VISUAL_GUIDE.md) · [Knowledge Base Home](../README.md) · [Getting Started](../GETTING_STARTED.md) · [FAQ](../FAQ.md) · Next: [Clinical and Operations Deck](03-clinical-and-operations-user-deck.md) →
`;
// Deck rows are relative to this hub rather than the nested guide directory.
hub=hub.replace(/\]\((\d{4}-[^)]+\.md)\)/g,'](persona-features/$1)').replace(/\]\(formats\//g,'](persona-features/formats/');
await fs.writeFile(path.join(root,'decks/04-persona-feature-library.md'),hub);
const identity=row=>JSON.stringify([row.application,row.persona,row.route,row.feature,row.variant]);
const contexts=new Map(catalogue.decks.map(row=>[identity(row),[row.scope,row.result].filter(Boolean).join(' ')]));
const searchableRows=coverage.map(row=>({...row,context:contexts.get(identity(row))}));
const data=JSON.stringify(searchableRows).replaceAll('<','\\u003c');
await fs.writeFile(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MH-Clinic short deck library</title><style>*{box-sizing:border-box}body{font:17px/1.5 Arial,sans-serif;color:#132b3b;background:#f6f8fa;max-width:1280px;margin:auto;padding:24px}a{color:#12685f}header{border-bottom:3px solid #12685f}h1{font-size:36px;line-height:1.15}.filters{display:flex;flex-wrap:wrap;gap:16px;padding:24px 0}label{display:grid;gap:6px;min-width:0;max-width:100%}input,select{font:inherit;padding:10px;min-height:44px;min-width:0;max-width:100%}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:20px}article{background:white;border:1px solid #cad6df;border-radius:10px;padding:20px}h2{font-size:22px;line-height:1.25}.meta{font-size:14px;color:#43596b}.pending{border-left:4px solid #98642b;padding-left:12px}.formats{display:flex;flex-wrap:wrap;gap:14px}a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a75716;outline-offset:3px}code{overflow-wrap:anywhere}footer{margin-top:36px;border-top:1px solid #cad6df;padding-top:16px}@media print{.filters{display:none}}</style></head><body><header><p>MHD-REF-08 · MH-Clinic · ${revised} · Fictional training examples</p><h1>One persona. One task. One short deck.</h1><p>${coverageSummary} Formats include Markdown, HTML, PDF and editable PowerPoint.</p><p><a href="../04-persona-feature-library.md">Library notes</a> · <a href="coverage.csv">Coverage CSV</a> · <a href="screenshots.html">Screenshot gallery</a> · <a href="../../README.md">Knowledge base</a></p></header><p>Download and extract the repository to browse HTML offline. Search by feature, workspace or role. Access depends on your actual permissions and assignment.</p><form class="filters" onsubmit="return false"><label>Find a task<input id="query" type="search" placeholder="Search a feature or workspace"></label><label>Persona<select id="persona"><option value="">All personas</option></select></label><label>Application<select id="application"><option value="">All applications</option></select></label>${statusFilter}</form><p id="count" role="status" aria-live="polite"></p><main id="cards" class="cards"></main><footer>Public demonstrations using synthetic data. A captured click does not prove success. Only the Product Owner approves and merges changes.</footer><script>const rows=${data};const by=id=>document.getElementById(id);const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));for(const [id,key] of [['persona','persona_name'],['application','application']])for(const value of [...new Set(rows.map(r=>r[key]))].sort()){const o=document.createElement('option');o.value=o.textContent=value;by(id).append(o)}
const tokens=text=>text.toLowerCase().match(/[\\p{L}\\p{N}]+/gu)??[];
const searchable=rows.map(row=>({
 row,
 text:tokens([row.feature,row.area,row.route,row.persona_name,row.context].join(' ')).join(' ')
}));
function render(){
 const input=by('query').value.trim().toLowerCase();
 const documentId=/^mhd-dck-\\d+$/.test(input);
 const query=tokens(input);
 const persona=by('persona').value;
 const application=by('application').value;
 const status=by('status')?.value;
 const matches=searchable.filter(({row,text})=>
   (!persona||row.persona_name===persona)&&
   (!application||row.application===application)&&
   (documentId?row.id?.toLowerCase()===input:query.every(term=>text.includes(term)))
 ).map(({row})=>row);
 const visible=matches.filter(row=>!status||(status==='exported'?row.exported:!row.exported));
 if(visible.length){
   by('count').textContent=visible.length.toLocaleString('en-US')+(visible.length===1?' matching path':' matching paths');
 }else if(status==='exported'&&matches.some(row=>!row.exported)){
   by('count').textContent='Matching paths are pending. Choose All planned paths to see them.';
 }else{
   by('count').textContent='No matching guides. Try fewer words or clear a filter.';
 }
 by('cards').innerHTML=visible.map(r=>{const name=r.file?.split('/').pop().replace(/\\.md$/,'');return '<article><p class="meta">'+escape(r.application)+' · '+escape(r.persona_name)+'</p><h2>'+escape(r.feature)+'</h2><p>'+escape(r.area)+'</p><p class="meta">Workspace: <code>'+escape(r.route)+'</code></p>'+(r.exported?'<p class="formats"><a href="'+name+'.md">Markdown</a><a href="formats/'+name+'.html">HTML</a><a href="formats/'+name+'.pdf">PDF</a><a href="formats/'+name+'.pptx">PowerPoint</a></p>':'<p class="pending">'+(r.missing_phases.length?'Screenshot capture pending: '+escape(r.missing_phases.join(', '))+'. ':'')+'Authoring or export review pending.</p>')+'</article>'}).join('')}document.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',render));render();</script></body></html>`);
console.log(JSON.stringify({exported:generated.length,planned:coverage.length}));
