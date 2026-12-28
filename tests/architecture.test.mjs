import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import test from "node:test";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Next App Router owns homepage and APIs without static-export configuration",async()=>{
  const [pkg,vercel,page,auth,planner]=await Promise.all(["package.json","vercel.json","src/app/page.tsx","src/app/api/auth-config/route.ts","src/app/api/nomad-plan/route.ts"].map(read));
  assert.match(JSON.parse(pkg).scripts.build,/next build/);
  assert.equal(JSON.parse(vercel).framework,"nextjs");
  assert.equal(JSON.parse(vercel).outputDirectory,undefined);
  assert.match(page,/LandingContent/);assert.match(page,/DiscoveryBootstrap/);
  assert.match(auth,/force-dynamic/);assert.match(auth,/no-store/);
  assert.match(planner,/readLimited/);assert.match(planner,/maxDuration=25/);
});
test("offline shell shares React layout and cache cannot include private future routes",async()=>{
  const [shell,worker,generator]=await Promise.all(["public/offline.html","public/sw.js","scripts/prepare-assets.tsx"].map(read));
  for(const id of ["experience-list","knowledge-list","planner","account-dialog"])assert.ok(shell.includes('id="'+id+'"'));
  assert.match(generator,/renderToStaticMarkup\(<LandingContent\/>\)/);
  assert.match(worker,/url.pathname!=="\/" && url.pathname!=="\/offline.html"/);
  assert.match(worker,/caches.match\("\/offline.html"/);
  assert.doesNotMatch(worker,/SHELL=\["\/",/);
});
