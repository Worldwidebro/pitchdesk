"use client";
import {useState} from "react";
import {audiences, sections, revenueScenario} from "@/lib/pitchdesk/model";
const descriptions = ["A shared presentation platform for business opportunities.","Explain the customer problem and its cost.","Show the proposed solution and differentiators.","Document the addressable market with dated sources.","Demonstrate the product using approved synthetic data.","Explain pricing and delivery assumptions.","Explore hypothetical recurring revenue.","Attach verified evidence before external distribution.","Define measurable milestones and dependencies.","Review the opportunity and prepare an approved follow-up."];
export default function InteractiveDeck(){
 const [index,setIndex]=useState(0);
 const [audience,setAudience]=useState<string>("investor");
 const [customers,setCustomers]=useState(100);
 const [price,setPrice]=useState(250);
 const result=revenueScenario(customers,price);
 const money=(n:number)=>n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
 return <main className="mx-auto max-w-5xl px-6 pb-16 pt-28">
 <p className="text-sm text-zinc-400">PitchDesk / Synthetic demonstration</p>
 <h1 className="mb-6 text-4xl font-bold">Interactive pitch deck</h1>
 <a className="inline-block mb-5 underline" href="/interactive/staffing">Compare staffing options →</a>
 <label className="block mb-4">Audience <select className="ml-2 rounded bg-zinc-800 p-2 text-white" value={audience} onChange={e=>setAudience(e.target.value)}>{audiences.map(a=><option key={a}>{a}</option>)}</select></label>
 <nav aria-label="Deck sections" className="flex flex-wrap gap-2 mb-6">{sections.map((s,i)=><button key={s} aria-current={i===index?"step":undefined} className={i===index?"rounded bg-violet-700 p-2 text-white":"rounded border border-zinc-600 p-2"} onClick={()=>setIndex(i)}>{s}</button>)}</nav>
 <section aria-live="polite" className="rounded-2xl border border-zinc-700 p-8 min-h-[320px]">
 <p className="text-sm text-zinc-400">{index+1} / {sections.length} · {audience}</p><h2 className="my-4 text-3xl font-bold">{sections[index]}</h2><p>{descriptions[index]}</p>
 {index===6 && <div className="mt-6 space-y-4"><label className="block">Customers: {customers}<input className="block w-full" type="range" min="0" max="1000" step="10" value={customers} onChange={e=>setCustomers(Number(e.target.value))}/></label><label className="block">Monthly price: {money(price)}<input className="block w-full" type="range" min="0" max="2000" step="50" value={price} onChange={e=>setPrice(Number(e.target.value))}/></label><p className="text-2xl font-bold">{money(result.monthly)} monthly / {money(result.annualized)} annualized</p><p className="text-sm">Hypothetical gross revenue, not actual results, profit or a forecast.</p></div>}
 </section><div className="mt-6 flex justify-between"><button className="rounded border p-3 disabled:opacity-40" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Previous</button><button className="rounded border p-3 disabled:opacity-40" disabled={index===sections.length-1} onClick={()=>setIndex(i=>i+1)}>Next</button></div>
 <p className="mt-6 text-sm text-zinc-400">No data collection, external calls or live transactions are enabled.</p></main>;
}
