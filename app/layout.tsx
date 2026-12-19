import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets:["latin"], weight:["400","500","600"], style:["normal","italic"], variable:"--f-serif" });
const sans = Jost({ subsets:["latin"], weight:["300","400","500"], variable:"--f-sans" });
export const metadata: Metadata = {
  title:"Ciribaí · Moda Feminina em Ilhabela/SP",
  description:"Loja de roupas femininas em Ilhabela, no Perequê. Seja livre, seja colorida, seja você. Enviamos para todo o Brasil.",
  openGraph:{title:"Ciribaí · Moda Feminina",description:"Seja livre, seja colorida, seja você.",locale:"pt_BR",type:"website"} };
export default function L({children}:{children:React.ReactNode}){
  return <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}><body>{children}</body></html>;}