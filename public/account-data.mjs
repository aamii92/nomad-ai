import {experiences,makePlan} from "./catalog.mjs";
export function validPlan(plan){
  if(!plan||typeof plan!=="object"||!Array.isArray(plan.ids)||plan.ids.length>3||!plan.ids.every(id=>typeof id==="string")||!["rules","gemini"].includes(plan.source))return false;
  try{makePlan(plan.input,plan.ids);return true;}catch{return false;}
}
export function cleanTrips(rows){
  return (Array.isArray(rows)?rows:[]).filter(row=>row&&typeof row.trip_key==="string"&&(
    row.kind==="favorite"&&experiences.some(e=>e.id===row.trip_key)||
    row.kind==="plan"&&validPlan(row.payload)));
}
export function userData(client,userId){
  if(!userId)throw Error("Authentication required");
  const check=({data,error})=>{if(error)throw error;return data;};
  return {
    async getProfile(){return check(await client.from("nexus_profiles").select("display_name,country,language,interest").eq("user_id",userId).maybeSingle());},
    async saveProfile(profile){check(await client.from("nexus_profiles").upsert({user_id:userId,display_name:profile.display_name,country:profile.country,language:profile.language,interest:profile.interest},{onConflict:"user_id"}));},
    async getTrips(){return cleanTrips(check(await client.from("nexus_trips").select("kind,trip_key,payload,saved_at").eq("user_id",userId).order("saved_at",{ascending:false})));},
    async add(kind,tripKey,payload={}){
      if(kind==="favorite"&&!experiences.some(e=>e.id===tripKey)||kind==="plan"&&!validPlan(payload)||!["favorite","plan"].includes(kind))throw Error("Invalid trip");
      check(await client.from("nexus_trips").upsert({user_id:userId,kind,trip_key:tripKey,payload,saved_at:new Date().toISOString()},{onConflict:"user_id,kind,trip_key"}));
    },
    async remove(kind,tripKey){check(await client.from("nexus_trips").delete().eq("user_id",userId).eq("kind",kind).eq("trip_key",tripKey));}
  };
}
