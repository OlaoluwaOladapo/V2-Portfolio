"use client";
import {useState} from "react";
import {WA,EMAIL} from "@/app/data";
export function Notes(){
 const [n,setN]=useState("");const t=encodeURIComponent("Note from your site: "+n);
 return <div className="max-w-xl"><p className="mb-4">Feedback, ideas or a quick hello. Only I see it. What should I build next?</p>
  <label htmlFor="note" className="font-bold">Your note</label><textarea id="note" maxLength={280} value={n} onChange={e=>setN(e.target.value)} className="block w-full h-32 bg-gold p-4 my-2 -rotate-1"/>
  <p>{280-n.length} characters left</p>{n.trim()&&<div className="flex gap-3 mt-3"><a className="btn" href={`${WA}?text=${t}`}>Send on WhatsApp</a><a className="btn" href={`mailto:${EMAIL}?body=${t}`}>Send by email</a></div>}</div>
}
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=(b:string[])=>L.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]));
export function Game(){
 const [b,setB]=useState<string[]>(Array(9).fill(""));const w=win(b),done=w||b.every(Boolean);
 const play=(i:number)=>{if(b[i]||done)return;const c=[...b];c[i]="X";if(!win(c)){const free=c.map((v,j)=>v?-1:j).filter(j=>j>=0);const find=(p:string)=>free.find(j=>{const d=[...c];d[j]=p;return win(d)});const m=find("O")??find("X")??(free.includes(4)?4:free[0]);if(m!==undefined)c[m]="O"}setB(c)};
 return <div className="my-8"><h3>Bored? Beat me first</h3><p aria-live="polite">{w?(b[w[0]]==="X"?"You win.":"I win."):done?"Draw.":"Your move. You are X."}</p>
  <div className="grid grid-cols-3 gap-1 w-48 my-3">{b.map((v,i)=><button key={i} aria-label={`Square ${i+1} ${v||"empty"}`} onClick={()=>play(i)} className="h-16 border-2 text-2xl font-bold">{v}</button>)}</div><button className="btn" onClick={()=>setB(Array(9).fill(""))}>New game</button></div>
}
