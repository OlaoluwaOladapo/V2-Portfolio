"use client";
import {createContext,useContext} from "react";
export const Ctx=createContext({xray:false,calm:false});
export const useUI=()=>useContext(Ctx);
export function Section({id,title,why,className="",children}:{id:string;title:string;why:string;className?:string;children:React.ReactNode}){
 const {xray}=useUI();
 return <section id={id} aria-label={title} className={`px-5 md:px-12 py-20 ${className}`}>
  {xray&&<p role="note" className="mb-6 max-w-xl border-2 border-dashed border-coral bg-white text-ink p-4"><b>Why this is here: </b>{why}</p>}
  <h2>{title}</h2>{children}</section>
}
