import {rankPlan,validateInput} from "../../lib/planner.mjs";
export default async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({detail:"POST шаардлагатай."});}
  if(req.headers["sec-fetch-site"]==="cross-site")return res.status(403).json({detail:"Зөвшөөрөгдөөгүй хүсэлт."});
  if(!String(req.headers["content-type"]||"").toLowerCase().startsWith("application/json"))return res.status(415).json({detail:"JSON шаардлагатай."});
  try{
    if(Number(req.headers["content-length"])>2048)return res.status(413).json({detail:"Хэт урт хүсэлт."});
    const body=typeof req.body==="string"?JSON.parse(req.body):req.body;
    if(JSON.stringify(body??null).length>2048)return res.status(413).json({detail:"Хэт урт хүсэлт."});
    const input=validateInput(body);
    if(!input)return res.status(400).json({detail:"Буруу сонголт."});
    return res.status(200).json(await rankPlan(input));
  }catch{return res.status(400).json({detail:"Буруу хүсэлт."});}
}

