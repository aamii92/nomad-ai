import React from "react";

export function AccountDialog(){
  return <>
<dialog id={"account-dialog"} className={"account-dialog"} aria-labelledby={"account-title"}>
  <div className={"account-top"}><h2 id={"account-title"}>{"Nexus AI"}</h2><button className={"language"} id={"account-close"} type={"button"} aria-label={"Хаах"}>{"×"}</button></div>
  <p id={"account-status"} className={"status"} role={"status"}></p>
  <div id={"login-pane"}>
    <p>{"Аяллаа сонгож, хувийн бүртгэлдээ хадгалаарай."}</p>
    <button className={"btn outline wide"} type={"button"} id={"google-login"}>{"Google-ээр нэвтрэх"}</button>
    <form id={"login-form"}>
      <label>{"Имэйл"}<input name={"email"} type={"email"} autoComplete={"email"} required /></label>
      <label>{"Нууц үг"}<input name={"password"} type={"password"} autoComplete={"current-password"} minLength={8} required /></label>
      <button className={"btn solid wide"} id={"email-submit"}>{"Нэвтрэх"}</button>
    </form>
    <button className={"btn outline wide"} type={"button"} id={"auth-mode"}>{"Бүртгүүлэх"}</button>
  </div>
  <div id={"profile-pane"} hidden>
    <p id={"profile-email"}></p>
    <form id={"profile-form"}>
      <label>{"Нэр"}<input name={"display_name"} maxLength={80} autoComplete={"name"} /></label>
      <label>{"Улс"}<input name={"country"} maxLength={80} autoComplete={"country-name"} /></label>
      <label>{"Хэл"}<select name={"language"}><option value={"mn"}>{"Монгол"}</option><option value={"en"}>{"English"}</option></select></label>
      <label>{"Сонирхол"}<select name={"interest"}></select></label>
      <button className={"btn solid wide"}>{"Профайл хадгалах"}</button>
    </form>
    <button className={"btn outline wide"} type={"button"} id={"logout"}>{"Гарах"}</button>
  </div>
</dialog>
  </>;
}
