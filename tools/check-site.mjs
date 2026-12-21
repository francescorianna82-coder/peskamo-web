import {readFileSync,existsSync,statSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
execFileSync(process.execPath,["tools/render-site.mjs","--check"],{stdio:"inherit"});
const root=process.cwd();
const routes=["index.html","coast/index.html","sea/index.html","river/index.html","lake/index.html","legal/index.html","account-deletion/index.html","privacy.html","termini.html","support.html","faq.html","abbonamenti.html","privacy/index.html","termini/index.html","terms/index.html","support/index.html","faq/index.html","abbonamenti/index.html"];
assert.equal(readFileSync("CNAME","utf8").trim(),"www.peskamo.com");
for(const path of routes){
 const html=readFileSync(path,"utf8");
 assert.match(html,/^<!doctype html>/i,path);
 assert.match(html,/<link rel="canonical"/,path);
 for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(?:[a-z]+:|\/\/|#)/i.test(value))continue;
  const [clean]=value.split(/[?#]/);
  if(!clean)continue;
  let target=clean.startsWith("/")?resolve(root,"."+clean):resolve(root,dirname(path),clean);
  assert.ok(existsSync(target),path+": missing "+value);
  if(statSync(target).isDirectory())assert.ok(existsSync(resolve(target,"index.html")),path+": no directory index "+value);
 }
}
for(const app of ["sea","lake","river"]){const html=readFileSync(app+"/index.html","utf8");assert.match(html,/In sviluppo/);assert.doesNotMatch(html,/https:\/\/(?:apps\.apple\.com|play\.google\.com)/);}
const coast=readFileSync("coast/index.html","utf8");
assert.match(coast,/id6772815559/);
assert.match(coast,/com\.peskamo\.coast/);
const home=readFileSync("index.html","utf8");
assert.match(home,/name="newsletter_consent" value="yes" required/);
console.log("Site checks passed:",routes.length,"routes");
