"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {motion} from "motion/react";
import {useUI} from "./ui";
export default function Hero(){
 const ref=useRef<HTMLElement>(null);const {calm,xray}=useUI();const [time,setTime]=useState("--:--");
 useEffect(()=>{const t=()=>setTime(new Date().toLocaleTimeString("en-GB",{timeZone:"Africa/Lagos"}));t();const i=setInterval(t,1000);return()=>clearInterval(i)},[]);
 useEffect(()=>{const el=ref.current!;if(calm)return;
  const move=(e:PointerEvent)=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;el.querySelectorAll<HTMLElement>("[data-depth]").forEach(n=>gsap.to(n,{x:x*+n.dataset.depth!,y:y*+n.dataset.depth!,duration:.6}))};
  el.addEventListener("pointermove",move);return()=>{el.removeEventListener("pointermove",move);gsap.set(el.querySelectorAll("[data-depth]"),{x:0,y:0})}},[calm]);
 return <header ref={ref} id="top" className="relative min-h-svh overflow-hidden bg-indigo text-chalk flex flex-col justify-end px-5 md:px-12 pb-10 pt-32">
  <div aria-hidden data-depth="30" className="absolute -right-24 top-16 size-[70vmin] rounded-full border-[6vmin] border-dotted border-gold/60"/>
  <img data-depth="-45" src="/portrait.svg" alt="Placeholder portrait of Olaoluwa" className="absolute right-[8%] top-28 w-[42%] max-w-sm rotate-3 rounded-t-full shadow-2xl"/>
  <div aria-hidden data-depth="70" className="absolute right-[38%] top-[48%] size-24 rounded-full bg-coral"/>
  {xray&&<p role="note" className="relative border-2 border-dashed border-coral bg-white text-ink p-4 max-w-md"><b>Why this is here: </b>Says who I am and what I do, then offers two exits: start a project or see proof.</p>}
  <motion.h1 drag={!calm} dragSnapToOrigin className="relative w-fit cursor-grab text-[clamp(3.5rem,16vw,15rem)] drop-shadow-lg">Olaoluwa</motion.h1>
  <p className="relative text-xl md:text-2xl max-w-xl my-4">Web developer and product builder. I design and build websites and digital products. Based in Ibadan, working anywhere.</p>
  <div className="relative flex flex-wrap gap-3"><a className="btn gold" href="#finder">Start a project</a><a className="btn" href="#work">See my work</a></div>
  <p className="relative mt-6">Ibadan, Nigeria <time className="ml-3 tabular-nums">{time} WAT</time></p>
 </header>
}
