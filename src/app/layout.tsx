import type {Metadata,Viewport} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Nexus AI — Нүүдлийн соёлын аялал",
  description:"Малчин өрхийн ахуй, өв соёлтой танилцаж, хариуцлагатай аяллаа төлөвлөөрэй.",
  applicationName:"Nexus AI",
  manifest:"/manifest.webmanifest",
  icons:{icon:"/icons/icon-192.png",apple:"/icons/apple-touch-icon.png"},
  appleWebApp:{title:"Nexus AI",capable:true},
  openGraph:{title:"Nexus AI"}
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#244b38"};

export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="mn"><head><link rel="stylesheet" href="/styles.css"/></head><body>{children}</body></html>;
}
