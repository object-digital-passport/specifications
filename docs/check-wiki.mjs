import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const review = path.join(root, 'docs');
const cat = JSON.parse(fs.readFileSync(path.join(review,'wiki-catalogue.json'),'utf8'));
const spec = fs.readFileSync(path.join(root,'SPEC.md'),'utf8');
const anchors = new Set(spec.split('\n').filter(s => /^#{1,6} /.test(s)).map(s=>s.replace(/^#+ /,'').toLowerCase().replace(/[^\p{L}\p{N}\p{M}_ -]/gu,'').replace(/ /g,'-')));
const seen=new Set();
for (const p of cat.pages) {
 if(seen.has(p.id)) throw Error('Duplicate page '+p.id); seen.add(p.id);
 const a=p.normative.split('#')[1]; if(!anchors.has(a))throw Error('Unknown SPEC anchor '+a);
 if(!p.files.en||!p.files.ru)throw Error('Missing established EN/RU pair '+p.id);
 for(const lang of Object.keys(p.files)){
  if(Intl.getCanonicalLocales(lang)[0]!==lang||!p.titles[lang])throw Error('Invalid locale/title '+lang);
  const file=path.join(review,p.files[lang]);
  const s=fs.readFileSync(file,'utf8');
  for(const [other,otherFile] of Object.entries(p.files)){
   if(other!==lang&&!s.includes(']('+path.basename(otherFile)+')'))throw Error('Missing language link '+other+' in '+file);
  }
  if(!s.includes('v0.7')||!s.includes(cat.normativeRevision))throw Error('Metadata/pair missing '+file);
  for(const m of s.matchAll(/\]\(([^)]+\.md)(?:#[^)]*)?\)/g)){
   if(!/^https?:/.test(m[1])&&!fs.existsSync(path.resolve(path.dirname(file),m[1])))throw Error('Missing local link '+m[1]+' in '+file);
  }
 }
}
const idx=fs.readFileSync(path.join(root,'llms.txt'),'utf8');
for(const m of idx.matchAll(/\]\(([^)]+)\)/g)) if(!/^https?:/.test(m[1])&&!fs.existsSync(path.resolve(root,m[1])))throw Error('Missing index link '+m[1]);
const sidebar=fs.readFileSync(path.join(review,'wiki/_Sidebar.md'),'utf8');
for(const p of cat.pages) for(const f of Object.values(p.files)) if(!sidebar.includes(']('+path.basename(f)+')'))throw Error('Missing sidebar page '+f);
console.log('OK: '+cat.pages.length+' page groups, language links, anchors, local links and index');
if(process.argv.includes('--full')){
 const text=cat.pages.map(p=>fs.readFileSync(path.join(review,p.files.en),'utf8').replace(/\]\(([^)]+\.md)(#[^)]*)?\)/g,(m,f,a='')=>/^https?:/.test(f)?m:'](https://github.com/object-digital-passport/specifications/blob/main/docs/wiki/'+f+a+')')).join('\n\n---\n\n');
 fs.writeFileSync(path.join(root,'llms-full.txt'),idx+'\n\n'+text);
 console.log('Generated optional English llms-full.txt (repository snapshot; do not commit stale copy)');
}
