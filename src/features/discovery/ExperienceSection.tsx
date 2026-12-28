import React from "react";

export function ExperienceSection(){
  return <>
<section id={"experiences"} className={"container section"}>
<div className={"section-head"}><div><p className={"section-label"}>{"ТАНЫ АЯЛАЛ"}</p><h2>{"Нутгийн ахуйг нээх"}</h2><p>{"Өөрийн сонирхолд тохирох соёлын туршлагыг сонгоорой."}</p></div><a className={"text-link"} href={"#host-form"}>{"Малчин өрх үү? Санал нэмэх →"}</a></div>
<div className={"map-card"}>
<div className={"map-intro"}><div><h3>{"Монголын 21 аймгаар аялах"}</h3><p>{"Газрын зургаас аймаг сонгоорой."}</p></div><span className={"map-total"} id={"map-total"}>{"21 аймаг · 63 жишээ аялал"}</span></div>
<div className={"map-layout"}><div className={"map-scroll"} tabIndex={0} aria-label={"Аймгийн байршлын зураг"}><div id={"province-map"} className={"province-map"}><svg viewBox={"0 0 1000 470"} aria-hidden={"true"} preserveAspectRatio={"none"}><path id={"country-outline"}></path></svg><div id={"map-pins"}></div></div></div><aside className={"map-side"} id={"map-detail"} aria-live={"polite"}></aside></div>
<p className={"map-swipe"}>{"Газрын зургийг хажуу тийш гүйлгэж үзээрэй."}</p><p className={"map-credit"}><a href={"https://github.com/open-admin-data/mongolia-administrative-divisions"} target={"_blank"} rel={"noopener"}>{"Open Admin Data · CC BY 4.0"}</a>{" · "}<a href={"https://github.com/johan/world.geo.json"} target={"_blank"} rel={"noopener"}>{"World GeoJSON"}</a>{" · "}<span>{"Аймгийн ойролцоо байршил, навигацийн зураг биш."}</span></p>
</div>
<div className={"filters"}><label>{"Аймаг"}<select id={"region"}><option value={"all"}>{"Бүх аймаг"}</option></select></label><label>{"Туршлагын төрөл"}<select id={"type"}></select></label><label>{"Хайлт"}<input id={"search"} placeholder={"Ааруул, гэр, эсгий…"} type={"search"} /></label><button type={"button"} className={"reset"} id={"reset-filters"}>{"Шүүлт цэвэрлэх"}</button></div>
<div className={"result-info"}><span id={"result-count"} aria-live={"polite"}></span></div>
<div id={"experience-list"} className={"experience-grid"}></div><div className={"pagination"}><button id={"show-more"} type={"button"} className={"btn outline"} hidden>{"Цааш үзэх"}</button></div>
<div id={"saved-trips"} className={"saved-area"}><div><h3>{"Миний аялал"}</h3><p id={"saved"} aria-live={"polite"}>{"Хадгалсан аялал алга."}</p></div><button id={"saved-login"} type={"button"} className={"btn solid"}>{"Нэвтрэх"}</button><a className={"text-link"} href={"#planner"}>{"Аяллаа төлөвлөх →"}</a></div>
<div id={"my-trips"} className={"my-trips"} aria-live={"polite"}></div>
<details className={"accordion"} id={"host-form"}><summary><span>{"Малчин өрхийн аяллын санал бүртгэх"}</span><small>{"Ноорог · нийтэд илгээхгүй"}</small></summary><form id={"host"}><div className={"form-grid"}><label>{"Аймаг"}<select name={"region"} required></select></label><label>{"Аяллын нэр"}<input name={"title"} required maxLength={80} placeholder={"Жишээ: Ааруул хийх"} /></label><label>{"Үйл ажиллагаа"}<select name={"type"} required></select></label></div><label>{"Тайлбар"}<textarea name={"detail"} required maxLength={300} rows={3}></textarea></label><label className={"check"}><input type={"checkbox"} required />{" Энэ мэдээллийг өөрийн зөвшөөрлөөр ноорог болгон хадгална."}</label><button className={"btn solid"}>{"Ноорог хадгалах"}</button><p className={"status"} id={"host-status"} role={"status"}></p></form><div id={"host-drafts"}></div></details>
</section>
  </>;
}
