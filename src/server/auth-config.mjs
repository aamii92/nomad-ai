// Only a public Supabase key may be returned. Never expose service-role credentials.
export function publicAuthConfig(env=process.env){
  const key=env.SUPABASE_PUBLISHABLE_KEY?.trim();
  try{
    const url=new URL(env.SUPABASE_URL);
    if(url.protocol!=="https:"||url.username||url.password||url.pathname!=="/"||url.search||url.hash||!/^sb_publishable_[\w-]+$/.test(key||""))return null;
    return {url:url.origin,key};
  }catch{return null;}
}
export default function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({});}
  return res.status(200).json(publicAuthConfig()||{});
}
