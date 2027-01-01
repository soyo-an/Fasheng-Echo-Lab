import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
let h=read('second.html').replaceAll('echo02','echo03').replaceAll('试测 02','试测 03').replace('另一面墙','主动探测').replace('只听一面墙','你想先听哪面墙？').replace('6–10','8–12').replace('用于比较五种回声条件','另记录探测方向次数，用于比较五种听法').replace('另一侧有时也会响，请忽略它。','有些题左右分开播放，有些题可以自由选择听哪侧。每次都比较同一侧的两组间隔。').replace("['单侧','固定','随机','同向','反向']","['相同音色','低音与高音','木声与金属声','自动交替','主动探测']")
let swap=(a,b,v)=>h=h.slice(0,h.indexOf(a))+v+h.slice(h.indexOf(b,h.indexOf(a)))
swap(' let rand=', ' blocks[i]',` let [x,y]=(j^(k&1)^(k>>1))?[b+40,a+40]:[260,260]
`)
swap('async function play','function check',`let probes=[0,0]
function echo(t,side,m){
 if(m!==1&&m!==2)return tone(t,side)
 let parts=m===1?[[side<0?480:960,1,.052]]:side<0?[[530,.67,.055],[1070,.23,.032],[1590,.1,.022]]:[[780,.6,.095],[1310,.25,.075],[2030,.15,.05]]
 for(let [hz,v,len] of parts){
 let o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner()
 o.frequency.value=hz;p.pan.value=side
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol.value*.0016*v,t+.005);g.gain.exponentialRampToValueAtTime(.00001,t+len)
 o.connect(g).connect(p).connect(ac.destination);o.start(t);o.stop(t+len+.005)
 }}
async function play(q,side=0,review=false){
 let btn=[...box.querySelectorAll('button')],old=btn.map(x=>x.disabled)
 btn.forEach(x=>x.disabled=true)
 try{ac??=new AudioContext();await ac.resume();let t=ac.currentTime+.08,ms=350
 if(typeof q==='number')tone(t,q)
 else{
 let seq=side?[side]:q[5]===3?[-1,1]:[0]
 for(let j=0;j<seq.length;j++)for(let k=0;k<2;k++){
 let a=t+j*1.95+k*.85;tone(a,0)
 if(!seq[j]||seq[j]===q[0])echo(a+q[k+1]/1000,q[0],q[5])
 if(!seq[j]||seq[j]!==q[0])echo(a+q[k+3]/1000,-q[0],q[5])
 }
 ms=1500+(seq.length-1)*1950
 if(!review){plays++;if(side)probes[side<0?0:1]++}
 }
 setTimeout(()=>{btn.forEach((x,i)=>x.disabled=review?old[i]:typeof q!=='number'&&q[5]===4&&i>=2&&!probes[q[0]<0?0:1]);start=performance.now()},ms)
 }catch{btn.forEach((x,i)=>x.disabled=old[i]);phase.textContent='播放失败，请重试'}
}
`)
h=h.replace('plays=0;phase','plays=0;probes=[0,0];phase').replace('performance.now()-start)])','performance.now()-start),...probes])').replace('[-1,110,340,260,260,1]','[-1,110,340,260,260,0]')
swap(" show('听'+", 'function report',` let m=q[5],active=m===4
 let desc=['两侧音色相同。','左耳低音，右耳高音。','左耳是短木声，右耳是金属声。','先播放左耳两组，再播放右耳两组。只判断指定耳朵。','任选一侧探测，每次播放该侧两组。至少听一次指定侧即可作答。'][m]
 let controls=active?[['探测左墙',()=>play(q,-1)],['探测右墙',()=>play(q,1)]]:[[m===3?'播放左侧两组 → 右侧两组':'播放两组',()=>play(q)]]
 show('听'+(q[0]<0?'左':'右')+'墙，哪组更近？','<progress value="'+rows.length+'" max="40"></progress><p>'+desc+' 间隔短的一组更近。</p>',...controls,['第一组',()=>pick(1)],['第二组',()=>pick(2)],['分不清',()=>pick(0)])
 box.querySelectorAll('button').forEach((el,i)=>el.disabled=i>=controls.length)
}
function report`.replace('function report',''))
h=h.replace('同向和反向指另一侧距离的变化方向。','重听按额外点击播放的次数统计，交替与主动的每次播放内容不同。').replace('复听原题','复听双侧').replace('if(el.dataset.solo)q[3]=q[4]=0\n play(q)','play(q,el.dataset.solo?q[0]:0,true)')
fs.writeFileSync('third.html',h)
new Function(h.split('<script>')[1].split('</script>')[0])
let a=read('combined.mjs'),third=a.slice(a.indexOf('async function second')).replace('function second','function third').replaceAll('echo02','echo03').replace('/results2','/results3').replace('length!==9','length!==11').replace('m,n,p,t]=r','m,n,p,t,l,rgt]=r').replace(/!\[\(x===0.*?\]\[m\]/,'!((x===260&&y===260)||(x===b+40&&y===a+40))||l<0||rgt<0||(m===4?(l+rgt!==p||(s<0?l:rgt)<1):l+rgt!==0)')
a=a.replace(" if(path==='/echo2'",` if(path==='/echo3'&&req.method==='GET')return new Response(THIRD,{headers:{'content-type':'text/html;charset=utf-8'}})
 if(path==='/results3')return third(req,env,path)
 if(path==='/echo2'`)
fs.writeFileSync('dist/server/index.js',['index','second','third'].map((f,i)=>'const '+['PAGE','SECOND','THIRD'][i]+'='+JSON.stringify(read(f+'.html'))+';').join('\n')+'\n'+a+'\n'+third)
fs.writeFileSync('qa3.mjs',read('qa2.mjs').replaceAll('echo02','echo03').replaceAll('/echo2','/echo3').replaceAll('/results2','/results3').replace('1,100]','1,100,+(q[5]===4&&q[0]<0),+(q[5]===4&&q[0]>0)]').replace('b[1].onclick()','b.at(-3).onclick()'))
