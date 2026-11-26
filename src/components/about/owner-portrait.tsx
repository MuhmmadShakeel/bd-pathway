"use client";
import Image from "next/image";
import {useState} from "react";
export default function OwnerPortrait(){const [missing,setMissing]=useState(false);return <div className="owner-portrait">{missing?<div className="owner-portrait-fallback">Muahmmad Burhan Tariq<br/><span>Owner, The BD Pathway</span></div>:<Image src="/images/burhan.webp" alt="Muahmmad Burhan Tariq, owner of The BD Pathway" fill sizes="(max-width: 700px) 100vw, 45vw" className="object-cover" onError={()=>setMissing(true)}/>}</div>}


