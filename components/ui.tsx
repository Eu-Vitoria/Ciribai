"use client";
import { motion } from "framer-motion";
export const Reveal = ({children,d=0,className=""}:{children:React.ReactNode;d?:number;className?:string}) =>
  <motion.div className={className} initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.9,delay:d,ease:[.22,1,.36,1]}}>{children}</motion.div>;
export const Photo = ({src,className="",label}:{src:string;className?:string;label?:string}) =>
  <motion.div role={label?"img":undefined} aria-label={label} className={`ph overflow-hidden ${className}`}
    style={{backgroundImage:`url(${src}), linear-gradient(135deg,#1F3A2E,#2E5A6B 60%,#E8DEC9)`}}
    initial={{clipPath:"inset(0 0 100% 0)"}} whileInView={{clipPath:"inset(0 0 0% 0)"}} viewport={{once:true}} transition={{duration:1.1,ease:[.22,1,.36,1]}}/>;
