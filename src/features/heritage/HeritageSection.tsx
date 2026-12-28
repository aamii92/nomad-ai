import React from "react";

export function HeritageSection(){
  return <>
<section id={"knowledge"} className={"container section"}><div className={"section-head"}><div><p className={"section-label"}>{"ҮЕ ДАМЖСАН ӨВ"}</p><h2>{"Нүүдэлчдийн мэдлэгийн сан"}</h2><p>{"Ахуй, ёс заншил, байгальтай харилцах уламжлалт мэдлэг."}</p></div><label className={"knowledge-search"}>{"Өв соёл хайх"}<input id={"knowledge-search"} type={"search"} placeholder={"Улирал, ноос, ёс…"} /></label></div>
<p className={"note"}>{"Танин мэдэхүйн жишээ тэмдэглэлүүдийг өв тээгч, судлаачаар нягтлах шаардлагатай."}</p><div id={"knowledge-list"} className={"knowledge-grid"}></div>
<details className={"accordion"}><summary><span>{"Өв соёлын мэдлэг, түүх нэмэх"}</span><small>{"Зөвшөөрөлтэй ноорог"}</small></summary><form id={"story"}><label>{"Гарчиг"}<input name={"title"} maxLength={80} required /></label><label>{"Мэдлэг, түүх"}<textarea name={"text"} maxLength={1000} rows={4} required></textarea></label><label className={"check"}><input type={"checkbox"} required />{" Өөрийн эсвэл өв тээгчийн зөвшөөрөлтэй мэдээлэл бөгөөд нийтэд шууд түгээхгүй."}</label><button className={"btn solid"}>{"Ноорог хадгалах"}</button><p className={"status"} id={"story-status"} role={"status"}></p></form><div id={"story-drafts"}></div></details>
</section>
  </>;
}
