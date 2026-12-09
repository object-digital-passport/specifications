import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { check, parseRegistry, sourceHash } from "./check-translations.mjs";
const en="docs/wiki/Home.md",fr="docs/wiki/Home-fr.md",zh="docs/zh-Hans/GUIDE.md";
const content="# Home\nv0.7 and "+String.fromCharCode(96)+"dataHash"+String.fromCharCode(96)+"\n";
const put=(root,p,s)=>{mkdirSync(dirname(join(root,p)),{recursive:true});writeFileSync(join(root,p),s)};
const row=(locale,target,pin=sourceHash(content),source=en)=>({en:source,locale,target,status:"translated",pin});
function fixture(fn){
 const root=mkdtempSync(join(tmpdir(),"odp-i18n-"));
 try{put(root,en,content);put(root,fr,content);put(root,zh,content);fn(root,[row("fr",fr),row("zh-Hans",zh)]);}
 finally{rmSync(root,{recursive:true,force:true});}
}
test("multiple locales share the same source, no hardcoded language",()=>fixture((r,rows)=>{
 const result=check(r,rows,{history:false});assert.deepEqual(result.errors,[]);assert.deepEqual(result.warnings,[]);assert.equal(result.translated,2);
}));
test("new source bytes detected even when translation is edited later",()=>fixture((r,rows)=>{
 put(r,en,content+"new");put(r,fr,content+"later edit");
 const result=check(r,rows,{history:false});assert.equal(result.warnings.filter(w=>w.kind==="stale").length,2);
}));
test("missing technical identifier is a warning",()=>fixture((r,rows)=>{
 put(r,fr,"# Accueil\n");assert.ok(check(r,rows,{history:false}).warnings.some(w=>w.kind==="identifiers"));
}));
test("unregistered, duplicate, noncanonical locale and missing pin fail",()=>fixture((r,rows)=>{
 assert.ok(check(r,rows.slice(0,1)).errors.some(e=>e.includes("missing translation registry")));
 assert.ok(check(r,[...rows,rows[0]]).errors.some(e=>e.includes("duplicate")));
 assert.ok(check(r,[row("zh-hans",zh),rows[0]]).errors.some(e=>e.includes("noncanonical")));
 assert.ok(check(r,[row("fr",fr,"legacy"),rows[1]]).errors.some(e=>e.includes("SHA-256")));
}));
test("path traversal, missing files and symlinks fail",()=>fixture((r,rows)=>{
 assert.ok(check(r,[row("fr","../x.fr.md"),rows[1]]).errors.some(e=>e.includes("invalid path")));
 assert.ok(check(r,[row("fr","docs/fr/no.md"),rows[1]]).errors.some(e=>e.includes("missing/nonregular")));
 rmSync(join(r,fr));symlinkSync(join(r,en),join(r,fr));
 assert.ok(check(r,rows).errors.some(e=>e.includes("nonregular")));
}));
test("parse five-column inventory; legacy pin stays visibly unverified",()=>{
 const s="## The table\n\n| English document | Locale | Translation | Status | Source SHA-256 |\n| --- | --- | --- | --- | --- |\n| "+en+" | ru | docs/wiki/Home-ru.md | translated | legacy |\n";
 const [x]=parseRegistry(s);assert.equal(x.pin,"legacy");assert.equal(x.locale,"ru");
});
