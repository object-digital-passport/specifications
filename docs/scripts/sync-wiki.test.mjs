import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {buildSnapshot,plan,renderPage} from './sync-wiki.mjs';
const revision='a'.repeat(40);
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
function fixture(t){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'odp-wiki-test-'));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const wiki=path.join(root,'live');fs.mkdirSync(wiki);
 git(wiki,'init','-q');
 fs.writeFileSync(path.join(wiki,'Home.md'),'old content\n');
 fs.writeFileSync(path.join(wiki,'Legacy.md'),'keep me\n');
 git(wiki,'add','.');
 git(wiki,'-c','user.name=test','-c','user.email=test@example.invalid','commit','-qm','initial');
 return {root,wiki,head:git(wiki,'rev-parse','HEAD')};
}
test('real catalogue: all locale pages, navigation and image links',()=>{
 const root=path.resolve(import.meta.dirname,'../..');
 const cat=JSON.parse(fs.readFileSync(path.join(root,'docs/wiki-catalogue.json'),'utf8'));
 const snapshot=buildSnapshot(root,revision);
 assert.equal(Object.keys(snapshot).length,cat.pages.reduce((n,p)=>n+Object.keys(p.files).length,0)+3);
 assert.match(snapshot['Storage-and-Hosting.md'],/raw\.githubusercontent\.com\/object-digital-passport\/specifications\/a{40}\/docs\/assets\/hash-verification-en\.svg/);
 assert.match(snapshot['Home.md'],/\/wiki\/Home-ru/);
 assert.match(snapshot['_Sidebar.md'],/\/wiki\/Storage-and-Hosting/);
});
test('local link, fragment, image and code handling',t=>{
 const {root}=fixture(t);fs.mkdirSync(path.join(root,'docs/wiki'),{recursive:true});
 fs.writeFileSync(path.join(root,'docs/wiki/Home.md'),'home');
 fs.writeFileSync(path.join(root,'docs/asset.svg'),'svg');
 const text='[home](Home.md#start) ![a](../asset.svg)\n\x60[code](missing.md)\x60\n\x60\x60\x60\n[code](missing.md)\n\x60\x60\x60';
 const output=renderPage(text,root,'docs/wiki/Home.md',new Set(['docs/wiki/Home.md']),revision);
 assert.match(output,/\/wiki\/Home#start/);assert.match(output,/\/docs\/asset\.svg/);
 assert.match(output,/\[code\]\(missing\.md\)/);
 assert.throws(()=>renderPage('[bad](missing.md)',root,'docs/wiki/Home.md',new Set(),revision),/Broken/);
});
test('initial automatic run previews; unmanaged content retained',t=>{
 const {wiki}=fixture(t);assert.equal(plan(wiki,{'Home.md':'new\n'},revision,'auto').publish,false);
 assert.equal(fs.readFileSync(path.join(wiki,'Legacy.md'),'utf8'),'keep me\n');
});
test('initial approval bound to both revisions',t=>{
 const {wiki,head}=fixture(t);
 assert.throws(()=>plan(wiki,{'Home.md':'new\n'},revision,'apply',head,'b'.repeat(40)),/Approval/);
 assert.equal(plan(wiki,{'Home.md':'new\n'},revision,'apply',head,revision).publish,true);
});
test('automatic sync stops on live edits; permits clean updates',t=>{
 const {wiki,head}=fixture(t);
 plan(wiki,{'Home.md':'new\n'},revision,'apply',head,revision);
 git(wiki,'-c','user.name=test','-c','user.email=test@example.invalid','commit','-qm','baseline');
 assert.equal(plan(wiki,{'Home.md':'updated\n'},revision,'auto').publish,true);
 git(wiki,'reset','--hard','HEAD');
 fs.writeFileSync(path.join(wiki,'Home.md'),'manual edit\n');
 git(wiki,'add','Home.md');
 git(wiki,'-c','user.name=test','-c','user.email=test@example.invalid','commit','-qm','manual');
 const result=plan(wiki,{'Home.md':'updated\n'},revision,'auto');
 assert.equal(result.publish,false);assert.match(result.issues.join('\n'),/Live edit/);
});
