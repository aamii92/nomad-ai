import type {NextConfig} from "next";
const config:NextConfig={
  poweredByHeader:false,
  async headers(){
    return [
      {source:"/:path*",headers:[
        {key:"X-Content-Type-Options",value:"nosniff"},
        {key:"X-Frame-Options",value:"DENY"},
        {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
        {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
      ]},
      {source:"/sw.js",headers:[{key:"Cache-Control",value:"no-cache, no-store, must-revalidate"},{key:"Service-Worker-Allowed",value:"/"}]},
      {source:"/manifest.webmanifest",headers:[{key:"Cache-Control",value:"no-cache"}]},
      {source:"/offline.html",headers:[{key:"Cache-Control",value:"no-cache"}]},
      {source:"/api/:path*",headers:[{key:"Cache-Control",value:"no-store"}]}
    ];
  }
};
export default config;
