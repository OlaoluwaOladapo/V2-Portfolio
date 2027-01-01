"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {steps} from "@/app/data";
export default function Process(){
 const ref=useRef<HTMLDivElement>(null);const [a,setA]=useState(0);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const c=gsap.context(()=>{gsap.utils.toArray<HTMLElement>("li").forEach((el,i)=>ScrollTrigger.create({trigger:el,start:"top 60%",end:"bottom 60%",onToggle:s=>s.isActive&&setA(i)}))},ref);return()=>c.revert()},[]);
 return <div ref={ref} className="md:grid grid-cols-2 gap-10">
  <div aria-hidden className="sticky top-24 md:top-28 self-start bg-ink py-4 z-10"><div className="font-display font-extrabold text-gold text-[clamp(4rem,14vw,13rem)] leading-none">{steps[a][0]}</div><div className="h-2 bg-chalk/20"><div id="bar" className="h-full bg-coral" style={{width:`${(a+1)*20}%`}}/></div></div>
  <ol>{steps.map(([t,d],i)=><li key={t} className="min-h-[55vh] flex flex-col justify-center"><h3 className={a===i?"text-gold":""}>{i+1}. {t}</h3><p className="text-xl max-w-md">{d}</p></li>)}</ol></div>
}
