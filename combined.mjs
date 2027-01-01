export default {async fetch(req,env){
 const path=new URL(req.url).pathname
 if(path==='/'&&req.method==='GET')return new Response(PAGE,{headers:{'content-type':'text/html;charset=utf-8'}})
 if(path==='/echo2'&&req.method==='GET')return new Response(SECOND,{headers:{'content-type':'text/html;charset=utf-8'}})
 if(path==='/results2')return second(req,env,path)
 const bad=()=>new Response('invalid',{status:400})
 if(path!='/results'||req.method!='POST'||req.headers.get('content-type')!='application/json'||Number(req.headers.get('content-length')||99999)>4096)return bad()
 const {id,device,repeat,errors,rows}=await req.json().catch(()=>null)??{}
 if(typeof id!='string'||!/^[-0-9a-f]{36}$/.test(id)||!['有线','蓝牙','其他'].includes(device)||typeof repeat!='boolean'||!Number.isSafeInteger(errors)||errors<0||!Array.isArray(rows)||rows.length!==16)return bad()
 let seen=new Set()
 for(let r of rows){
 if(!Array.isArray(r)||r.length!==7||!r.every(Number.isSafeInteger))return bad()
 let [s,a,b,d,n,p,t]=r
 if(![-1,1].includes(s)||![145,190,250,295].includes(a)||b!==440-a||![0,260].includes(d)||n<0||n>2||p<1||t<0)return bad()
 seen.add([s,a,d].join())
 }
 if(seen.size!==16)return bad()
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS echo01 (id TEXT PRIMARY KEY,device TEXT,repeat_device INTEGER,errors INTEGER,trials TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP)').run()
 await env.DB.prepare('INSERT OR IGNORE INTO echo01(id,device,repeat_device,errors,trials) VALUES(?,?,?,?,?)').bind(id,device,+repeat,errors,JSON.stringify(rows)).run()
 return new Response('saved')
}}

async function second(req,env,path){
const bad=()=>new Response('invalid',{status:400})
 if(path!='/results2'||req.method!='POST'||req.headers.get('content-type')!='application/json'||Number(req.headers.get('content-length')||99999)>4096)return bad()
 const {id,device,repeat,errors,rows}=await req.json().catch(()=>null)??{}
 if(typeof id!='string'||!/^[-0-9a-f]{36}$/.test(id)||!['有线','蓝牙','其他'].includes(device)||typeof repeat!='boolean'||!Number.isSafeInteger(errors)||errors<0||!Array.isArray(rows)||rows.length!==40)return bad()
 let seen=new Set()
 for(let r of rows){
 if(!Array.isArray(r)||r.length!==9||!r.every(Number.isSafeInteger))return bad()
 let [s,a,b,x,y,m,n,p,t]=r
 if(![-1,1].includes(s)||![145,190,250,295].includes(a)||b!==440-a||m<0||m>4||![(x===0&&y===0),(x===260&&y===260),(x>=110&&x<=410&&y>=110&&y<=410),(x===a+40&&y===b+40),(x===b+40&&y===a+40)][m]||n<0||n>2||p<1||t<0)return bad()
 seen.add([s,a,m].join())
 }
 if(seen.size!==40)return bad()
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS echo02 (id TEXT PRIMARY KEY,device TEXT,repeat_device INTEGER,errors INTEGER,trials TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP)').run()
 await env.DB.prepare('INSERT OR IGNORE INTO echo02(id,device,repeat_device,errors,trials) VALUES(?,?,?,?,?)').bind(id,device,+repeat,errors,JSON.stringify(rows)).run()
 return new Response('saved')
}