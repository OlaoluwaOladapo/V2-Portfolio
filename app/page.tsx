"use client";
import {useEffect,useRef,useState} from "react";
import Lenis from "lenis";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {Ctx,Section} from "@/components/ui";
import Hero from "@/components/Hero";import IdCard from "@/components/IdCard";import Work from "@/components/Work";import Services from "@/components/Services";import Process from "@/components/Process";import Finder from "@/components/Finder";import {Notes,Game} from "@/components/Extras";
import {socials,experience,education,ventures,SITE} from "./data";
export default function Page(){
 const [simple,setSimple]=useState(false),[reduced,setReduced]=useState(false),[xray,setX]=useState(false),[sound,setSound]=useState(false);
 const intro=useRef<HTMLDialogElement>(null),audio=useRef<AudioContext|null>(null);const calm=simple||reduced;
 useEffect(()=>{const m=matchMedia("(prefers-reduced-motion: reduce)");const f=()=>setReduced(m.matches);f();m.addEventListener("change",f);let seen=false;try{seen=!!sessionStorage.getItem("intro")}catch{}if(!seen)intro.current?.showModal();return()=>m.removeEventListener("change",f)},[]);
 useEffect(()=>{document.documentElement.classList.toggle("simple",calm);if(calm)return;const l=new Lenis({autoRaf:true,anchors:true});l.on("scroll",ScrollTrigger.update);return()=>l.destroy()},[calm]);
 useEffect(()=>{ScrollTrigger.refresh()},[xray]);
 const beep=()=>{const a=audio.current!;const o=a.createOscillator(),g=a.createGain();o.frequency.value=520;g.gain.setValueAtTime(.06,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.12);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.12)};
 const toggleSound=()=>{if(!sound){audio.current??=new AudioContext();audio.current.resume();beep()}setSound(!sound)};
 const close=(s=false)=>{if(s)setSimple(true);intro.current?.close()};
 return <Ctx.Provider value={{xray,calm}}>
  <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 btn gold">Skip to content</a>
  <dialog ref={intro} aria-label="Intro" onClose={()=>{try{sessionStorage.setItem("intro","1")}catch{}}} className="m-0 w-screen h-dvh max-w-none max-h-none bg-ink text-chalk p-8 open:flex flex-col justify-center items-start">
   <p className={`font-display font-extrabold text-[clamp(3rem,11vw,10rem)] leading-none ${calm?"":"animate-pulse"}`}>Got an idea?<br/>Let's build it.</p>
   <div className="flex flex-wrap gap-3 mt-8"><button className="btn gold" onClick={()=>close()}>Enter the studio</button><button className="btn" onClick={()=>close()}>Skip intro</button><button className="btn" onClick={()=>close(true)}>Simple mode</button></div></dialog>
  <nav aria-label="Main" className="fixed top-0 inset-x-0 z-40 flex flex-wrap gap-x-2 p-2 bg-chalk/95 text-sm whitespace-nowrap">
   {["work","about","services","finder"].map(s=><a key={s} href={"#"+s} className="px-2 py-2 capitalize font-semibold">{s}</a>)}
   <span className="ml-auto flex gap-2"><button className="btn !py-1" aria-pressed={xray} onClick={()=>setX(!xray)}>Design X-Ray</button><button className="btn !py-1" aria-pressed={simple} onClick={()=>setSimple(!simple)}>Simple</button><button className="btn !py-1" aria-pressed={sound} onClick={toggleSound}>Sound {sound?"on":"off"}</button></span></nav>
  <div onClick={e=>{if(sound&&(e.target as HTMLElement).closest("button,a"))beep()}}>
  <Hero/><main id="main">
  <Section id="work" title="Things I've made" why="Proof comes early. Filters let a visitor find work like theirs."><Work/></Section>
  <Section id="about" title="Hi, I'm Olaoluwa" why="A person to trust, not just a list of outputs." className="bg-white">
   <p className="text-2xl max-w-3xl">8+ years turning ideas into websites, products and brands. Founder of Princedaps Global, CEO of PressPoint Communications.</p>
   <div className="lg:grid grid-cols-2 gap-10 mt-6"><IdCard/><div><h3>Experience</h3><ul>{experience.map(e=><li key={e} className="border-b py-2">{e}</li>)}</ul><h3 className="mt-8">Education</h3><ul>{education.map(e=><li key={e} className="border-b py-2">{e}</li>)}</ul></div></div></Section>
  <Section id="ventures" title="Things I own" why="Running businesses shows I understand the client's side." className="bg-gold"><ul className="md:grid grid-cols-3 gap-8">{ventures.map(([n,r,d])=><li key={n} className="border-t-4 border-ink pt-3 mb-8"><h3>{n}</h3><p className="font-bold">{r}</p><p>{d}</p></li>)}</ul><a className="btn" href={SITE+"/contact?type=investment"}>Talk about Ebun Farms</a></Section>
  <Section id="services" title="What I build" why="Visitors pick their problem and see only what matters to it."><Services/></Section>
  <Section id="process" title="How it goes" why="Answers 'what happens after I hire you?' before it is asked." className="bg-ink text-chalk"><Process/></Section>
  <Section id="finder" title="Find your build" why="Four answers qualify the project and travel with the enquiry."><Finder/></Section>
  <Section id="notes" title="Leave a note" why="A low-pressure way to talk before committing." className="bg-white"><Notes/></Section>
  </main>
  <footer className="bg-indigo text-chalk px-5 md:px-12 py-16"><h2>Got an idea? Let's build it.</h2><ul className="flex flex-wrap gap-3">{socials.map(([n,u])=><li key={n}><a className="btn" href={u}>{n}</a></li>)}</ul><Game/>
   <p>© 2026 Olaoluwa Oladapo. Made in Ibadan. PressPoint Communications is a trading name of Princedaps Global Ltd.</p><button className="underline mt-3" onClick={()=>{window.scrollTo(0,0);intro.current?.showModal()}}>Replay intro</button></footer>
  </div></Ctx.Provider>
}
