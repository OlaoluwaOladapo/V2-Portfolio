"use client";
import {useRef,useState} from "react";
import {motion,useMotionValue} from "motion/react";
import {tools} from "@/app/data";
import {useUI} from "./ui";
export default function IdCard(){
 const [back,setBack]=useState(false);const {calm}=useUI();const box=useRef<HTMLDivElement>(null),x=useMotionValue(0),y=useMotionValue(0);
 const start=useRef([0,0]);const flip=()=>setBack(b=>!b);
 const key=(e:React.KeyboardEvent)=>{const d:any={ArrowLeft:[x,-20],ArrowRight:[x,20],ArrowUp:[y,-20],ArrowDown:[y,20]};const m=d[e.key];if(m){e.preventDefault();m[0].set(Math.max(-100,Math.min(100,m[0].get()+m[1])))}};
 return <div ref={box} className="flex flex-col items-center gap-4 py-6">
  <motion.button id="idcard" aria-label={`ID card, ${back?"back":"front"} side. Enter flips, arrow keys move.`} drag dragConstraints={box} dragMomentum={!calm} style={{x,y,touchAction:"none",perspective:1000}} onPointerDown={e=>{start.current=[e.clientX,e.clientY]}} onClick={e=>{if(!e.detail||Math.hypot(e.clientX-start.current[0],e.clientY-start.current[1])<6)flip()}} onKeyDown={key} className="relative w-72 h-[27rem] cursor-grab text-left">
   <motion.span className="block absolute inset-0" style={{transformStyle:"preserve-3d"}} animate={{rotateY:back?180:0}} transition={{duration:calm?0:.6}}>
    <span aria-hidden={back} className="face block bg-ink text-chalk"><img draggable={false} src="/portrait.svg" alt="" className="h-60 w-full object-cover rounded-xl"/><span className="block mt-4 text-3xl font-extrabold font-display">Olaoluwa Oladapo</span><span className="block">Web developer & product builder</span><span className="block mt-3 text-gold">8+ years. Ibadan, NG</span></span>
    <span aria-hidden={!back} className="face block bg-gold text-ink" style={{transform:"rotateY(180deg)"}}><span className="block text-2xl font-extrabold font-display mb-3">What I carry</span><span className="flex flex-wrap gap-2">{tools.map(t=><span key={t} className="border border-ink rounded-full px-2 text-sm">{t.replace("-"," ")}</span>)}</span></span>
   </motion.span>
  </motion.button>
  <p>Drag it. Tap or press Enter to flip.</p></div>
}
