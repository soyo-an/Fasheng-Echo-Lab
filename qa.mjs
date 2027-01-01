import worker from './dist/server/index.js'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
let db=new DatabaseSync(':memory:')
let env={DB:{prepare(sql){let stmt=db.prepare(sql);return {run:()=>stmt.run(),bind:(...args)=>({run:()=>stmt.run(...args)})}}}}
let html=await(await worker.fetch(new Request('https://example.org/'),env)).text()
let js=html.split('<script>')[1].split('</script>')[0]
let rowset=new Function('art','box','phase','document','showMock',js+';show=showMock;play=()=>plays++;begin();return list')({}, {append(){}},{}, {createElement:()=>({})},()=>{})

let data={id:crypto.randomUUID(),device:'有线',repeat:false,errors:0,rows:rowset.map(r=>[...r,1,1,250])}
let post=async()=>{let body=JSON.stringify(data);return worker.fetch(new Request('https://example.org/results',{method:'POST',headers:{'content-type':'application/json','content-length':String(Buffer.byteLength(body))},body}),env)}
for(let i=0;i<2;i++)assert.equal(await(await post()).text(),'saved')
assert.equal(db.prepare('select * from echo01').all().length,1)
data.rows.pop()
assert.equal((await post()).status,400)
console.log('PASS')
