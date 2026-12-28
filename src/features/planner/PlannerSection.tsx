import React from "react";

export function PlannerSection(){
  return <>
<section id={"planner"} className={"planner-section"}><div className={"container planner-layout"}>
<div className={"planner-intro"}><p className={"section-label"}>{"✳ NEXUS AI"}</p><h2>{"Таны аяллын"}<br />{"ухаалаг туслах."}</h2><p>{"Хаашаа, хэд хоног явах, юу сонирхож байгаагаа сонгоход аяллын жишээ хөтөлбөрийг санал болгоно."}</p><div className={"planner-tip"}><strong>{"Байгальд ээлтэй сонголт"}</strong><p>{"Анхаарах шаардлагатай нөхцөлд гадаах үйл ажиллагааг хасаж санал болгоно."}</p></div></div>
<div className={"planner-card"}><h3>{"Аялал төлөвлөх"}</h3><form id={"plan"}><div className={"form-grid two"}><label>{"Аймаг"}<select name={"region"} required></select></label><label>{"Хоног"}<select defaultValue="3" name={"days"}><option>{"1"}</option><option>{"2"}</option><option>{"3"}</option></select></label><label>{"Сонирхол"}<select name={"interest"}></select></label><label>{"Нөхцөл (өөрийн үнэлгээ)"}<select name={"conditions"}><option value={"unknown"}>{"Тодорхойгүй"}</option><option value={"normal"}>{"Хэвийн"}</option><option value={"caution"}>{"Анхаарах шаардлагатай"}</option></select></label></div><p className={"note"}>{"Шинэ цаг агаар, гангийн нөхцөл автоматаар шалгагдаагүй. Аяллын өмнө албан ёсны мэдээ, замын байдал, өрхийн зөвшөөрлийг шалгаарай."}</p><button className={"btn solid wide"} id={"generate"}>{"✳ Төлөвлөгөө гаргах"}</button><p className={"status"} id={"plan-status"} role={"status"}></p></form><div id={"plan-result"} aria-live={"polite"}></div><button id={"save-plan"} className={"btn outline"} hidden>{"Төлөвлөгөө хадгалах"}</button><div id={"stored-plan"}></div></div>
</div></section>
  </>;
}
