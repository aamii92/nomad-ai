import React from "react";

export function Hero(){
  return <>
<section className={"hero"} aria-labelledby={"hero-title"}><div className={"hero-content"}>
<p className={"eyebrow"}><span></span>{" МОНГОЛЫН НҮҮДЛИЙН ӨВ СОЁЛ"}</p>
<h1 id={"hero-title"}>{"Нутгийн эзэдтэй"}<br />{"хамт Монголыг"}<br /><em>{"мэдэр."}</em></h1>
<p>{"Малчин өрхийн өдөр тутмын амьдрал, үе дамжсан мэдлэгийг сонирхож, байгальд ээлтэй аяллаа төлөвлөөрэй."}</p>
<div className={"hero-actions"}><a href={"#experiences"} className={"btn primary"}>{"Аяллууд үзэх "}<span aria-hidden={"true"}>{"↗"}</span></a><a href={"#planner"} className={"btn glass"}>{"✳ AI-аар төлөвлөх"}</a></div>
</div><div className={"hero-caption"}>{"Монголын тал нутаг · Дүрслэх зорилгоор үүсгэсэн зураг"}</div></section>
<div className={"container intro-strip"}><div><span className={"dot"}></span><strong>{"Өрхөд боломж"}</strong><small>{"Орон нутгийн орлогыг дэмжих"}</small></div><div><span className={"dot"}></span><strong>{"Өв соёлыг өвлүүлэх"}</strong><small>{"Мэдлэгийг хүндэтгэн хадгалах"}</small></div><div><span className={"dot"}></span><strong>{"Хариуцлагатай аялал"}</strong><small>{"Байгаль, нутгийн иргэдийг хүндэтгэх"}</small></div></div>
<div className={"container demo-note"} role={"note"}><strong>{"Туршилтын загвар"}</strong><span>{"Аяллууд нь жишээ хөтөлбөр. Бодит захиалга авахгүй; ноорог энэ төхөөрөмжид үлдэнэ. Хувийн аяллыг хадгалахад нэвтрэх шаардлагатай."}</span><span id={"network"} className={"net"} role={"status"}>{"Холболт шалгаж байна"}</span></div>
  </>;
}
