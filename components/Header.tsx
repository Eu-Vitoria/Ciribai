"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { wa } from "@/lib/config";
const links=[["A marca","#sobre"],["Por que Ciribaí","#colecao"],["Looks","#looks"],["Visite a loja","#loja"],["Contato","#contato"]];
export default function Header(){
  const [s,setS]=useState(false),[o,setO]=useState(false);
  useEffect(()=>{const f=()=>setS(scrollY>60);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
  return <header className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${s||o?"bg-sand/95 backdrop-blur text-ink shadow-sm py-3":"text-white py-6"}`}>
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
      <a href="#top" className="font-serif text-2xl tracking-[.3em] uppercase">Ciribaí</a>
      <nav aria-label="Principal" className="hidden gap-9 text-[11px] uppercase tracking-[.22em] lg:flex">
        {links.map(([l,h])=><a key={h} href={h} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all hover:after:w-full">{l}</a>)}</nav>
      <a href={wa()} target="_blank" rel="noopener" className="btn hidden border border-current !py-2.5 hover:bg-forest hover:text-white hover:border-forest lg:inline-flex">Comprar</a>
      <button className="lg:hidden" aria-label="Menu" aria-expanded={o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div>
    {o&&<nav className="flex flex-col gap-5 px-6 pb-6 pt-5 text-sm uppercase tracking-[.2em] lg:hidden">
      {links.map(([l,h])=><a key={h} href={h} onClick={()=>setO(false)}>{l}</a>)}
      <a href={wa()} className="btn bg-forest text-white justify-center">Comprar pelo WhatsApp</a></nav>}
  </header>;}
