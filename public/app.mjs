import {regions,provinces,regionName,interests,interestsEn,experiences,knowledge,filterExperiences,candidatesFor,makePlan} from "./catalog.mjs";
import {translate,knowledgeEn} from "./i18n.mjs";
import {createAccount} from "./account.mjs";
import {outline} from "./map-outline.mjs";

const $ = id => document.getElementById(id);
const el = (tag,text,cls) => {
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  return node;
};
// Retain the original storage namespace so this rebrand preserves existing user data.
const key = "polaris_nomad_v1_";
function read(name,fallback){try{return JSON.parse(localStorage.getItem(key+name))??fallback;}catch{return fallback;}}
function write(name,value){try{localStorage.setItem(key+name,JSON.stringify(value));return true;}catch{return false;}}
function array(name){const v=read(name,[]);return Array.isArray(v)?v:[];}
function options(select,values){for(const [value,text] of values){const option=el("option",text);option.value=value;select.append(option);}}
function button(text,fn,cls="btn outline"){const b=el("button",text,cls);b.type="button";b.addEventListener("click",fn);return b;}
const symbols = {food:"🥛",craft:"🧶",life:"⛺"};
let lang=read("language",navigator.language.startsWith("en")?"en":"mn")==="en"?"en":"mn";
const t=text=>translate(text,lang);
const tr=(mn,en)=>lang==="en"?en:mn;
const rn=name=>regionName(name,lang);
const category=type=>(lang==="en"?interestsEn:interests)[type];
const activityTitle=e=>tr(e.title,e.titleEn), activityDetail=e=>tr(e.detail,e.detailEn);
const staticNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){const node=walker.currentNode;if(node.nodeValue.trim()&&node.parentElement?.tagName!=="SCRIPT")staticNodes.push([node,node.nodeValue]);}
const staticAttrs=[...document.querySelectorAll("[placeholder],[aria-label]")].flatMap(node=>["placeholder","aria-label"].filter(a=>node.hasAttribute(a)).map(a=>[node,a,node.getAttribute(a)]));
function replaceOptions(select,values){const previous=select.value;select.replaceChildren();options(select,values);if(values.some(([v])=>v===previous))select.value=previous;}
function translateStatic(){
  document.documentElement.lang=lang;document.title=tr("Nexus AI — Нүүдлийн соёлын аялал","Nexus AI — Nomadic cultural travel");
  for(const [node,original] of staticNodes)if(node.isConnected)node.nodeValue=original.replace(original.trim(),t(original.trim()));
  for(const [node,attr,value] of staticAttrs)if(node.isConnected)node.setAttribute(attr,t(value));
  $("language").textContent=tr("EN","MN");$("language").setAttribute("aria-label",tr("Switch to English","Монгол хэл рүү шилжих"));
  const regionOptions=regions.map(r=>[r,rn(r)]);
  const typeOptions=Object.keys(interests).map(v=>[v,category(v)]);
  replaceOptions($("region"),[["all",t("Бүх аймаг")],...regionOptions]);
  replaceOptions($("type"),typeOptions.map(([v,label])=>[v,v==="all"?t("Бүх төрөл"):label]));
  replaceOptions($("host").elements.region,regionOptions);
  replaceOptions($("host").elements.type,typeOptions.slice(1));
  replaceOptions($("plan").elements.region,regionOptions);
  replaceOptions($("plan").elements.interest,typeOptions);
  replaceOptions($("profile-form").elements.interest,typeOptions);
}
let visibleLimit=9;
const project=([lon,lat])=>[(lon-86.5)*29.5,(52.8-lat)*42];
$("country-outline").setAttribute("d",outline.map((point,i)=>{const [x,y]=project(point);return (i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}).join(" ")+" Z");
function selectProvince(name){
  $("region").value=name;
  if(name!=="all")$("plan").elements.region.value=name;
  visibleLimit=9;renderExperiences();renderMap();
  const mark=[...$("map-pins").children].find(b=>b.dataset.province===name);
  if(mark){const box=document.querySelector(".map-scroll");box.scrollLeft=mark.offsetLeft-box.clientWidth/2;}
}
function renderMap(){
  const selected=$("region").value;
  const pins=$("map-pins"),focused=document.activeElement?.dataset.province;
  pins.replaceChildren();
  for(const p of provinces){
    const pin=button("",()=>selectProvince(p.name),"map-pin");
    const [x,y]=project([p.lon,p.lat]);
    pin.style.left=(x/10)+"%";pin.style.top=(y/4.7)+"%";
    pin.dataset.province=p.name;pin.title=rn(p.name);pin.dataset.label=rn(p.name);
    pin.setAttribute("aria-label",rn(p.name));pin.setAttribute("aria-pressed",String(selected===p.name));
    pins.append(pin);
  }
  if(focused) [...pins.children].find(b=>b.dataset.province===focused)?.focus({preventScroll:true});
  const root=$("map-detail");root.replaceChildren();
  const p=provinces.find(p=>p.name===selected);
  if(p){
    root.append(el("span",t("3 жишээ аялал"),"map-kicker"),el("h3",rn(p.name)),el("p",tr(p.theme,p.themeEn)));
    const link=el("a",t("Энэ аймагт аялал төлөвлөх"),"btn solid");link.href="#planner";link.addEventListener("click",()=>{$("plan").elements.region.value=p.name;});
    root.append(link,button(t("Бүх аймгийг үзэх"),()=>selectProvince("all"),"btn outline"));
  }else{
    root.append(el("span",tr("21 аймаг","21 provinces"),"map-kicker"),el("h3",t("Аймаг сонгох")),el("p",t("Газрын зураг эсвэл доорх жагсаалтаас аймаг сонгож нутгийн онцлог аяллыг үзээрэй.")));
  }
}
function renderExperiences(){
  const list=$("experience-list");
  list.replaceChildren();
  const saved=account.state().trips.filter(row=>row.kind==="favorite").map(row=>row.trip_key);
  const matches=filterExperiences($("region").value,$("type").value,$("search").value);
  $("result-count").textContent=tr(matches.length+" жишээ аялал · "+Math.min(visibleLimit,matches.length)+" харагдаж байна",matches.length+" sample experiences · "+Math.min(visibleLimit,matches.length)+" shown");
  for(const e of matches.slice(0,visibleLimit)){
    const card=el("article",null,"experience");
    card.dataset.type=e.type;
    const top=el("div",null,"experience-top"),icon=el("span",symbols[e.type],"type-icon");
    icon.setAttribute("aria-hidden","true");
    top.append(icon,el("span",rn(e.region),"region-tag"));
    const content=el("div",null,"experience-body");
    const meta=el("div",null,"experience-meta");
    meta.append(el("span",category(e.type)),el("span",t("Жишээ"),"demo-tag"));
    content.append(meta,el("h3",activityTitle(e)),el("p",tr(e.host,e.hostEn),"host"),el("p",activityDetail(e)));
    const active=saved.includes(e.id);
    const footer=el("div",null,"experience-footer");
    const favorite=button(t(active?"✓ Хадгалсан":"♡ Хадгалах"),async()=>{
      if(!requireAccount())return;
      await accountAction(()=>active?account.remove("favorite",e.id):account.add("favorite",e.id),"saved");
      document.querySelector('[data-favorite="'+e.id+'"]')?.focus({preventScroll:true});
    },"favorite");
    favorite.disabled=account.state().busy;
    favorite.setAttribute("aria-pressed",String(active));
    favorite.setAttribute("aria-label",activityTitle(e)+" "+t(active?"хадгалсан жагсаалтаас хасах":"хадгалах"));
    favorite.dataset.favorite=e.id;
    footer.append(favorite,el("span",t(e.indoor?"Дотор үйл ажиллагаа":"Гадаа үйл ажиллагаа"),"condition"));
    content.append(footer);
    card.append(top,content);list.append(card);
  }
  $("show-more").hidden=matches.length<=visibleLimit;
  if(!list.children.length)list.append(el("p",t("Тохирох жишээ аялал олдсонгүй. Өөр шүүлт сонгоорой.")));
  const titles=experiences.filter(e=>saved.includes(e.id)).map(activityTitle);
  $("saved").textContent=!account.state().user?tr("Аялал хадгалахын тулд нэвтэрнэ үү.","Sign in to save experiences and plans."):titles.length?titles.join(" · "):t("Хадгалсан аялал алга.");
  $("favorite-count").textContent=String(titles.length);
  $("favorite-count").hidden=!titles.length;
}
$("region").addEventListener("change",()=>selectProvince($("region").value));
["type","search"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",()=>{visibleLimit=9;renderExperiences();}));
$("show-more").addEventListener("click",()=>{visibleLimit+=9;renderExperiences();});
$("reset-filters").addEventListener("click",()=>{ $("type").value="all";$("search").value="";selectProvince("all");});
function renderKnowledge(){
  const q=$("knowledge-search").value.trim().toLocaleLowerCase("mn"),list=$("knowledge-list");
  list.replaceChildren();
  for(const [i,k] of knowledge.entries()){
    const [titleEn,textEn]=knowledgeEn[i];if(!(k.title+" "+k.text+" "+titleEn+" "+textEn).toLocaleLowerCase("mn").includes(q))continue;
    const card=el("article",null,"knowledge-card"),icon=el("span",symbols[k.type],"type-icon");
    icon.setAttribute("aria-hidden","true");
    card.append(icon,el("span",category(k.type),"category"),el("h3",tr(k.title,titleEn)),el("p",tr(k.text,textEn)));list.append(card);
  }
  if(!list.children.length)list.append(el("p",t("Тохирох мэдлэг олдсонгүй.")));
}
$("knowledge-search").addEventListener("input",renderKnowledge);
function drafts(name,container){
  const root=$(container);root.replaceChildren();const items=array(name);
  for(const [i,item] of items.entries()){
    const row=el("div",null,"draft"),content=el("div");
    content.append(el("strong",item.title),el("p",item.detail||item.text));
    row.append(content,button(t("Устгах"),()=>{
      if(write(name,items.filter((_,j)=>i!==j)))drafts(name,container);
      else alert(t("Устгаж чадсангүй."));
    }));root.append(row);
  }
}
function draftForm(id,name,container,fields){
  $(id).addEventListener("submit",e=>{
    e.preventDefault();const data=new FormData(e.currentTarget);
    const item=Object.fromEntries(fields.map(f=>[f,String(data.get(f)||"").trim()]));
    const status=$(id+"-status");
    if(fields.some(f=>!item[f])){status.textContent=t("Хоосон утга оруулахгүй.");return;}
    const items=array(name);
    if(items.length>=50){status.textContent=t("50 ноорог хадгалах хязгаарт хүрсэн. Хуучин ноорог устгана уу.");return;}
    if(write(name,[...items,item])){
      e.currentTarget.reset();drafts(name,container);status.textContent=t("Ноорог хадгаллаа. Нийтэд илгээгээгүй.");
    }else status.textContent=t("Хадгалж чадсангүй.");
  });drafts(name,container);
}
draftForm("host","hosts","host-drafts",["region","title","type","detail"]);
draftForm("story","stories","story-drafts",["title","text"]);
let plan=null;
function renderPlan(root,p){
  root.replaceChildren();
  root.append(el("h3",rn(p.input.region)+" · "+p.input.days+tr(" хоног"," days")),
    el("p",t(p.source==="gemini"?"Gemini зөвлөмж · жишээ хөтөлбөр":"Дүрэмд суурилсан зөвлөмж · AI ашиглаагүй"),"status"));
  const days=el("div",null,"plan-days");
  makePlan(p.input,p.ids).forEach((item,i)=>{
    const row=el("div",null,"day"),info=el("div");
    row.append(el("strong",tr((i+1)+" дэх өдөр","Day "+(i+1))));
    info.append(el("h3",item?activityTitle(item):t("Чөлөөт өдөр / өрхтэй тохиролцох")),
      el("p",item?activityDetail(item):t("Тохирох жишээ үйл ажиллагаа хангалтгүй. Нэмэлт хөтөлбөрийг өрхтэй урьдчилан тохирно уу.")));
    row.append(info);days.append(row);
  });root.append(days);
}
$("plan").addEventListener("submit",async e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget),input={region:data.get("region"),days:Number(data.get("days")),interest:data.get("interest"),conditions:data.get("conditions")};
  const generate=$("generate");generate.disabled=true;$("save-plan").hidden=true;
  $("plan-result").replaceChildren();$("plan-status").textContent=t("Төлөвлөгөө боловсруулж байна…");
  let ids=[],source="rules";
  try{
    if(navigator.onLine){
      const res=await fetch("/api/nomad-plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(input),signal:AbortSignal.timeout(25000),cache:"no-store"});
      if(!res.ok)throw new Error();const value=await res.json();const allowed=new Set(candidatesFor(input).map(x=>x.id));
      if(value.source==="gemini"&&Array.isArray(value.ids)&&value.ids.length===allowed.size&&value.ids.every(x=>allowed.has(x))&&new Set(value.ids).size===value.ids.length){ids=value.ids;source="gemini";}
    }
  }catch{}
  plan={input,ids,source};renderPlan($("plan-result"),plan);
  $("plan-status").textContent=t(source==="gemini"?"AI зөвлөмж бэлэн.":"AI ашиглах боломжгүй тул төхөөрөмжийн дүрмээр гаргав.");
  $("save-plan").hidden=false;generate.disabled=false;
});
function renderStored(){
  const root=$("my-trips");root.replaceChildren();$("stored-plan").replaceChildren();
  const state=account.state();
  if(!state.user)return;
  for(const item of state.trips){
    const section=el("section",null,"stored-card");
    if(item.kind==="plan")renderPlan(section,item.payload);
    else{
      const experience=experiences.find(e=>e.id===item.trip_key);
      if(!experience)continue;
      section.append(el("h3",activityTitle(experience)),el("p",rn(experience.region)+" · "+category(experience.type)));
    }
    const remove=button(t("Устгах"),()=>accountAction(()=>account.remove(item.kind,item.trip_key),"removed"));
    remove.disabled=state.busy;section.append(remove);root.append(section);
  }
}
$("save-plan").addEventListener("click",async()=>{
  if(!plan||!requireAccount())return;
  if(await accountAction(()=>account.add("plan",crypto.randomUUID(),plan),"saved")){
    $("plan-status").textContent=tr("Төлөвлөгөөг Миний аялал хэсэгт хадгаллаа.","Plan saved to My Trips.");
  }
});
let signup=false,authPending=false,lastProfile=null,lastUser=null,accountMessage="";
const messages={
  verify:["Нэвтрэлтийг баталгаажуулж чадсангүй. Дахин нэвтэрнэ үү.","Could not verify your session. Please sign in again."],
  load:["Хувийн мэдээлэл ачаалагдсангүй. Дахин оролдоно уу.","Could not load account data. Please try again."],
  unavailable:["Бүртгэл одоогоор боломжгүй байна. Холболт болон тохиргоог шалгана уу.","Accounts are unavailable. Check your connection or configuration."],
  offline:["Нэвтрэх болон хувийн аялал хадгалахад интернэт шаардлагатай.","Sign-in and private trip storage require internet."],
  error:["Үйлдэл амжилтгүй. Мэдээллээ шалгаад дахин оролдоно уу.","Action failed. Check your details and try again."],
  confirm:["Имэйлээр ирсэн баталгаажуулах холбоосыг нээнэ үү.","Open the confirmation link sent to your email."],
  saved:["Хадгаллаа.","Saved."],removed:["Устгалаа.","Removed."],
  signedout:["Бүртгэлээс гарлаа.","Signed out."]
};
function showAccountStatus(code){
  accountMessage=code;
  const pair=messages[code];$("account-status").textContent=pair?tr(...pair):"";
}
const account=createAccount({onChange:renderAccount,onStatus:showAccountStatus});
function renderAccount(){
  const state=account.state(),user=state.user;
  $("account-button").textContent=user?tr("Профайл","Profile"):tr("Нэвтрэх","Sign in");
  $("saved-login").hidden=Boolean(user);
  $("login-pane").hidden=Boolean(user);$("profile-pane").hidden=!user;
  $("profile-email").textContent=user?.email||"";
  $("email-submit").textContent=signup?tr("Бүртгүүлэх","Create account"):tr("Нэвтрэх","Sign in");
  $("auth-mode").textContent=signup?tr("Нэвтрэх","Sign in"):tr("Бүртгүүлэх","Create account");
  $("login-form").elements.password.autocomplete=signup?"new-password":"current-password";
  for(const control of $("login-form").elements)control.disabled=authPending||!state.configured||!navigator.onLine;
  $("google-login").disabled=authPending||!state.configured||!navigator.onLine;
  $("auth-mode").disabled=authPending;
  $("logout").disabled=authPending;
  for(const control of $("profile-form").elements)control.disabled=state.busy||authPending||!navigator.onLine;
  if(user?.id!==lastUser||state.profile!==lastProfile){
    const form=$("profile-form");
    form.elements.display_name.value=state.profile?.display_name||user?.user_metadata?.full_name||"";
    form.elements.country.value=state.profile?.country||"";
    form.elements.language.value=state.profile?.language||lang;
    form.elements.interest.value=state.profile?.interest||"all";
    lastUser=user?.id;lastProfile=state.profile;
  }
  renderExperiences();renderStored();
  $("save-plan").disabled=state.busy;
}
function openAccount(){
  if(!$("account-dialog").open)$("account-dialog").showModal();
  if(!navigator.onLine)showAccountStatus("offline");
  else if(!account.state().configured)showAccountStatus("unavailable");
  else showAccountStatus("");
}
function requireAccount(){
  if(!navigator.onLine||!account.state().user){openAccount();return false;}
  return true;
}
async function accountAction(fn,success){
  try{
    const result=await fn();
    if(result===false)return false;
    showAccountStatus(success);
    $("saved").textContent=tr(...messages[success])+" · "+$("saved").textContent;
    return true;
  }catch{
    showAccountStatus("error");
    $("saved").textContent=tr(...messages.error);
    $("plan-status").textContent=tr(...messages.error);
    return false;
  }
}
async function authAction(fn){
  if(authPending)return;
  authPending=true;renderAccount();showAccountStatus("");
  try{await fn();}catch{showAccountStatus("error");}
  finally{authPending=false;renderAccount();}
}
$("account-button").addEventListener("click",openAccount);
$("saved-login").addEventListener("click",openAccount);
$("account-close").addEventListener("click",()=>$("account-dialog").close());
$("auth-mode").addEventListener("click",()=>{signup=!signup;$("login-form").elements.password.value="";renderAccount();showAccountStatus("");});
$("login-form").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget,{email,password}=form.elements;
  const address=email.value.trim(),pass=password.value;
  authAction(async()=>{
    if(signup){if(!await account.signUp(address,pass))showAccountStatus("confirm");}
    else await account.signIn(address,pass);
    password.value="";
  });
});
$("google-login").addEventListener("click",()=>authAction(()=>account.google()));
$("logout").addEventListener("click",()=>authAction(async()=>{await account.signOut();showAccountStatus("signedout");}));
$("profile-form").addEventListener("submit",async event=>{
  event.preventDefault();if(!requireAccount())return;
  const data=new FormData(event.currentTarget);
  const profile=Object.fromEntries(["display_name","country","language","interest"].map(k=>[k,String(data.get(k)||"").trim()]));
  if(await accountAction(()=>account.saveProfile(profile),"saved")){
    if(profile.language!==lang)$("language").click();
    $("plan").elements.interest.value=profile.interest;
  }
});
function network(){$("network").textContent=t(navigator.onLine?"Онлайн":"Офлайн · хадгалсан мэдээлэл");}
window.addEventListener("online",()=>{network();if(account.state().configured)account.refresh().catch(()=>showAccountStatus("load"));else account.init();});window.addEventListener("offline",()=>{network();account.offline();showAccountStatus("offline");});
if("serviceWorker" in navigator&&window.isSecureContext)navigator.serviceWorker.register("/sw.js",{scope:"/",updateViaCache:"none"}).catch(()=>{});
let installPrompt=null;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;$("install").hidden=false;});
$("install").addEventListener("click",async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;$("install").hidden=true;});
window.addEventListener("appinstalled",()=>{$("install").hidden=true;installPrompt=null;});
$("language").addEventListener("click",()=>{
  lang=lang==="mn"?"en":"mn";write("language",lang);translateStatic();network();renderExperiences();renderKnowledge();renderMap();renderStored();drafts("hosts","host-drafts");drafts("stories","story-drafts");
  if(plan)renderPlan($("plan-result"),plan);
  renderAccount();showAccountStatus(accountMessage);
  for(const id of ["host-status","story-status","plan-status"])$(id).textContent="";
});
translateStatic();network();renderExperiences();renderKnowledge();renderMap();renderStored();drafts("hosts","host-drafts");drafts("stories","story-drafts");


renderAccount();account.init();
