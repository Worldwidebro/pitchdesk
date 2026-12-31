import {read,validate} from './pitches.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'

export function stage(x,p){
  if(!x.repo)return 'Find repository'
  if(!x.venture)return 'Resolve identity'
  if(x.review)return 'Review identity'
  if(x.state!=='READY')return 'Check deployment'
  if(![p.problem,p.offer,p.ask,p.audience].every(v=>v?.trim()))return 'Prepare brief'
  if(!p.proof.some(e=>e.claim && e.source && e.date))return 'Collect proof'
  return 'Review evidence'
}
const order=['Review evidence','Collect proof','Check deployment','Review identity','Prepare brief','Resolve identity','Find repository']
export function build(snapshot){
  const {projects,expectedProjects,asOf,team}=snapshot
  assert.equal(projects.length,expectedProjects)
  assert.equal(new Set(projects.map(x=>x.id)).size,expectedProjects)
  const ids=new Set()
  const rows=projects.map(x=>{
    assert(/^prj_\w+$/.test(x.id))
    assert(!x.repo || /^[\w.-]+\/[\w.-]+$/.test(x.repo))
    let p
    if(x.venture){
      validate([{id:x.venture,name:x.label}])
      p=read('ventures/'+x.venture+'/pitch.json')
      assert.equal(p.id,x.venture)
      ids.add(p.id)
    }
    return {...x,step:stage(x,p)}
  }).sort((a,b)=>order.indexOf(a.step)-order.indexOf(b.step)||a.name.localeCompare(b.name,'en'))
  const links=rows.filter(x=>x.repo)
  const other=fs.readdirSync('ventures',{withFileTypes:true}).filter(d=>d.isDirectory()&&!ids.has(d.name)).map(d=>d.name).sort()
  return ['# Pitch preparation by readiness','',team+' · '+asOf+' · Latest production attempt per project',
  '',rows.length+' projects · '+new Set(links.map(x=>x.repo.toLowerCase())).size+' distinct repositories · '+ids.size+' matched briefs · '+other.length+' additional briefs outside the crosswalk',
  '', 'Start with evidence review and proof collection. Resolve blockers before customer use. READY only describes a Vercel build. No row certifies revenue, business readiness or approval.',
  '', 'Source: [IDCrosslink, December 21](https://github.com/Worldwidebro/IDCrosslink/blob/main/registries/CROSSWALK-REGISTRY.yaml) joined by Vercel project ID. Repository links reflect deployment metadata. [Snapshot](../registries/vercel-projects.json).',
  '',...order.map(s=>'- '+s+' · '+rows.filter(x=>x.step===s).length),'',
  '| Next action | Vercel project | GitHub | Production | Venture brief |',
  '|---|---|---|---|---|',...rows.map(x=>'| '+x.step+' | ['+x.name+'](https://vercel.com/'+team+'/'+x.name+') | '+(x.repo?'['+x.repo+'](https://github.com/'+x.repo+')':'Unknown')+' | '+x.state+' | '+(x.venture?'['+x.venture+']('+x.venture+'/pitch.json)':x.candidate?'Candidate '+x.candidate:'Unassigned')+' |'),
  '','## Outside the verified project join','',other.map(id=>'['+id+']('+id+'/pitch.json)').join(' · '),''].join('\n')
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const output=build(read('registries/vercel-projects.json'))
 if(process.argv.includes('--check'))assert.equal(fs.readFileSync('ventures/READINESS.md','utf8'),output)
 else fs.writeFileSync('ventures/READINESS.md',output)
}
