import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
const child=spawn(process.execPath,['preview.mjs'])
child.stderr.pipe(process.stderr)
try {
 await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('exit',()=>reject(Error('preview unavailable')))})
 for (const path of ['/lab','/lab/en','/','/echo2','/echo3','/?lang=en','/echo2?lang=en','/echo3?lang=en']){
  const r=await fetch('http://127.0.0.1:8787'+path)
  assert.equal(r.status,200)
  assert.match(await r.text(),/Local preview/)
 }
 console.log('Preview OK')
} finally {child.kill()}
