"use client";
import {useState} from "react";

const fields = ["Workers", "Hours per week each", "Hourly bill rate ($)", "Growth fee for pilot ($)", "Eligible collected gross profit ($)", "Success fee (%)"];
const usd = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
export default function Staffing(){
  const [inputs,setInputs]=useState(["20","40","36","15000","60000","15"]);
  const [workers,hours,rate,fee,profit,percent]=inputs.map(Number);
  const base=workers*hours*rate*90/7;
  const growth=base+fee+profit*percent/100;
  const valid=inputs.every(v=>v.trim()!=="" && Number(v)>=0) && Number.isSafeInteger(workers) && workers>0 && hours>0 && hours<=168 && rate>0 && percent<=100 && growth<=Number.MAX_SAFE_INTEGER/100;
  return <main className="mx-auto max-w-5xl px-6 pt-28 pb-16 text-zinc-100">
    <p className="text-teal-300">WorldwidebroStaffing / Illustrative scenarios only</p>
    <h1 className="text-4xl font-bold my-5">What would a 90-day pilot cost?</h1>
    <p>Start with one site. Compare workforce coverage with an optional business development program for staffing partners.</p>
    <section className="grid gap-5 my-8 sm:grid-cols-3">{fields.map((label,i)=><label key={label}>{label}
      <input className="block rounded bg-zinc-800 w-full p-3 mt-2" type="number" min="0" step={i===0?1:"any"} value={inputs[i]} onChange={e=>setInputs(inputs.map((v,j)=>j===i?e.target.value:v))}/>
    </label>)}</section>
    <section aria-live="polite" className="grid gap-4 sm:grid-cols-2">
      {valid?[base,growth].map((total,i)=><article key={i} className="border border-zinc-600 rounded-xl p-6">
        <h2>{i?"02 / Workforce + growth":"01 / Workforce operations"}</h2>
        <strong className="block my-4 text-3xl text-teal-300">{usd.format(total)}</strong>
        <p>{i?"Includes option 1 plus approved prospecting and introductions. Exclude existing accounts. Agree on profit calculation and account ownership in writing.":"You define roles, site rules and shifts. We propose recruiting, onboarding coordination, scheduling and weekly reporting."}</p>
      </article>):<p>Enter valid amounts, whole workers, 0–100% fees and weekly hours above zero through 168.</p>}
    </section>
    <p className="my-5 text-zinc-400">Assumes uniform hours for 90 days at a flat bill rate. Option 2 adds a fixed fee and a percentage of eligible collected gross profit. Excludes setup, overtime premiums, taxes and advertising. No quote or revenue guarantee.</p>
    <h2 className="text-xl font-semibold">Proposed decision</h2>
    <p>Choose a site lead and procurement reviewer. Before launch, confirm payroll responsibility, insurance, coverage targets and escalation contacts. Review attendance, fill rate and invoice accuracy before expanding.</p>
  </main>
}
