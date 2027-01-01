import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
for(let path of ['/lab','/lab/en','/','/echo2','/echo3','/?lang=en','/echo2?lang=en','/echo3?lang=en']){
let h=await(await worker.fetch(new Request('https://test'+path),{})).text()
let js=h.split('<script>')[1].split('</script>')[0]
new Function(js)
if(path.startsWith('/lab')){
let nodes={},doc={documentElement:{lang:path.endsWith('en')?'en':'zh'},getElementById:id=>nodes[id]??={style:{},innerHTML:''}}
for(let n=0;n<=3;n++){
new Function('document','localStorage','addEventListener',js)(doc,{getItem:key=>+key.slice(-1)<=n?'1':null},()=>{})
assert.equal(nodes.cards.innerHTML.match(/<article>/g).length,3)
assert.equal(nodes.start.hidden,n===3)
console.log(path,n,nodes.start.href)
}
}else if(path.includes('lang=en')){assert(h.includes('gear.selectedIndex'));console.log(h.match(/show\('Listen .{0,90}/)?.[0],h.includes('Next study'))}
}
