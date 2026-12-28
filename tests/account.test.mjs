import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {publicAuthConfig} from "../src/server/auth-config.mjs";
import {userData,validPlan,cleanTrips} from "../public/account-data.mjs";
const config={SUPABASE_URL:"https://example.supabase.co",SUPABASE_PUBLISHABLE_KEY:"sb_publishable_example"};
test("auth endpoint exposes only valid HTTPS publishable settings",()=>{
  assert.deepEqual(publicAuthConfig({...config,SUPABASE_SERVICE_ROLE_KEY:"private"}),{url:config.SUPABASE_URL,key:config.SUPABASE_PUBLISHABLE_KEY});
  for(const env of [{},{...config,SUPABASE_URL:"http://example.com"},{...config,SUPABASE_URL:"https://u:p@example.com"},{...config,SUPABASE_PUBLISHABLE_KEY:"sb_secret_private"},{...config,SUPABASE_PUBLISHABLE_KEY:"eyJservice"}])assert.equal(publicAuthConfig(env),null);
});
const plan={input:{region:"Архангай",days:2,interest:"food",conditions:"normal"},source:"rules",ids:["ark-dairy","ark-ger"]};
test("invalid persisted plan data cannot break My Trips",()=>{
  assert.equal(validPlan(plan),true);
  assert.equal(validPlan({...plan,input:{...plan.input,days:500}}),false);
  assert.equal(validPlan({...plan,ids:null}),false);
  assert.equal(validPlan(null),false);
  assert.deepEqual(cleanTrips([{kind:"favorite",trip_key:"ark-dairy"},{kind:"favorite",trip_key:"unknown"},{kind:"plan",trip_key:"p",payload:plan},{kind:"plan",trip_key:"bad",payload:null}]).map(a=>a.trip_key),["ark-dairy","p"]);
});
test("private operations require identity and scope all reads/writes/deletes",async()=>{
  const calls=[];
  const client={from(table){const q={select(...x){calls.push([table,"select",...x]);return q;},eq(...x){calls.push([table,"eq",...x]);return q;},maybeSingle(){return q;},order(){return q;},upsert(v){calls.push([table,"upsert",v]);return q;},delete(){calls.push([table,"delete"]);return q;},then(resolve){return Promise.resolve({data:[],error:null}).then(resolve);}};return q;}};
  assert.throws(()=>userData(client,null),/Authentication required/);
  const db=userData(client,"user-a");
  await db.getProfile();await db.getTrips();
  await db.saveProfile({display_name:"A",country:"MN",language:"mn",interest:"food"});
  await db.add("favorite","ark-dairy");await db.add("plan","p",plan);await db.remove("favorite","ark-dairy");
  await assert.rejects(db.add("favorite","unknown"));
  assert.equal(calls.filter(c=>c[1]==="eq"&&c[2]==="user_id"&&c[3]==="user-a").length,3);
  assert.ok(calls.filter(c=>c[1]==="upsert").every(c=>c[2].user_id==="user-a"));
});
test("RLS SQL grants only authenticated users and protects inserts and updates",async()=>{
  const sql=await readFile(new URL("../supabase/migrations/001_nexus_accounts.sql",import.meta.url),"utf8");
  assert.equal((sql.match(/enable row level security/g)||[]).length,2);
  assert.match(sql,/revoke all on public.nexus_profiles, public.nexus_trips from public, anon, authenticated/);
  for(const table of ["profile","trip"]){
    for(const operation of ["select","insert","update","delete"]){
      assert.match(sql,new RegExp("create policy "+table+"_"+operation+" .*auth.uid\\(\\).*user_id"));
    }
    assert.match(sql,new RegExp("create policy "+table+"_update .*using .*with check"));
  }
});
test("PWA does not intercept auth API or other origins; private auth is not in public catalog",async()=>{
  const sw=await readFile(new URL("../public/sw.js",import.meta.url),"utf8");
  assert.match(sw,/url.origin!==self.location.origin/);assert.match(sw,/url.pathname.startsWith\("\/api\/"\)/);
  const app=await readFile(new URL("../public/app.mjs",import.meta.url),"utf8");
  assert.doesNotMatch(app,/write\("(favorites|plan)"/);
  assert.match(app,/if\(!requireAccount\(\)\)return/);
});
