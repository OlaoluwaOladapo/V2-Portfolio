"use client";
import {useState} from "react";
import {quiz,SITE,WA,EMAIL} from "@/app/data";
const rec:Record<string,[string,string]>={"Website":["Focused website","A clear site with one main action."],"Web app":["Web app first version","The smallest useful platform, then iterate."],"Brand identity":["Identity system","Logo, type, colour and usage rules."],"AI workflow":["AI assistant or automation","Start with your most repeated task."]};
const extra:Record<string,string>={"Looking credible":"Lead with proof and a clear story.","Getting enquiries":"Add a short form and WhatsApp button.","Manual work":"Automate the handoffs.","A launch date":"Launch a lean version first."};
export default function Finder(){
 const [s,setS]=useState<Record<string,string>>({});
 const q=new URLSearchParams(s).toString();const msg=`Hi Olaoluwa, I'd like to start a project.\n${Object.entries(s).map(([k,v])=>k+": "+v).join("\n")}`;
 const r=rec[s.need];
 return <div className="lg:grid grid-cols-2 gap-12">
  <div>{quiz.map(([k,label,opts])=><fieldset key={k} className="mb-6"><legend className="text-xl font-bold mb-2">{label}</legend><div className="flex flex-wrap gap-2">{opts.map(o=><button key={o} className="btn" aria-pressed={s[k]===o} onClick={()=>setS({...s,[k]:o})}>{o}</button>)}</div></fieldset>)}</div>
  <div className="self-start sticky top-24 bg-indigo text-chalk p-8 rounded-3xl"><div aria-live="polite" id="result"><h3>{r?r[0]:"Your recommendation"}</h3><p>{r?r[1]:"Pick what you need to see a suggestion."}</p>{s.who&&<p>Shaped for: {s.who.toLowerCase()}.</p>}{s.stage&&<p>Starting point: {s.stage.toLowerCase()}.</p>}{s.block&&<p>{extra[s.block]}</p>}</div>
   <div className="flex flex-wrap gap-3 mt-6"><a id="inquire" className="btn gold" href={`${SITE}/contact${q?"?"+q:""}`}>Start a project</a><a className="btn" href={`${WA}?text=${encodeURIComponent(msg)}`}>WhatsApp</a><a className="btn" href={`mailto:${EMAIL}?subject=Project%20enquiry&body=${encodeURIComponent(msg)}`}>Email</a></div></div></div>
}
