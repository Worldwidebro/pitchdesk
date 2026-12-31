import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {pathToFileURL} from 'node:url'

export const read = p => JSON.parse(fs.readFileSync(p,'utf8'))
const write = (p,data) => fs.writeFileSync(p,JSON.stringify(data,null,2)+'\n')
const folder = id => 'ventures/'+id
const file = id => folder(id)+'/pitch.json'
const list = () => fs.readdirSync('ventures',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort()
export function validate(rows){
  const ids=new Set()
  for(const {id,name} of rows){
    assert(/^[A-Z][A-Za-z0-9-]{1,60}$/.test(id) && !ids.has(id.toLowerCase()),'Invalid or duplicate identity '+id)
    assert(typeof name==='string' && name.trim() && !/[\r\n]/.test(name))
    ids.add(id.toLowerCase())
  }
}
export function sync(rows,source){
  validate(rows)
  for(const {id,name} of rows){
    if(fs.existsSync(file(id))) assert.equal(read(file(id)).name,name,'Review name conflict for '+id)
  }
  for(const {id,name} of rows){
    if(fs.existsSync(file(id))) continue
    fs.mkdirSync(folder(id),{recursive:true})
    write(file(id),{id,name,source,identity:'unconfirmed',audience:'',problem:'',offer:'',proof:[],ask:'',feedback:[]})
  }
}
export function render(p,t){
  return ['# '+p.name+' | '+t.title,'Internal draft • '+p.id,'## Audience',p.audience||t.buyer,
    '## Decision to explore',t.question,'## Current constraint',p.problem||'Confirm the cost and frequency with the buyer.',
    '## Proposal',p.offer||'Define scope, exclusions and owner.',
    '## Evidence',...p.proof.map(x=>x.claim+' — '+x.source+' ('+x.date+')'),
    ...(!p.proof.length?['Evidence required before sharing.']:[]),
    '## Next step',p.ask||'Confirm the decision maker and review date.'].join('\n\n')
}
export function report(){
  const rows=list().map(id=>{const p=read(file(id));assert.equal(p.id,id);return p})
  validate(rows)
  const clean=s=>s.replace(/[|<>()\[\]\\]/g,' ')
  return ['# Internal pitch library','','[Vercel preparation queue](READINESS.md)','','Run `node scripts/pitches.mjs draft OPS-001 enterprise` to preview a draft.',
    'Folders · '+rows.length+' / Confirmed identities · '+rows.filter(p=>p.identity==='confirmed').length+' / Reviewed deck content requires separate approval.',
    '','| Venture | Identity | Brief | Evidence records | Feedback |','|---|---|---|---|---|',
    ...rows.map(p=>'| ['+p.id+' · '+clean(p.name)+']('+p.id+'/pitch.json) | '+p.identity+' | '+([p.offer,p.problem,p.ask].every(Boolean)?'Draft':'Incomplete')+' | '+p.proof.length+' | '+p.feedback.length+' |')].join('\n')+'\n'
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const [cmd,arg,key]=process.argv.slice(2)
 const types=read('registries/pitch-types.json')
 if(cmd==='draft'||cmd==='learn'){
   assert(list().includes(arg))
   const p=read(file(arg))
   if(cmd==='draft'){
     const t=types.find(x=>x.id===key);assert(t,'Unknown pitch type');console.log(render(p,t))
   }else{
     const {date,outcome,objection,lesson}=read(key)
     assert(/^\d{4}-\d\d-\d\d$/.test(date)&&Number.isFinite(Date.parse(date)))
     assert(['won','lost','open'].includes(outcome)&&[objection,lesson].every(x=>typeof x==='string'&&x.trim()))
     const entry={date,outcome,objection,lesson}
     if(!p.feedback.some(x=>JSON.stringify(x)===JSON.stringify(entry)))p.feedback.push(entry)
     write(file(arg),p)
   }
 }else if(cmd==='sync')sync(read(arg),path.basename(arg))
 else assert(['index','check'].includes(cmd),'Expected sync, draft, learn, index or check')
 if(cmd==='check')assert.equal(fs.readFileSync('ventures/README.md','utf8'),report())
 else if(cmd!=='draft')fs.writeFileSync('ventures/README.md',report())
}
