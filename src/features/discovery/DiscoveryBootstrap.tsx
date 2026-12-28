"use client";
import {useEffect} from "react";

let booted=false;
/**
 * Compatibility boundary for the existing catalog/planner controller.
 * New features are implemented as React modules, not added to this controller.
 */
export function DiscoveryBootstrap(){
  useEffect(()=>{
    if(booted)return;
    booted=true;
    const sdk=document.createElement("script");
    sdk.src="/vendor/supabase.js";
    const loadApp=()=>{
      const script=document.createElement("script");
      script.type="module";
      script.src="/app.mjs";
      document.body.append(script);
    };
    sdk.addEventListener("load",loadApp,{once:true});
    sdk.addEventListener("error",loadApp,{once:true});
    document.body.append(sdk);
    // This app-shell controller is intentionally mounted once per full page load.
  },[]);
  return null;
}
