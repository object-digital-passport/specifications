#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync, lstatSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const sourceHash = bytes => createHash("sha256").update(bytes).digest("hex");
const canonicalLocale = code => {
  try { return typeof code==="string" && Intl.getCanonicalLocales(code)[0] === code; } catch { return false; }
};
const safePath = p => typeof p === "string" && !p.includes("\\") && !p.startsWith("/") &&
  p.split("/").every(x => x && x !== "." && x !== "..") && !/[\x00-\x20:#?]/.test(p);
const unwrap = s => s === "—" ? null : s.replace(/^\x60|\x60$/g, "");
export function parseRegistry(text) {
  const section = text.split(/^## The table\s*$/m);
  if (section.length !== 2) throw Error("Missing or repeated translation table");
  const rows = [];
  for (const line of section[1].split("\n")) {
    if (/^## /.test(line)) break;
    if (!line.startsWith("|")) continue;
    const c = line.split("|").slice(1,-1).map(s=>s.trim());
    if (c[0] === "English document" || c.every(s=>/^:?-{3,}:?$/.test(s))) continue;
    if (c.length !== 5) throw Error("Expected five cells: "+line);
    const [en,locale,target,status,pin] = c.map(unwrap);
    rows.push({en,locale,target,status,pin});
  }
  if (!rows.length) throw Error("Empty translation registry");
  return rows;
}
const isMarkdown = p => p.endsWith(".md");
const covers = (pattern,p) => pattern.endsWith("/*") ? p.startsWith(pattern.slice(0,-1)) : p===pattern;
const namedForLocale = (p,l) => p.startsWith("docs/"+l+"/") ||
  p.endsWith("."+l+".md") || (p.startsWith("docs/wiki/") && p.endsWith("-"+l+".md"));

function walk(root,dir) {
  if (!existsSync(join(root,dir))) return [];
  return readdirSync(join(root,dir),{withFileTypes:true}).flatMap(e=>{
    const p=dir+"/"+e.name;
    return e.isDirectory()?walk(root,p):isMarkdown(p)?[p]:[];
  });
}
function inventory(root) {
  return [...readdirSync(root,{withFileTypes:true}).filter(e=>!e.isDirectory()&&isMarkdown(e.name)).map(e=>e.name),
    ...walk(root,"docs"),...walk(root,".github/profile")].sort();
}
function regularFile(root,p) {
  try {
    let cursor=root;
    const parts=p.split("/");
    for(let i=0;i<parts.length;i++){
      cursor=join(cursor,parts[i]);
      const stat=lstatSync(cursor);
      if(stat.isSymbolicLink() || (i===parts.length-1?!stat.isFile():!stat.isDirectory()))return false;
    }
    return true;
  }catch{return false;}
}
const identifiers = text => new Set([
  ...[...text.matchAll(/0x[0-9a-fA-F]{40}/g)].map(m=>m[0].toLowerCase()),
  ...[...text.matchAll(/\bv\d+\.\d+(?:\.\d+)?\b/g)].map(m=>m[0]),
  ...[...text.matchAll(/\x60+([A-Za-z_][A-Za-z0-9_]{2,})\x60+/g)].map(m=>m[1]).filter(w=>/_|[a-z][A-Z]|^[A-Z]{2,}[a-z]/.test(w))
]);
function lastCommit(root,p) {
  try{return Number(execFileSync("git",["log","-1","--format=%ct","--",p],{cwd:root,encoding:"utf8",stdio:["ignore","pipe","ignore"]}).trim())||null;}catch{return null;}
}
export function check(root,rows,{history=true}={}) {
  const errors=[],warnings=[],targets=new Set(),keys=new Set(),sources=new Set(),valid=[];
  const fail=(r,why)=>errors.push((r.en||r.target||"?")+" ["+r.locale+"]: "+why);
  for(const r of rows){
    const {en,locale,target,status,pin}=r;
    if(!canonicalLocale(locale)){fail(r,"invalid/noncanonical locale");continue;}
    const exclusion=typeof status==="string"&&status.startsWith("none: ")&&status.length>6;
    const wildcard=en?.endsWith("/*");
    if((en&&(!safePath(en)||(!isMarkdown(en)&&!wildcard)))||
       (target&&(!safePath(target)||!isMarkdown(target)))){fail(r,"invalid path");continue;}
    if(wildcard&&(!exclusion||locale!=="en"||target)){fail(r,"wildcard is only for English exclusions");continue;}
    const shape=status==="translated"?en&&target&&locale!=="en"&&!wildcard:
      status==="planned"?en&&!target&&locale!=="en"&&!wildcard:
      status==="original only"?!en&&target&&locale!=="en":
      exclusion?en&&!target:false;
    if(!shape){fail(r,"invalid status/path combination");continue;}
    if(status==="translated"){
      if(!(typeof pin==="string"&&(/^[0-9a-f]{64}$/.test(pin)||(pin==="legacy"&&locale==="ru")))){fail(r,"source SHA-256 required (legacy only for existing Russian entries)");continue;}
    }else if(pin!==null){fail(r,"unexpected source fingerprint");continue;}
    if(target&&(!namedForLocale(target,locale)||target===en)){fail(r,"target path must use the declared locale");continue;}
    if(en&&!wildcard&&!regularFile(root,en)){fail(r,"missing/nonregular English source");continue;}
    if(target&&!regularFile(root,target)){fail(r,"missing/nonregular translation");continue;}
    const key=(en||target)+"\0"+locale;
    if(keys.has(key)){fail(r,"duplicate source/locale");continue;}
    keys.add(key);
    if(target&&targets.has(target)){fail(r,"translation path already registered");continue;}
    if(target)targets.add(target);
    if(en&&!wildcard)sources.add(en);
    valid.push(r);
  }
  for(const p of targets)if(sources.has(p))errors.push(p+" is both source and translation");
  for(const p of inventory(root)){
    if(targets.has(p)||sources.has(p)||valid.some(r=>r.en?.endsWith("/*")&&covers(r.en,p)))continue;
    errors.push(p+" — missing translation registry entry");
  }
  for(const r of valid.filter(r=>r.status==="translated")){
    const {en,target,locale,pin}=r;
    const a=readFileSync(join(root,en)),b=readFileSync(join(root,target),"utf8");
    const warn=(kind,message)=>warnings.push({locale,target,kind,message});
    const missing=[...identifiers(a.toString("utf8"))].filter(id=>!identifiers(b).has(id));
    if(missing.length)warn("identifiers",missing.join(" "));
    if(pin==="legacy"){
      warn("unpinned","legacy translation; human review and source fingerprint not recorded");
      if(history){
        const ea=lastCommit(root,en),ta=lastCommit(root,target);
        if(ea&&ta&&ea>ta)warn("possible-stale","English file touched later; compare the source");
      }
    }else if(sourceHash(a)!==pin)warn("stale","English source fingerprint changed; review needed");
  }
  return {errors,warnings,translated:valid.filter(r=>r.status==="translated").length};
}
function main(){
  const args=process.argv.slice(2);
  if(args[0]==="--source-hash"){
    if(!safePath(args[1])||!regularFile(defaultRoot,args[1]))throw Error("Supply a repository-relative regular file");
    console.log(sourceHash(readFileSync(join(defaultRoot,args[1]))));return;
  }
  const pos=args.indexOf("--locale"),locale=pos<0?null:args[pos+1];
  if(pos>=0&&!canonicalLocale(locale))throw Error("Supply a canonical locale");
  const report=check(defaultRoot,parseRegistry(readFileSync(join(defaultRoot,"docs/TRANSLATIONS.md"),"utf8")));
  const warnings=report.warnings.filter(w=>!locale||w.locale===locale);
  for(const w of warnings)console.log(w.kind+" ["+w.locale+"] "+w.target+": "+w.message);
  for(const e of report.errors)console.error(e);
  console.log("check-translations: "+report.translated+" registered pairs; "+warnings.length+" review warning(s); "+report.errors.length+" error(s)");
  if(report.errors.length||(args.includes("--strict")&&warnings.length))process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main();
