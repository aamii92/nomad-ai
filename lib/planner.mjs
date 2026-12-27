import {regions,interests,candidatesFor} from "../public/catalog.mjs";
export function validateInput(value){
  if(!value||typeof value!=="object"||Array.isArray(value))return null;
  const {region,days,interest,conditions}=value;
  if(!regions.includes(region)||![1,2,3].includes(days)||!Object.hasOwn(interests,interest)||!["unknown","normal","caution"].includes(conditions))return null;
  return {region,days,interest,conditions};
}
export async function rankPlan(value,env=process.env,fetcher=fetch){
  const input=validateInput(value);if(!input)throw new TypeError("Invalid plan input");
  const candidates=candidatesFor(input).map(({id,type,indoor,title})=>({id,category:type,indoor,title}));
  const ids=candidates.map(e=>e.id),fallback={source:"rules",ids};
  if(!env.GEMINI_API_KEY||ids.length<2)return fallback;
  const model=env.GEMINI_MODEL||"gemini-flash-latest";
  if(!/^[a-zA-Z0-9._-]+$/.test(model))return fallback;
  try{
    const result=await fetcher("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{
      method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
      body:JSON.stringify({system_instruction:{parts:[{text:"Rank all candidate IDs by interest, indoor preference for unknown conditions, and variety. Return strictly a JSON array of all candidate IDs, each once. Never invent a venue, availability, contact, price, or weather forecast."}]},contents:[{role:"user",parts:[{text:JSON.stringify({input,candidates})}]}],generationConfig:{temperature:.2,responseMimeType:"application/json",maxOutputTokens:1024}}),
      cache:"no-store",signal:AbortSignal.timeout(18000)
    });
    if(!result.ok)return fallback;
    const data=await result.json();
    const raw=(data.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||"").join("").trim();
    const ordered=JSON.parse(raw);
    if(Array.isArray(ordered)&&ordered.length===ids.length&&new Set(ordered).size===ids.length&&ordered.every(id=>ids.includes(id)))return {source:"gemini",ids:ordered};
  }catch{}
  return fallback;
}
