"use client";
import {usePathname} from "next/navigation"; import {useEffect,useRef} from "react";
export default function ScrollToTop(){const path=usePathname();const previous=useRef(path);useEffect(()=>{if(previous.current!==path){previous.current=path;if(!window.location.hash){window.scrollTo({top:0,left:0,behavior:"instant"});}}},[path]);return null;}
