import worker from './dist/server/index.js'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
let db=new DatabaseSync(':memory:')
let env={DB:{prepare(sql){let stmt=db.prepare(sql);return {run:()=>stmt.run(),bind:(...args)=>({run:()=>stmt.run(...args)})}}}}
let html=await(await worker.fetch(new Request('https://example.org/echo2'),env)).text()
let js=html.split('<script>')[1].split('</script>')[0]
let gen=new Function('art','box','phase','document',js+`
show=()=>{};play=()=>plays++;begin();rows=list.map(q=>[...q,q[1]<q[2]?1:2,1,100]);return [rows,report()]`)
for(let i=0;i<100;i++){
let [rows,report]=gen({},{append(){},querySelectorAll:()=>[]},{},{createElement:()=>({})})
assert.equal(report.match(/8\/8/g).length,5);assert.equal(report.match(/<details>/g).length,40)
let data={id:crypto.randomUUID(),device:'有线',repeat:false,errors:0,rows}
let post=async()=>{let body=JSON.stringify(data);return worker.fetch(new Request('https://example.org/results2',{method:'POST',headers:{'content-type':'application/json','content-length':String(Buffer.byteLength(body))},body}),env)}
assert.equal(await(await post()).text(),'saved')
rows[0]=rows[1];assert.equal((await post()).status,400)
}
console.log('PASS 100')
let buttons=[],box={set innerHTML(x){buttons=[]},append(x){buttons.push(x)},querySelectorAll(x){return x==='button'?buttons:[]},insertAdjacentHTML(_,v){assert.equal(v.match(/<details>/g).length,40)}}
let run=new Function('art','box','phase','document','buttonsNow',js+`
play=q=>{plays++;start=performance.now()};begin()
for(let i=0;i<40;i++){let b=buttonsNow();b[0].onclick({target:b[0]});b[1].onclick();if(rows.length%10===0&&rows.length<40)buttonsNow()[0].onclick()}
return rows.length`)
assert.equal(run({},box,{},{createElement:()=>({})},()=>buttons),40)
console.log('40 complete')
