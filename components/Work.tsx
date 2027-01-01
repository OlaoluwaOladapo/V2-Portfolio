"use client";
import {useRef,useState} from "react";
import {motion} from "motion/react";
import {projects,SITE} from "@/app/data";
import {useUI} from "./ui";
export default function Work(){
 const [f,setF]=useState("All");const ref=useRef<HTMLUListElement>(null);const {calm}=useUI();
 const list=projects.filter(p=>f==="All"||p.client===f);
 const go=(d:number)=>ref.current!.scrollBy({left:d*((ref.current!.firstElementChild as HTMLElement).offsetWidth+24),behavior:calm?"auto":"smooth"});
 return <>
  <div role="group" aria-label="Filter by client" className="flex flex-wrap gap-2 mb-6">{["All",...new Set(projects.map(p=>p.client))].map(c=><button key={c} className="btn" aria-pressed={f===c} onClick={()=>{setF(c);ref.current!.scrollTo({left:0})}}>{c}</button>)}</div>
  <p aria-live="polite" className="mb-4">{list.length} projects shown</p>
  <ul ref={ref} tabIndex={0} aria-label="Projects" onKeyDown={e=>{if(e.key==="ArrowRight"){e.preventDefault();go(1)}if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}}} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4">
   {list.map(p=><motion.li key={p.slug} initial={calm?false:{opacity:0,y:20}} animate={{opacity:1,y:0}} className="snap-start shrink-0 w-[85%] md:w-[55%]">
    <a href={`${SITE}/work/${p.slug}`} className="block"><img src={`/${p.slug}.svg`} alt="" className="w-full aspect-[4/3] object-cover"/><h3 className="mt-4">{p.name}</h3></a>
    <p className="font-semibold">{p.type}, {p.status}</p><p className="max-w-prose">{p.text}</p><p className="text-sm mt-1">{p.role}</p></motion.li>)}
  </ul>
  <div className="flex gap-3"><button className="btn" onClick={()=>go(-1)}>Previous</button><button className="btn" onClick={()=>go(1)}>Next</button></div></>
}
