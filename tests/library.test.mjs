import {test} from 'node:test'
import assert from 'node:assert/strict'
import {read,validate,sync,report,render} from '../scripts/pitches.mjs'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {execFileSync} from 'node:child_process'

test('library and all audience drafts',()=>{
  assert.equal(report(),fs.readFileSync('ventures/README.md','utf8'))
  const types=read('registries/pitch-types.json')
  assert.equal(new Set(types.map(t=>t.id)).size,25)
  for(const t of types)assert(render(read('ventures/OPS-001/pitch.json'),t).includes(t.question))
  assert.equal(new Set(read('registries/pitch-features.json').map(f=>f.id)).size,100)
})
test('invalid and duplicate IDs rejected',()=>{
  const item={id:'OPS-001',name:'Example'}
  assert.throws(()=>validate([item,item]))
  assert.throws(()=>validate([{...item,id:'../etc'}]))
})
test('preserve edits, reject name changes and deduplicate feedback',()=>{
  const root=process.cwd(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'pitch-'))
  try{
    fs.cpSync('registries',tmp+'/registries',{recursive:true})
    process.chdir(tmp)
    const rows=[{id:'AA-1',name:'Example'}]
    sync(rows,'example')
    fs.writeFileSync('sample.json',JSON.stringify({date:'2026-12-30',outcome:'open',objection:'scope',lesson:'List exclusions'}))
    for(let i=0;i<2;i++)execFileSync(process.execPath,[root+'/scripts/pitches.mjs','learn','AA-1','sample.json'])
    sync(rows,'example')
    assert.throws(()=>sync([{id:'AA-1',name:'Changed'}],'example'))
    assert.equal(read('ventures/AA-1/pitch.json').feedback.length,1)
  }finally{process.chdir(root);fs.rmSync(tmp,{recursive:true})}
})

import {stage,build} from '../scripts/readiness.mjs'
test('readiness requires evidence beyond deployment',()=>{
  const row={repo:'org/project',venture:'A-1',state:'READY'}
  const p={audience:'a',offer:'b',problem:'c',ask:'d',proof:[]}
  assert.equal(stage(row,p),'Collect proof')
  assert.equal(stage({...row,review:'conflict'},p),'Review identity')
  assert.equal(stage({...row,state:'ERROR'},p),'Check deployment')
  assert.equal(stage({...row,repo:null},p),'Find repository')
  assert.equal(stage({...row,venture:null},p),'Resolve identity')
  p.proof.push({claim:'example',date:'2026-12-30',source:'fixture'})
  assert.equal(stage(row,p),'Review evidence')
})
test('Vercel inventory requires complete unique projects and linked briefs',()=>{
  const data=read('registries/vercel-projects.json')
  assert.equal(build(data),fs.readFileSync('ventures/READINESS.md','utf8'))
  assert.throws(()=>build({...data,projects:data.projects.slice(1)}))
  const projects=[...data.projects]
  projects[1]=projects[0]
  assert.throws(()=>build({...data,projects}))
  assert.throws(()=>validate([{id:'AB-01-Test',name:'a'},{id:'AB-01-TEST',name:'b'}]))
})
