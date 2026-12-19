"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { IMG } from "@/lib/config";
const spans=["md:col-span-2 md:row-span-2","","md:row-span-2","","md:col-span-2",""];
export default function Gallery(){
  const [open,setOpen]=useState<string|null>(null);
  return <>
    <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
      {IMG.g.map((src,i)=><button key={src} onClick={()=>setOpen(src)} aria-label={`Ampliar foto ${i+1}`} className={`group ph relative overflow-hidden ${spans[i]}`}
        style={{backgroundImage:`url(${src}), linear-gradient(${120+i*35}deg,#1F3A2E,#2E5A6B,#E8DEC9)`}}>
        <span className="absolute inset-0 bg-forest/0 transition duration-500 group-hover:bg-forest/25"/></button>)}</div>
    {open&&<div role="dialog" aria-modal className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={()=>setOpen(null)}>
      <button aria-label="Fechar" className="absolute right-5 top-5 text-white"><X/></button>
      <div className="ph h-[80vh] w-full max-w-5xl bg-contain bg-no-repeat" style={{backgroundImage:`url(${open})`,backgroundSize:"contain"}}/></div>}
  </>;}
