import assert from "node:assert/strict";
import {existsSync,readFileSync,statSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {resolve,dirname} from "node:path";
const generated=["index.html","river/index.html","lake/index.html","sea/index.html","legal/index.html"];
const pages=[...generated,"coast/index.html","privacy/index.html","privacy.html","termini.html","abbonamenti.html","support.html","faq.html"];
const read=p=>readFileSync(p,"utf8");
const before=new Map(generated.map(p=>[p,read(p)]));
execFileSync(process.execPath,["scripts/build-site.mjs"]);
for(const p of generated)assert.equal(read(p),before.get(p),p+" is out of sync");
assert.equal(read("CNAME").trim(),"www.peskamo.com");
for(const p of pages){
 const html=read(p).replace(/<!--[\s\S]*?-->/g,"");
 assert.match(html,/<html\b[^>]*lang="it"/i,p);
 for(const [,value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)||value==="#")continue;
  const [url,hash]=value.split("#");
  const path=url?resolve(url.startsWith("/")?".":dirname(p),url.replace(/^\//,"").split("?")[0]):resolve(p);
  assert.ok(existsSync(path),p+" broken link "+value);
  const target=statSync(path).isDirectory()?resolve(path,"index.html"):path;
  assert.ok(existsSync(target),p+" missing index "+value);
  if(hash&&target.endsWith(".html"))assert.ok(read(target).includes('id="'+hash+'"'),p+" missing anchor "+value);
 }
}
for(const p of generated)assert.match(read(p),/rel="canonical" href="https:\/\/www\.peskamo\.com\//);
assert.match(read("index.html"),/com\.peskamo\.coast/);
assert.match(read("index.html"),/id6772815559/);
console.log("Site generation, domain, store links, internal routes and anchors passed.");
