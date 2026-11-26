"use client";
import {useEffect} from "react";
let started = false;
export default function Motion(){useEffect(()=>{let active=true;if(!started && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){import("aos").then(({default:AOS})=>{if(active && !started){AOS.init({duration:650,once:true,offset:40,disableMutationObserver:false});started=true;}});}return()=>{active=false}},[]);return null;}
