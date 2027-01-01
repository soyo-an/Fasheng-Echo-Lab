import './build3.mjs'
import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'),out='dist/server/index.js'
const catalog=[
{key:'echo01',url:'/',count:16,time:'3',title:['听出远近','Hear the distance'],desc:['从单侧回声开始，比较一面墙和两面墙的听感。','Compare echoes from one wall and two.']},
{key:'echo02',url:'/echo2',count:40,time:'6–10',title:['只听一面墙','Focus on one wall'],desc:['注意指定的一侧，听听另一侧的变化会怎样影响判断。','Focus on one ear as the opposite echo changes.']},
{key:'echo03',url:'/echo3',count:40,time:'8–12',title:['主动探测','Choose where to listen'],desc:['试试不同音高、音色、交替播放和自己选择探测方向。','Try pitch, timbre, alternating echoes and choosing a side yourself.']}]
let dict=Object.fromEntries(`发生|Fasheng
回声距离实验|Echo distance
回声|Echo
音量|Volume
听觉实验　·　约|Listening study · about
分钟|min
发生　·　志愿者试测|Fasheng · Study
立体声耳机|Stereo headphones
低音量开始|Start low
播放失败，请换用新版浏览器或重试|Playback failed. Retry in a recent browser.
耳机校准|Channel check
请检查耳机方向|Check your headphones
关闭单声道和空间音效，确认左右佩戴正确。|Turn off mono and spatial audio. Check the left and right earcups.
重新校准|Try again
声音在哪一边？|Which ear heard the sound?
每次只播放一个短音。请按听到的方向选择。|One short tone plays each time. Choose the side you heard.
再听一次|Replay
左耳|Left ear
右耳|Right ear
练习|Practice
哪一次墙更近？|When was the wall closer?
每题听两组声音。每组先响一声居中的短音，再听指定耳朵的回声。间隔越短，墙越近。|Compare two sets. Each starts with a centered tone. Listen for the echo in the requested ear. A shorter delay means a closer wall. 
另一侧有时也会响，请忽略它。|Ignore echoes in the other ear.
试听左墙|Practice with the left wall
练习　·　不计分|Practice · unscored
正式测试|Trial
答对了|Correct
第一组更近|Set 1 was closer
第一组左耳回声来得更早。正式测试会切换左右耳，请注意题目提示。|The left echo came earlier in set 1. Check the requested side before each trial.
开始|Start
题| trials
再练一次|Practice again
听|Listen 
左|left
右|right
墙，哪组更近？|. Which set was closer?
比较两组中，居中短音到指定侧回声的间隔。|Compare the delay from the center tone to the echo on the requested side.
重新播放两组|Replay both sets
第一组|Set 1
第二组|Set 2
分不清|Unsure
逐题答案|Answer review
指定侧的回声越早到达，墙越近。下表按答题顺序列出两组间隔，单位为毫秒（|Earlier echoes mean a closer wall. Delays in trial order (
题目|Trial
你的选择|You
正确答案|Key
墙| wall
双侧|Both
单侧|Single
正确|Correct
错误|Wrong
完成|Done
谢谢你听完了|Study complete
单侧答对|Single side
双侧答对|Both sides
题。结果仅供实验参考。| trials. For research only.
下方可直接核对答案，提交完全自愿。|Review below. Submission is optional.
同意并提交结果|I agree to submit my results
正在提交|Submitting
结果已提交|Results submitted
感谢你参与发生计划。下方仍可查看逐题答案。|Thank you for taking part. Review your answers below.
未确认提交，点击重试|Submission unconfirmed. Retry
放弃并清除本次答案|Discard answers
已放弃|Answers discarded
可以关闭页面了。|You can close this page.
你能听出墙有多近吗？|Can you hear how close the wall is?
戴上耳机，在安静处听两组回声，选出墙更近的一组。共|Use headphones in a quiet room. Compare two sets of echoes and choose the closer wall. 
题，可以重听。全部完成后可查看逐题答案。| trials. Replay as needed and review answers at the end.
耳机类型|Headphones
有线|Wired
蓝牙|Bluetooth
其他|Other
本机已参与，仍要重新校准|Already submitted here. Restart calibration
我已满 18 岁，自愿开始校准|I am 18 or older and volunteer to begin
另一面墙|The other wall
固定|Fixed
随机|Random
同向|Together
反向|Opposite
已完成|Completed
休息一下|Take a break
准备好再继续。请保持页面打开，刷新会丢失进度。|Keep this tab open. Refreshing loses progress. Continue when ready.
继续下一组|Continue
播放两组|Play both sets
第|Trial
你选了|You chose 
，更近的是|. Closer: 
目标侧|Target
另一侧|Other side
无回声|No echo
复听原题|Replay
只听目标侧|Target only
条件|Mode
重听|Replays
同向和反向指另一侧距离的变化方向。每种条件只有|Together and opposite refer to the other wall’s direction of change. Each mode has only
题，结果仅供探索。| trials. Results are exploratory.
点开任意题目，比较原声与单侧。复听不影响成绩。|Open a trial to compare both sides with the target alone. Replay does not change your score.
答对|Correct
可直接查看下方答案。提交完全自愿。|Review below. Submission is optional.
只听一面墙|Focus on one wall
戴上耳机，在安静处听两组回声，只比较指定耳朵，选出那面墙更近的一组。共|Use headphones in a quiet room. Compare only the requested ear and pick the closer set.
题，每| trials. Break every
题可休息，可以重听。全部完成后可查看逐题答案。| trials. Replay as needed. Review answers at the end.
主动探测|Active
播放失败，请重试|Playback failed. Retry.
有些题左右分开播放，有些题可以自由选择听哪侧。每次都比较同一侧的两组间隔。|Some trials alternate ears or let you choose a side. Compare two sets on the same side.
相同音色|Same tone
低音与高音|Pitch
木声与金属声|Timbre
自动交替|Alternating
两侧音色相同。|Both ears use the same tone.
左耳低音，右耳高音。|Low left, high right.
左耳是短木声，右耳是金属声。|Wood on the left, metal on the right.
先播放左耳两组，再播放右耳两组。只判断指定耳朵。|Two left sets, then two right sets. Judge only the requested side.
任选一侧探测，每次播放该侧两组。至少听一次指定侧即可作答。|Choose a wall to hear two sets. Hear the target side at least once to answer.
探测左墙|Probe left
探测右墙|Probe right
播放左侧两组|Left pair
右侧两组|Right pair
间隔短的一组更近。|Shorter delay means closer.
复听双侧|Both sides
重听按额外点击播放的次数统计，交替与主动的每次播放内容不同。每种条件只有|Replays count extra clicks. Alternating and active clicks play different amounts of audio. Each mode has only
你想先听哪面墙？|Which wall first?`.split('\n').map(l=>l.split('|')))
const exp=new RegExp(Object.keys(dict).sort((a,b)=>b.length-a.length).join('|'),'g')
function translate(h){
 let en=h.replace(/限年满[^<]+/g,x=>'For volunteers aged 18+. Leave anytime and stop if uncomfortable. Only if you submit, we store a random ID, headphone type, repeat flag, calibration errors, trials, responses, playback counts, timing and submission date'+(x.includes('探测')?', plus probe counts per side':'')+' in Cloudflare D1 to compare listening conditions. No recording or name required. This browser remembers submission. Please submit once.').replace(exp,k=>dict[k]).replaceAll('　',' ').replaceAll('）',')').replaceAll('。','.').replace('lang="zh"','lang="en"').replace('device=gear.value',"device=['有线','蓝牙','其他'][gear.selectedIndex]").replace('</style>','table{table-layout:fixed;overflow-wrap:anywhere}header,footer{flex-wrap:wrap}details button{width:100%;margin:4px 0!important}</style>')
 return en
}
let pages=['index','second','third'].map(f=>read(f+'.html'))
function wrap(h,en,i){
 let home=en?'/lab/en':'/lab',back=en?'All studies':'全部实验',next=catalog[i+1]
 let nav='<a style="color:#83dfca" href="'+home+'">← '+back+'</a>'
 let links=nav+(next?'　<a style="color:#83dfca" href="'+next.url+(en?'?lang=en':'')+'">'+(en?'Next study':'下一轮')+' →</a>':'')
 return h.replace(/<header><b>.*?<\/b>/,'<header>'+nav).replace('下方仍可查看逐题答案。','下方仍可查看逐题答案。</p><p>'+links).replace('Review your answers below.','Review your answers below.</p><p>'+links)
}
const lab=read('lab.html').replace('CATALOG',JSON.stringify(catalog))
let languages=pages.map(translate)
for(let h of languages){console.log(h.replace("['有线','蓝牙','其他']",'').match(/[一-龥]+/g));new Function(h.split('<script>')[1].split('</script>')[0])}
let server=read(out).split('export default {async fetch')[1]
let site={ '/lab':lab,'/lab/en':lab.replace('lang="zh"','lang="en"')}
catalog.forEach((x,i)=>{site[x.url]=wrap(pages[i],false,i);site[x.url+'?lang=en']=wrap(languages[i],true,i)})
server=server.replace(" if(path==='/'",` const key=path.replace(/\\/+$/,'')||'/'
 const html=site[key+(new URL(req.url).searchParams.get('lang')==='en'&&site[key+'?lang=en']?'?lang=en':'')]
 if(html&&['GET','HEAD'].includes(req.method))return new Response(req.method==='HEAD'?null:html,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-cache'}})
 if(path==='/'`).replace(/^ if\(path===.*req.method==='GET'.*$/gm,'')
fs.writeFileSync(out,'const site={\n'+Object.entries(site).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\nexport default {async fetch'+server)
