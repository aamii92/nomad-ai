import {access,readFile,mkdir,copyFile} from "node:fs/promises";
await mkdir("public/vendor",{recursive:true});
await copyFile("node_modules/@supabase/supabase-js/dist/umd/supabase.js","public/vendor/supabase.js");
const files=["public/index.html","public/styles.css","public/app.mjs","public/account.mjs","public/account-data.mjs","public/vendor/supabase.js","api/auth-config.js","public/catalog.mjs","public/provinces.mjs","public/i18n.mjs","public/map-outline.mjs","public/sw.js","public/manifest.webmanifest","public/assets/steppe.webp","public/icons/icon-192.png","public/icons/icon-512.png","public/icons/maskable-512.png","public/icons/apple-touch-icon.png","api/nomad-plan.js"];
await Promise.all(files.map(path=>access(path)));
const manifest=JSON.parse(await readFile("public/manifest.webmanifest","utf8"));
for(const icon of manifest.icons)await access("public"+icon.src);
console.log("Build checks passed; deploy static public/ and api/nomad-plan.js.");

