import React from "react";
import {Header} from "../../components/site/Header";
import {Hero} from "../../components/site/Hero";
import {Footer} from "../../components/site/Footer";
import {ExperienceSection} from "./ExperienceSection";
import {PlannerSection} from "../planner/PlannerSection";
import {HeritageSection} from "../heritage/HeritageSection";
import {AccountDialog} from "../account/AccountDialog";

// Shared by Next.js and the generated offline shell.
export function LandingContent(){
  return <><Header/><main><Hero/><ExperienceSection/><PlannerSection/><HeritageSection/></main><Footer/><AccountDialog/></>;
}
