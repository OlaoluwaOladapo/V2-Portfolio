"use client";
import {useState} from "react";
import {motion} from "motion/react";
import {services} from "@/app/data";
import {useUI} from "./ui";
export default function Services(){
 const keys=Object.keys(services);const [i,setI]=useState(0);const {calm}=useUI();
 const key=(e:React.KeyboardEvent)=>{const n=e.key==="ArrowRight"?i+1:e.key==="ArrowLeft"?i-1:e.key==="Home"?0:e.key==="End"?-1:null;if(n===null)return;e.preventDefault();const k=(n+keys.length)%keys.length;setI(k);document.getElementById("tab"+k)!.focus()};
 return <><div role="tablist" aria-label="Services" onKeyDown={key} className="flex flex-wrap gap-2">{keys.map((k,n)=><button key={k} id={"tab"+n} role="tab" aria-selected={i===n} aria-controls="panel" tabIndex={i===n?0:-1} className="btn" onClick={()=>setI(n)}>{k}</button>)}</div>
  <motion.div key={i} id="panel" role="tabpanel" aria-labelledby={"tab"+i} initial={calm?false:{opacity:0,x:30}} animate={{opacity:1,x:0}} className="mt-10 max-w-3xl"><p className="text-3xl md:text-5xl font-display font-bold">{services[keys[i]][0]}</p><p className="mt-5">{services[keys[i]][1]}</p></motion.div></>
}
