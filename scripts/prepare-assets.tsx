import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {access,copyFile,mkdir,writeFile} from "node:fs/promises";
import {LandingContent} from "../src/features/discovery/LandingContent";
await mkdir("public/vendor",{recursive:true});
await copyFile("node_modules/@supabase/supabase-js/dist/umd/supabase.js","public/vendor/supabase.js");
const html='<!doctype html><html lang="mn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#244b38"><meta name="application-name" content="Nexus AI"><meta name="apple-mobile-web-app-title" content="Nexus AI"><title>Nexus AI — Нүүдлийн соёлын аялал</title><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/icons/icon-192.png"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"><link rel="stylesheet" href="/styles.css"></head><body>'+renderToStaticMarkup(<LandingContent/>)+'<script defer src="/vendor/supabase.js"></script><script type="module" src="/app.mjs"></script></body></html>';
await writeFile("public/offline.html",html);
for(const file of ["public/manifest.webmanifest","public/assets/steppe.webp","public/icons/icon-192.png","public/app.mjs","public/account.mjs"])await access(file);
