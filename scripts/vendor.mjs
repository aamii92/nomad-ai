import {copyFile} from "node:fs/promises";
await copyFile("node_modules/three/build/three.module.min.js","public/three.mjs");
await import("./learn.mjs");
