import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const file=path=>readFile(new URL("../public/"+path,import.meta.url));
test("Nexus AI uses one name across HTML and both locales",async()=>{
  const [html,app,translations]=await Promise.all(["offline.html","app.mjs","i18n.mjs"].map(async p=>(await file(p)).toString()));
  assert.match(html,/<title>Nexus AI —/);
  assert.match(html,/<strong>Nexus <span class="brand-accent">AI<\/span><\/strong>/);
  assert.match(html,/<meta name="apple-mobile-web-app-title" content="Nexus AI">/);
  assert.match(app,/Nexus AI — Nomadic cultural travel/);
  assert.match(translations,/Nexus AI · Social Innovation Challenge/);
  for(const content of [html,app,translations])assert.doesNotMatch(content,/Polaris Nomad/i);
  assert.match(app,/"polaris_nomad_v1_"/);
});
test("Nexus AI PWA name, identity, local icons and cache version",async()=>{
  const manifest=JSON.parse(await file("manifest.webmanifest"));
  assert.equal(manifest.name,"Nexus AI");
  assert.equal(manifest.short_name,"Nexus AI");
  assert.equal(manifest.id,"/");
  assert.equal(manifest.scope,"/");
  const sw=(await file("sw.js")).toString();
  assert.match(sw,/nomad-shell-v5/);
  for(const [path,size] of [...manifest.icons.map(icon=>[icon.src.slice(1),Number(icon.sizes.split("x")[0])]),["icons/apple-touch-icon.png",180],["icons/badge-72.png",72]]){
    const image=await file(path);
    assert.equal(image.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    assert.equal(image.readUInt32BE(16),size);assert.equal(image.readUInt32BE(20),size);
    if(size!==72)assert.ok(sw.includes("/"+path));
  }
});

