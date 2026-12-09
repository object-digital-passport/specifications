import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const REPO='object-digital-passport/specifications';
const BASE='https://github.com/'+REPO;
const STATE='.odp-wiki-sync.json';
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const validName=s=>/^[A-Za-z0-9_][A-Za-z0-9_.-]*\.md$/.test(s);
const validRev=s=>/^[a-f0-9]{40}$/.test(s);
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
function regular(file){
 const stat=fs.lstatSync(file,{throwIfNoEntry:false});
 if(stat&&!stat.isFile())throw Error('Not a regular file: '+file);
 return Boolean(stat);
}
function target(url,root,source,pages,revision,image){
 if(/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(url))return url;
 const [,local,fragment='']=url.match(/^([^#?]+)(.*)$/)||[];
 if(!local)throw Error('Unsupported local link: '+url);
 const resolved=path.resolve(root,path.dirname(source),decodeURIComponent(local));
 const rel=path.relative(root,resolved).split(path.sep).join('/');
 if(rel.startsWith('../')||path.isAbsolute(rel)||!fs.existsSync(resolved))throw Error('Broken local link: '+source+' -> '+url);
 if(!image&&pages.has(rel))return BASE+'/wiki/'+encodeURIComponent(path.basename(rel,'.md'))+fragment;
 const encoded=rel.split('/').map(encodeURIComponent).join('/');
 return image?'https://raw.githubusercontent.com/'+REPO+'/'+revision+'/'+encoded+fragment:
 BASE+'/'+(fs.statSync(resolved).isDirectory()?'tree':'blob')+'/'+revision+'/'+encoded+fragment;
}
export function renderPage(text,root,source,pages,revision){
 let fence=null;
 return text.split('\n').map(line=>{
  const start=line.match(/^\s{0,3}([~\x60]{3,})/);
  if(start&&(!fence||start[1][0]===fence[0]&&start[1].length>=fence.length)){fence=fence?null:start[1];return line;}
  if(fence)return line;
  return line.replace(/(\x60+[^\x60]*\x60+)|(!?\[[^\]\n]*\]\()([^\s)]+)(\))|(\b(src|href)=")([^"]+)(")/g,
  (all,code,before,url,after,html,attr,value,end)=>code?all:before?
    before+target(url,root,source,pages,revision,before.startsWith('!'))+after:
    html+target(value,root,source,pages,revision,attr==='src')+end);
 }).join('\n');
}
export function buildSnapshot(root,revision){
 if(!validRev(revision))throw Error('Expected exact source SHA');
 const cat=JSON.parse(fs.readFileSync(path.join(root,'docs/wiki-catalogue.json'),'utf8'));
 const sources=[...cat.pages.flatMap(p=>Object.values(p.files).map(f=>'docs/'+f)),'docs/wiki/README.md','docs/wiki/_Sidebar.md','docs/wiki/_Footer.md'];
 const pages=new Set(sources);
 if(pages.size!==sources.length)throw Error('Duplicate Wiki source');
 const output={};
 for(const source of sources){
  const name=path.basename(source);
  if(source!=='docs/wiki/'+name||!validName(name)||Object.hasOwn(output,name))throw Error('Invalid Wiki page: '+source);
  const file=path.join(root,source);
  if(!regular(file))throw Error('Missing source: '+source);
  output[name]=renderPage(fs.readFileSync(file,'utf8'),root,source,pages,revision);
 }
 return output;
}
export function plan(wiki,output,revision,mode,approvedWiki='',approvedSource=''){
 if(!['plan','auto','apply'].includes(mode))throw Error('Unknown mode');
 if(git(wiki,'status','--porcelain'))throw Error('Wiki clone must be clean');
 const head=git(wiki,'rev-parse','HEAD');
 const stateFile=path.join(wiki,STATE);
 const previous=regular(stateFile)?JSON.parse(fs.readFileSync(stateFile,'utf8')):null;
 if(previous&&(previous.version!==1||!validRev(previous.source)||!previous.files||typeof previous.files!=='object'||Array.isArray(previous.files)))throw Error('Invalid sync state');
 if(mode==='apply'&&(approvedWiki!==head||approvedSource!==revision))throw Error('Approval must match exact Wiki HEAD and source SHA');
 const issues=[];
 if(previous){
  for(const [name,hash] of Object.entries(previous.files)){
   if(!validName(name)||!/^[a-f0-9]{64}$/.test(hash))throw Error('Invalid managed entry');
   const file=path.join(wiki,name);
   if(!Object.hasOwn(output,name))issues.push('Managed page removed from catalogue: '+name);
   if(!regular(file)||sha(fs.readFileSync(file))!==hash)issues.push('Live edit or deletion: '+name);
  }
  for(const [name,bytes] of Object.entries(output)){
   const file=path.join(wiki,name);
   if(!Object.hasOwn(previous.files,name)&&regular(file)&&sha(fs.readFileSync(file))!==sha(bytes))issues.push('New page collision: '+name);
  }
 }
 const unknown=fs.readdirSync(wiki).filter(n=>n!=='.git'&&n!==STATE&&!Object.hasOwn(output,n));
 console.log('Source revision: '+revision+'\nWiki HEAD: '+head);
 console.log('Managed files: '+Object.keys(output).length+'; retained unmanaged entries: '+unknown.join(', '));
 if(issues.length)console.log(issues.join('\n'));
 const publish=mode==='apply'||mode==='auto'&&Boolean(previous)&&issues.length===0;
 if(mode==='auto'&&!publish)console.log('PUBLICATION HELD: review the diff and approve both revisions.');
 for(const [name,bytes] of Object.entries(output)){
  if(!validName(name))throw Error('Invalid output name');
  const file=path.join(wiki,name);
  regular(file);
  fs.writeFileSync(file,bytes);
 }
 const files=Object.fromEntries(Object.entries(output).map(([name,bytes])=>[name,sha(bytes)]));
 if(!previous||JSON.stringify(previous.files)!==JSON.stringify(files))fs.writeFileSync(stateFile,JSON.stringify({version:1,source:revision,files},null,2)+'\n');
 execFileSync('git',['add','--',...Object.keys(output),STATE],{cwd:wiki});
 console.log(git(wiki,'diff','--cached','--stat'));
 console.log(git(wiki,'diff','--cached','--',...Object.keys(output)));
 return {publish,issues,head,files:Object.keys(output).length};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [wiki,mode='plan',approvedWiki='',approvedSource='']=process.argv.slice(2);
 if(!wiki)throw Error('Expected temporary Wiki clone');
 const revision=git(ROOT,'rev-parse','HEAD');
 if(git(ROOT,'status','--porcelain','--untracked-files=no'))throw Error('Source checkout must be clean');
 const result=plan(path.resolve(wiki),buildSnapshot(ROOT,revision),revision,mode,approvedWiki,approvedSource);
 if(result.publish){
  if(git(wiki,'diff','--cached','--name-only')){
   execFileSync('git',['-c','user.name=ODP Wiki Sync','-c','user.email=41898282+github-actions[bot]@users.noreply.github.com','commit','-m','wiki: sync reviewed source '+revision],{cwd:wiki,stdio:'inherit'});
   execFileSync('git',['push','origin','HEAD'],{cwd:wiki,stdio:'inherit'});
  }
  console.log('Published or already current. Wiki HEAD: '+git(wiki,'rev-parse','HEAD'));
 }else{
  console.log('Preview only; remote Wiki unchanged.');
  if(mode==='auto'&&result.issues.length)process.exitCode=1;
 }
}
