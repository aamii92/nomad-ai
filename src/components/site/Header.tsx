import React from "react";

export function Header(){
  return <>
<a className={"skip"} href={"#experiences"}>{"Үндсэн агуулга руу очих"}</a>
<header className={"header"}><div className={"header-inner"}>
<a className={"brand"} href={"/"} aria-label={"Nexus AI нүүр"}><img className={"brand-mark"} src={"/icons/icon-192.png"} alt={""} width={43} height={43} /><span><strong>{"Nexus "}<span className={"brand-accent"}>{"AI"}</span></strong><small>{"Нүүдлийн соёлын аялал"}</small></span></a>
<nav aria-label={"Үндсэн цэс"}><a href={"#experiences"}>{"Аяллууд"}</a><a href={"#knowledge"}>{"Өв соёл"}</a><a href={"#planner"}>{"AI төлөвлөгч"}</a></nav>
<div className={"header-controls"}><button type={"button"} className={"language"} id={"language"} aria-label={"English"}>{"EN"}</button><a className={"header-action"} href={"#saved-trips"}>{"♡ "}<span>{"Миний аялал"}</span> <span id={"favorite-count"} className={"count"} hidden></span></a><button id={"account-button"} className={"language"} type={"button"}>{"Нэвтрэх"}</button></div>
</div></header>
  </>;
}
