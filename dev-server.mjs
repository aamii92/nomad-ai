import http from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import authConfig from "./api/auth-config.js";
import handler from "./api/nomad-plan.js";
const root=resolve("public"),port=Number(process.env.PORT||3000);
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".js":"application/javascript; charset=utf-8",".webmanifest":"application/manifest+json",".webp":"image/webp",".png":"image/png"};
const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,"http://localhost");
  if(url.pathname==="/api/auth-config"){
    res.status=code=>{res.statusCode=code;return res;};res.json=value=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(value));};
    authConfig(req,res);return;
  }
  if(url.pathname==="/api/nomad-plan"){
    const chunks=[];let size=0;
    for await(const chunk of req){size+=chunk.length;if(size>2048){res.writeHead(413);res.end();return;}chunks.push(chunk);}
    req.body=Buffer.concat(chunks).toString();
    res.status=code=>{res.statusCode=code;return res;};res.json=value=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(value));};
    await handler(req,res);return;
  }
  try{
    const path=resolve(root,"."+decodeURIComponent(url.pathname==="/"?"/index.html":url.pathname));
    if(!path.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    const data=await readFile(path);
    res.writeHead(200,{"Content-Type":types[extname(path)]||"application/octet-stream","Cache-Control":"no-cache"});res.end(data);
  }catch{res.writeHead(404);res.end("Not found");}
});
server.listen(port,"127.0.0.1",()=>console.log("Nexus AI: http://127.0.0.1:"+port));

