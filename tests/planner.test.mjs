import test from "node:test";
import assert from "node:assert/strict";
import {regions,provinces,regionName,experiences,filterExperiences,makePlan,candidatesFor} from "../public/catalog.mjs";
import {validateInput,rankPlan} from "../lib/planner.mjs";
import handler from "../src/server/nomad-plan.mjs";
const input={region:"Архангай",days:3,interest:"food",conditions:"normal"};
test("21 provinces and 63 uniquely identified bilingual experiences",()=>{
  assert.equal(regions.length,21);assert.equal(new Set(regions).size,21);
  assert.equal(experiences.length,63);assert.equal(new Set(experiences.map(e=>e.id)).size,63);
  for(const province of provinces){
    assert.ok(province.en&&province.theme&&province.themeEn);
    assert.ok(province.lat>=41&&province.lat<=53&&province.lon>=87&&province.lon<=120);
    const activities=filterExperiences(province.name);assert.equal(activities.length,3);
    assert.ok(activities.every(e=>e.title&&e.titleEn&&e.detail&&e.detailEn));
    assert.ok(activities.some(e=>e.indoor));
    assert.equal(regionName(province.name,"en"),province.en);
  }
});
test("category, Mongolian and English search",()=>{
  assert.equal(filterExperiences("Архангай").length,3);
  assert.ok(filterExperiences("all","craft").every(e=>e.type==="craft"));
  assert.equal(filterExperiences("all","all","ааруул")[0].id,"ark-dairy");
  assert.equal(filterExperiences("Баян-Өлгий","all","embroidery")[0].id,"bo-embroidery");
  assert.equal(filterExperiences("all","all","Bayan-Ölgii").length,3);
  assert.equal(filterExperiences("all","all","Bayan-Olgii").length,3);
  assert.equal(filterExperiences("all","all","xyz").length,0);
});
test("all 21 provinces support all interests, lengths and conditions",async()=>{
  for(const region of regions)for(const interest of ["all","food","craft","life"])for(const days of [1,2,3])for(const conditions of ["normal","unknown","caution"]){
    const input={region,interest,days,conditions};assert.deepEqual(validateInput(input),input);
    const result=makePlan(input);assert.equal(result.length,days);
    assert.ok(result.filter(Boolean).every(e=>e.region===region&&(conditions!=="caution"||e.indoor)));
    if(conditions!=="caution")assert.ok(result.every(Boolean));
  }
  for(const region of regions){const res=await rankPlan({region,days:3,interest:"all",conditions:"normal"},{},()=>assert.fail());assert.equal(res.ids.length,3);}
});
test("plan matches preferred interest and region",()=>{const p=makePlan(input);assert.equal(p[0].id,"ark-dairy");assert.equal(p.length,3);assert.ok(p.every(e=>e.region==="Архангай"));});
test("caution excludes outdoors and leaves an unplanned day",()=>{const p=makePlan({...input,conditions:"caution"},["ark-pasture","uv-felt","ark-ger","ark-ger"]);assert.equal(p[0].id,"ark-ger");assert.ok(p[1].indoor);assert.equal(p[2],null);});
test("unknown conditions prioritize inside between equal interests",()=>{assert.deepEqual(candidatesFor({...input,interest:"life",conditions:"unknown"}).map(e=>e.id),["ark-ger","ark-pasture","ark-dairy"]);});
test("reject invalid inputs and discard extra fields",()=>{for(const v of [null,[],{...input,days:"3"},{...input,days:4},{...input,region:"unknown"},{...input,interest:"__proto__"}])assert.equal(validateInput(v),null);assert.deepEqual(validateInput({...input,extra:"ignored"}),input);});
test("missing key falls back without remote requests",async()=>{assert.deepEqual(await rankPlan(input,{},()=>assert.fail("no fetch")),{source:"rules",ids:["ark-dairy","ark-ger","ark-pasture"]});});
test("Gemini can only return known IDs",async()=>{const response=await rankPlan(input,{GEMINI_API_KEY:"mock",GEMINI_MODEL:"gemini-flash-latest"},async(url,opts)=>{
  assert.equal(url,"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent");
  assert.equal(opts.headers["x-goog-api-key"],"mock");assert.ok(!JSON.stringify(opts.body).includes("mock"));
  return Response.json({candidates:[{content:{parts:[{text:'["ark-ger","ark-dairy","ark-pasture"]'}]}}]});});
  assert.deepEqual(response,{source:"gemini",ids:["ark-ger","ark-dairy","ark-pasture"]});
});
test("invalid Gemini IDs, duplicates, unsupported model and service errors all fall back",async()=>{for(const raw of ['["ark-ger","ark-ger","ark-pasture"]','["ark-ger","ark-dairy","fake"]','not JSON']){const value=await rankPlan(input,{GEMINI_API_KEY:"mock"},async()=>Response.json({candidates:[{content:{parts:[{text:raw}]}}]}));assert.equal(value.source,"rules");}assert.equal((await rankPlan(input,{GEMINI_API_KEY:"mock"},()=>{throw Error("failure");})).source,"rules");assert.equal((await rankPlan(input,{GEMINI_API_KEY:"mock",GEMINI_MODEL:"../bad"},()=>assert.fail())).source,"rules");});
const request=(method="POST",body=input,headers={})=>({method,body,headers:{"content-type":"application/json",...headers}});
const response=()=>({code:200,headers:{},value:null,status(code){this.code=code;return this;},setHeader(k,v){this.headers[k]=v;},json(value){this.value=value;return this;}});
test("API guards cross-site, method, content type, input and size",async()=>{for(const [req,status] of [[request("GET"),405],[request("POST",input,{"sec-fetch-site":"cross-site"}),403],[request("POST",input,{"content-type":"text/plain"}),415],[request("POST",{...input,days:4}),400],[request("POST",input,{"content-length":"3000"}),413],[request("POST",{...input,extra:"a".repeat(3000)}),413]]){const res=response();await handler(req,res);assert.equal(res.code,status);assert.equal(res.headers["Cache-Control"],"no-store");}});

