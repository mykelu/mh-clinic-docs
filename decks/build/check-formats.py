"""Check offline deck files, editable PowerPoint parts and screenshot integrity."""
import datetime,argparse,hashlib,json,pathlib,posixpath,re,subprocess,urllib.parse,xml.etree.ElementTree as ET,zipfile
p=argparse.ArgumentParser();p.add_argument('root',type=pathlib.Path);p.add_argument('--wiki',type=pathlib.Path);a=p.parse_args();root=a.root.resolve();lib=root/'decks/persona-features'
generated=json.loads((lib/'generated.json').read_text());photos=json.loads((lib/'photo-selections.json').read_text());failures=[]
def check(value,label):
 if not value:failures.append(label)
register=(root/'DOCUMENT_REGISTER.md').read_text()
decisions_file=lib/'coverage-decisions.json'
if decisions_file.is_file():
 coverage=json.loads((lib/'coverage.json').read_text());keys={x['plan_key'] for x in coverage}
 decisions=json.loads(decisions_file.read_text())
 for decision in decisions['decisions']:
  target=decision['target'];matches=[x for x in coverage if x['application']==decision['application'] and x['persona']==decision['persona'] and all(x[k]==target[k] for k in ['route','feature','variant'])]
  label=decision['persona']+' / '+target['feature']
  check(len(matches)==1 and matches[0]['exported'],'consolidation target exported: '+label)
  check(bool(decision.get('reason')),'consolidation reason: '+label)
  check(all(x['plan_key'] not in keys for x in decision['source_paths']),'consolidation duplicate retained: '+label)
def check_document(file,base):
 text=file.read_text();lines=text.splitlines();label=str(file.relative_to(base))
 check(len(re.findall(r'^# ',text,re.M))==1,'document H1: '+label)
 check(len(lines)>4 and lines[2].startswith('> **Navigation:**'),'navigation order: '+label)
 match=re.search(r'^> \*\*Doc ID:\*\* `(MHD-[A-Z]+-\d+)` · \*\*Type:\*\* (?:Tutorial|How-to guide|Reference|Explanation) · \*\*Audience:\*\* .+ · \*\*Revised:\*\* (\d{1,2} [A-Za-z]+ \d{4}) · All examples use synthetic data\.$',text,re.M)
 check(bool(match),'document metadata: '+label)
 if match:
  try: revision=datetime.datetime.strptime(match[2],'%d %B %Y').strftime('%Y-%m-%d')
  except ValueError: revision='invalid';check(False,'invalid revision date: '+label)
  check(len(re.findall(r'^\| `'+re.escape(match[1])+r'` \|.*\| '+revision+r' \|$',register,re.M))==1,'register row and revision: '+label)
 check('← Previous:' in text and 'Next:' in text,'navigation footer: '+label)
 last=1
 for heading in re.finditer(r'^(#{1,6}) ',text,re.M):
  level=len(heading[1]);check(level<=last+1,'heading order: '+label);last=level
 for target in re.findall(r'\]\(([^)]+)\)',text):
  if urllib.parse.urlsplit(target).scheme or target.startswith('#'):continue
  target=urllib.parse.unquote(target.split('#')[0]);candidate=(file.parent/target).resolve()
  if base!=root and not candidate.suffix:candidate=candidate.with_suffix('.md')
  check(candidate.is_file(),'document link: '+label+' -> '+target)
for name in ['README.md','INDEX.md','VISUAL_GUIDE.md','FAQ.md','GLOSSARY.md','DOCUMENT_REGISTER.md','CHANGELOG.md','decks/04-persona-feature-library.md']:
 check_document(root/name,root)
if a.wiki:
 for name in ['Home.md','FAQ.md','Changelog.md','Short-Deck-Library.md']:check_document(a.wiki/name,a.wiki)
for photo in photos:
 f=root/photo['file'];check(f.is_file(),'missing photo: '+photo['file'])
 if f.is_file():check(hashlib.sha256(f.read_bytes()).hexdigest()==photo['sha256'],'photo changed after review: '+photo['file'])
 check(photo.get('reviewed') is True,'unchecked photo: '+photo['file'])
for guide in generated:
 stem=guide['name'];md=lib/(stem+'.md');text=md.read_text()
 check_document(md,root)
 check(len(re.findall(r'^# ',text,re.M))==1,'one H1: '+stem)
 check('## Agenda' in text and text.index('## Agenda')<text.index('## Slide 1:'),'agenda order: '+stem)
 check('## Summary & Next Steps' in text and text.index('## Summary & Next Steps')>text.index('## Slide 6:'),'summary order: '+stem)
 check(re.search(r'> \*\*Doc ID:\*\* `'+re.escape(guide['id'])+r'` · \*\*Type:\*\* Explanation · \*\*Audience:\*\* .+ · \*\*Revised:\*\* (\d{1,2} [A-Za-z]+ \d{4}) · All examples use synthetic data\.',text),'header metadata: '+stem)
 for target in re.findall(r'\]\(([^)]+)\)',text):
  if urllib.parse.urlsplit(target).scheme or target.startswith('#'):continue
  target=urllib.parse.unquote(target.split('#')[0]);check((md.parent/target).resolve().is_file(),'broken Markdown link: '+stem+' -> '+target)
 for ext in ['html','pdf','pptx']:check((lib/'formats'/(stem+'.'+ext)).is_file(),'missing '+ext+': '+stem)
 pdf=lib/'formats'/(stem+'.pdf')
 if pdf.is_file():
  info=subprocess.run(['pdfinfo',str(pdf)],capture_output=True,text=True,check=True).stdout
  check(bool(re.search(r'^Pages:\s+6$',info,re.M)),'six PDF pages: '+stem)
  plaintext=subprocess.run(['pdftotext',str(pdf),'-'],capture_output=True,text=True,check=True).stdout
  title_found=guide['feature'] in re.sub(r'\s+',' ',plaintext)
  if not title_found:
   # Poppler can join a wrapped hyphenated heading differently in reading order.
   first_page=subprocess.run(['pdftotext','-f','1','-l','1','-layout',str(pdf),'-'],capture_output=True,text=True,check=True).stdout
   wrapped_title=re.sub(r'(?<=\w)-[ \t]*\n[ \t]*(?=\w)','-',first_page)
   title_found=guide['feature'] in re.sub(r'\s+',' ',wrapped_title)
  check(title_found,'PDF text: '+stem)
  urls=subprocess.run(['pdfinfo','-url',str(pdf)],capture_output=True,text=True,check=True).stdout
  check(not re.search(r'file:|/work/|/workspace/|/var/tmp/',urls),'local PDF hyperlink: '+stem)
  if '](../../GLOSSARY.md)' in text:check('https://github.com/mykelu/mh-clinic-docs/blob/' in urls,'public PDF glossary reference: '+stem)
 with zipfile.ZipFile(lib/'formats'/(stem+'.pptx')) as z:
  names=set(z.namelist());slides=[n for n in names if re.fullmatch(r'ppt/slides/slide\d+\.xml',n)];check(len(slides)==6,'six editable PPTX slides: '+stem)
  runs=0
  for n in slides:
   xml=ET.fromstring(z.read(n));runs+=len(xml.findall('.//{http://schemas.openxmlformats.org/drawingml/2006/main}t'))
  check(runs>=20,'editable text missing: '+stem)
  for name in names:
   if name.endswith('.rels'):
    base=posixpath.dirname(posixpath.dirname(name)) if '/_rels/' in name else ''
    for rel in ET.fromstring(z.read(name)):
     target=rel.get('Target','')
     if rel.get('TargetMode')=='External':check(not target.startswith('file:'),'local hyperlink: '+stem);continue
     full=posixpath.normpath(posixpath.join(base,urllib.parse.unquote(target))).lstrip('/')
     check(full in names,'missing PPTX relationship: '+stem+' -> '+full)
   if name.endswith('.xml'):
    xmltext=z.read(name).decode('utf8')
    check(not re.search(r'\.ts\.net\b|/var/tmp/|/workspace/',xmltext),'private path or host in PPTX: '+stem)
check(len({g['id'] for g in generated})==len(generated),'duplicate document IDs')
print(json.dumps({'guides':len(generated),'reviewed_photos':len(photos),'checked_formats':['Markdown','HTML presence','PDF pages and text','editable PPTX and relationships'],'failures':failures},indent=2))
raise SystemExit(bool(failures))
