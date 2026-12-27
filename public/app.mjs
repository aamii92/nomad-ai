import {regions,interests,experiences,knowledge,filterExperiences,candidatesFor,makePlan} from "./catalog.mjs";

const $ = id => document.getElementById(id);
const el = (tag,text,cls) => {
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  return node;
};
const key = "polaris_nomad_v1_";
function read(name,fallback){try{return JSON.parse(localStorage.getItem(key+name))??fallback;}catch{return fallback;}}
function write(name,value){try{localStorage.setItem(key+name,JSON.stringify(value));return true;}catch{return false;}}
function array(name){const v=read(name,[]);return Array.isArray(v)?v:[];}
function options(select,values){for(const [value,text] of values){const option=el("option",text);option.value=value;select.append(option);}}
function button(text,fn,cls="btn outline"){const b=el("button",text,cls);b.type="button";b.addEventListener("click",fn);return b;}
const symbols = {food:"🥛",craft:"🧶",life:"⛺"};
const regionOptions=regions.map(r=>[r,r]), typeOptions=Object.entries(interests);
options($("region"),regionOptions);
options($("type"),typeOptions.map(([v,t])=>[v,v==="all"?"Бүх төрөл":t]));
options($("host").elements.region,regionOptions);
options($("host").elements.type,typeOptions.slice(1));
options($("plan").elements.region,regionOptions);
options($("plan").elements.interest,typeOptions);

function renderExperiences(){
  const list=$("experience-list");
  list.replaceChildren();
  const saved=array("favorites");
  const matches=filterExperiences($("region").value,$("type").value,$("search").value);
  $("result-count").textContent=matches.length+" жишээ аялал";
  for(const e of matches){
    const card=el("article",null,"experience");
    card.dataset.type=e.type;
    const top=el("div",null,"experience-top"),icon=el("span",symbols[e.type],"type-icon");
    icon.setAttribute("aria-hidden","true");
    top.append(icon,el("span",e.region,"region-tag"));
    const content=el("div",null,"experience-body");
    const meta=el("div",null,"experience-meta");
    meta.append(el("span",interests[e.type]),el("span","Жишээ","demo-tag"));
    content.append(meta,el("h3",e.title),el("p",e.host,"host"),el("p",e.detail));
    const active=saved.includes(e.id);
    const footer=el("div",null,"experience-footer");
    const favorite=button(active?"✓ Хадгалсан":"♡ Хадгалах",()=>{
      const current=array("favorites");
      const next=current.includes(e.id)?current.filter(id=>id!==e.id):[...current,e.id];
      if(write("favorites",next)){
        renderExperiences();
        document.querySelector('[data-favorite="'+e.id+'"]')?.focus({preventScroll:true});
      }else $("saved").textContent="Төхөөрөмжид хадгалах боломжгүй байна.";
    },"favorite");
    favorite.setAttribute("aria-pressed",String(active));
    favorite.setAttribute("aria-label",e.title+" "+(active?"хадгалсан жагсаалтаас хасах":"хадгалах"));
    favorite.dataset.favorite=e.id;
    footer.append(favorite,el("span",e.indoor?"Дотор үйл ажиллагаа":"Гадаа үйл ажиллагаа","condition"));
    content.append(footer);
    card.append(top,content);list.append(card);
  }
  if(!list.children.length)list.append(el("p","Тохирох жишээ аялал олдсонгүй. Өөр шүүлт сонгоорой."));
  const titles=experiences.filter(e=>saved.includes(e.id)).map(e=>e.title);
  $("saved").textContent=titles.length?titles.join(" · "):"Хадгалсан аялал алга.";
  $("favorite-count").textContent=String(titles.length);
  $("favorite-count").hidden=!titles.length;
}
["region","type","search"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",renderExperiences));
$("reset-filters").addEventListener("click",()=>{$("region").value="all";$("type").value="all";$("search").value="";renderExperiences();});
function renderKnowledge(){
  const q=$("knowledge-search").value.trim().toLocaleLowerCase("mn"),list=$("knowledge-list");
  list.replaceChildren();
  for(const k of knowledge.filter(k=>(k.title+" "+k.text).toLocaleLowerCase("mn").includes(q))){
    const card=el("article",null,"knowledge-card"),icon=el("span",symbols[k.type],"type-icon");
    icon.setAttribute("aria-hidden","true");
    card.append(icon,el("span",interests[k.type],"category"),el("h3",k.title),el("p",k.text));list.append(card);
  }
  if(!list.children.length)list.append(el("p","Тохирох мэдлэг олдсонгүй."));
}
$("knowledge-search").addEventListener("input",renderKnowledge);
function drafts(name,container){
  const root=$(container);root.replaceChildren();const items=array(name);
  for(const [i,item] of items.entries()){
    const row=el("div",null,"draft"),content=el("div");
    content.append(el("strong",item.title),el("p",item.detail||item.text));
    row.append(content,button("Устгах",()=>{
      if(write(name,items.filter((_,j)=>i!==j)))drafts(name,container);
      else alert("Устгаж чадсангүй.");
    }));root.append(row);
  }
}
function draftForm(id,name,container,fields){
  $(id).addEventListener("submit",e=>{
    e.preventDefault();const data=new FormData(e.currentTarget);
    const item=Object.fromEntries(fields.map(f=>[f,String(data.get(f)||"").trim()]));
    const status=$(id+"-status");
    if(fields.some(f=>!item[f])){status.textContent="Хоосон утга оруулахгүй.";return;}
    const items=array(name);
    if(items.length>=50){status.textContent="50 ноорог хадгалах хязгаарт хүрсэн. Хуучин ноорог устгана уу.";return;}
    if(write(name,[...items,item])){
      e.currentTarget.reset();drafts(name,container);status.textContent="Ноорог хадгаллаа. Нийтэд илгээгээгүй.";
    }else status.textContent="Хадгалж чадсангүй.";
  });drafts(name,container);
}
draftForm("host","hosts","host-drafts",["region","title","type","detail"]);
draftForm("story","stories","story-drafts",["title","text"]);
let plan=null;
function renderPlan(root,p){
  root.replaceChildren();
  root.append(el("h3",p.input.region+" · "+p.input.days+" хоног"),
    el("p",p.source==="gemini"?"Gemini зөвлөмж · жишээ хөтөлбөр":"Дүрэмд суурилсан зөвлөмж · AI ашиглаагүй","status"));
  const days=el("div",null,"plan-days");
  makePlan(p.input,p.ids).forEach((item,i)=>{
    const row=el("div",null,"day"),info=el("div");
    row.append(el("strong",(i+1)+" дэх өдөр"));
    info.append(el("h3",item?.title||"Чөлөөт өдөр / өрхтэй тохиролцох"),
      el("p",item?.detail||"Тохирох жишээ үйл ажиллагаа хангалтгүй. Нэмэлт хөтөлбөрийг өрхтэй урьдчилан тохирно уу."));
    row.append(info);days.append(row);
  });root.append(days);
}
$("plan").addEventListener("submit",async e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget),input={region:data.get("region"),days:Number(data.get("days")),interest:data.get("interest"),conditions:data.get("conditions")};
  const generate=$("generate");generate.disabled=true;$("save-plan").hidden=true;
  $("plan-result").replaceChildren();$("plan-status").textContent="Төлөвлөгөө боловсруулж байна…";
  let ids=[],source="rules";
  try{
    if(navigator.onLine){
      const res=await fetch("/api/nomad-plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(input),signal:AbortSignal.timeout(25000),cache:"no-store"});
      if(!res.ok)throw new Error();const value=await res.json();const allowed=new Set(candidatesFor(input).map(x=>x.id));
      if(value.source==="gemini"&&Array.isArray(value.ids)&&value.ids.length===allowed.size&&value.ids.every(x=>allowed.has(x))&&new Set(value.ids).size===value.ids.length){ids=value.ids;source="gemini";}
    }
  }catch{}
  plan={input,ids,source};renderPlan($("plan-result"),plan);
  $("plan-status").textContent=source==="gemini"?"AI зөвлөмж бэлэн.":"AI ашиглах боломжгүй тул төхөөрөмжийн дүрмээр гаргав.";
  $("save-plan").hidden=false;generate.disabled=false;
});
function renderStored(){
  const p=read("plan",null),root=$("stored-plan");root.replaceChildren();if(!p)return;
  try{
    const section=el("section",null,"stored-card");
    section.append(el("strong","Өмнө хадгалсан төлөвлөгөө"));const content=el("div");renderPlan(content,p);
    section.append(content,button("Хадгалсан төлөвлөгөө устгах",()=>{if(write("plan",null))renderStored();else $("plan-status").textContent="Устгаж чадсангүй."}));
    root.append(section);
  }catch{}
}
$("save-plan").addEventListener("click",()=>{
  if(plan&&write("plan",plan)){renderStored();$("plan-status").textContent="Төлөвлөгөөг энэ төхөөрөмжид хадгаллаа.";}
  else $("plan-status").textContent="Хадгалж чадсангүй.";
});
function network(){$("network").textContent=navigator.onLine?"Онлайн":"Офлайн · хадгалсан мэдээлэл";}
window.addEventListener("online",network);window.addEventListener("offline",network);
if("serviceWorker" in navigator&&window.isSecureContext)navigator.serviceWorker.register("/sw.js",{scope:"/",updateViaCache:"none"}).catch(()=>{});
let installPrompt=null;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;$("install").hidden=false;});
$("install").addEventListener("click",async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;$("install").hidden=true;});
window.addEventListener("appinstalled",()=>{$("install").hidden=true;installPrompt=null;});
network();renderExperiences();renderKnowledge();renderStored();
