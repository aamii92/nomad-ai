import React from "react";

export function Footer(){
  return <>
<footer><div className={"container footer-inner"}><div><strong>{"Nexus AI"}</strong><p>{"Нүүдлийн соёлыг хүндэтгэж, орон нутгийг дэмжинэ."}</p></div><div><a href={"#experiences"}>{"Аяллууд"}</a><a href={"#planner"}>{"AI төлөвлөгч"}</a><a href={"#knowledge"}>{"Өв соёл"}</a></div><button id={"install"} className={"btn outline"} hidden>{"Апп суулгах"}</button></div><div className={"container footer-bottom"}>{"Nexus AI · Нийгмийн инновацийн уралдаан 2026 · Туршилтын MVP"}</div></footer>
  </>;
}
