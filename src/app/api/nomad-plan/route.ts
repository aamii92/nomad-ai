import handler from "../../../server/nomad-plan.mjs";
export const dynamic="force-dynamic";
export const maxDuration=25;
const MAX=2048;
async function readLimited(req:Request){
  if(Number(req.headers.get("content-length"))>MAX)throw new Error("oversize");
  if(!req.body)return "";
  const reader=req.body.getReader();
  const decoder=new TextDecoder();let bytes=0,body="";
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      bytes+=value.byteLength;
      if(bytes>MAX){await reader.cancel();throw new Error("oversize");}
      body+=decoder.decode(value,{stream:true});
    }
    return body+decoder.decode();
  }finally{reader.releaseLock();}
}
async function route(req:Request){
  const headers=new Headers({"Cache-Control":"no-store"});let code=200;
  let body="";
  if(req.method==="POST"){
    try{body=await readLimited(req);}catch{return Response.json({detail:"Хэт урт хүсэлт."},{status:413,headers});}
  }
  const request={method:req.method,body,headers:Object.fromEntries(req.headers)};
  let response:Response|undefined;
  const out={
    setHeader(k:string,v:string){headers.set(k,v);},
    status(n:number){code=n;return out;},
    json(data:unknown){response=Response.json(data,{status:code,headers});return response;}
  };
  await handler(request,out);
  return response||Response.json({detail:"Хүсэлт боловсруулж чадсангүй."},{status:500,headers});
}
export {route as POST,route as GET,route as PUT,route as DELETE,route as PATCH};
