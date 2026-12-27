import {provinceData} from "./provinces.mjs";
export const regions = provinceData.map(p=>p[0]);
export const provinces = provinceData.map(([name,en,lat,lon,theme,themeEn])=>({name,en,lat,lon,theme,themeEn}));
export const regionName = (name,lang="mn")=>lang==="en"?(provinces.find(p=>p.name===name)?.en||name):name;
export const interests = { all: "Бүгд", food: "Хоол, цагаан идээ", craft: "Гар урлал", life: "Ахуй, өв соёл" };
export const interestsEn = {all:"All interests",food:"Food & dairy",craft:"Crafts",life:"Life & heritage"};
export const experiences = provinceData.flatMap(([region, en, lat, lon, theme, themeEn, activities])=>activities.map(([id,type,indoor,title,titleEn,detail,detailEn])=>({id,region,title,titleEn,host:"Нутгийн өрх / өв тээгчтэй тохиролцох",hostEn:"Arrange with a local host or heritage bearer",type,indoor,detail,detailEn})));
export const knowledge = [
  {title:"Монгол гэрийн ёс", type:"life", text:"Айлд орохдоо эзний урилгыг хүлээж, мэндчилж, суух газраа асуугаарай. Гэрийн ёс өрх, нутаг бүрд ялгаатай байж болно."},
  {title:"Цагаан идээний уламжлал", type:"food", text:"Сүүг боловсруулж ааруул, өрөм, тараг зэрэг бүтээгдэхүүн хийдэг. Арга барил нь айл болон улирлаас хамааран өөр өөр."},
  {title:"Ноос ба эсгий урлал", type:"craft", text:"Малын ноосыг ангилан бэлтгэж, эсгий болон ахуйн хэрэглээний эдлэл хийдэг. Урлаачийн зөвшөөрөлгүй бичлэг хийхгүй."},
  {title:"Улирлын нүүдэл", type:"life", text:"Малчид улирал, ус, өвс ургамал, нутгийн нөхцөлөө харгалзаж бууриа сонгодог. Аялал нь өрхийн нүүдэл, малын тайван байдалд саад болох ёсгүй."},
  {title:"Байгаль шинжих уламжлал", type:"life", text:"Үүл, салхи, малын зан төлөвийг ажиглан уламжлалт мэдлэгээ ашигладаг. Энэ нь орчин үеийн баталгаажсан цаг уурын таамаглал биш."},
];
export function filterExperiences(region="all", type="all", query="") {
  const normalize=text=>text.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase("mn");
  const q = normalize(query.trim());
  return experiences.filter(e => (region==="all" || e.region===region) && (type==="all" || e.type===type) && (!q || normalize([e.title,e.titleEn,e.region,regionName(e.region,"en"),e.detail,e.detailEn,e.host,e.hostEn].join(" ")).includes(q)));
}
export function candidatesFor({region, interest, conditions}) {
  return filterExperiences(region).filter(e => conditions !== "caution" || e.indoor)
    .sort((a,b) => Number(b.type===interest)-Number(a.type===interest) || (conditions==="unknown" ? Number(b.indoor)-Number(a.indoor) : 0));
}
export function makePlan(input, orderedIds=[]) {
  if (!regions.includes(input.region) || !Object.hasOwn(interests,input.interest) || !["unknown","normal","caution"].includes(input.conditions) || ![1,2,3].includes(input.days)) throw new Error("Сонголт буруу байна.");
  const candidates=candidatesFor(input), allowed=new Map(candidates.map(e=>[e.id,e]));
  const ids=[...new Set([...orderedIds,...candidates.map(e=>e.id)])].filter(id=>allowed.has(id));
  return Array.from({length:input.days},(_,i)=> allowed.get(ids[i]) || null);
}
