import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {createStage} from './scene'
import {lessons} from './lessons'
import spec from './spec.json'
const read=()=>{try{return JSON.parse(localStorage.getItem('steppe-study-1'))||{}}catch{return {}}}
const icons=['M3 12 12 6l9 6v8H3z M3 12h18M10 20v-5h4v5M12 6V3','M2 19 9 5l4 8 3-5 6 11z','M3 9h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z M17 10h2a3 3 0 0 1 0 6h-3 M7 6V3M12 6V3']
function Icon({i=0}){return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={icons[i]}/></svg>}
function Preview({id}){
 return <svg viewBox="0 0 360 200" className="w-full" aria-hidden><circle cx="268" cy="51" r="23" fill="#ffedb7"/><path d="M0 131Q85 35 172 115T360 85V200H0" fill="#aec6a2"/><path d="M0 122Q175 180 360 103V200H0" fill="#87a866"/>{id===2?<g><path d="M120 86h110v40q0 35-55 35t-55-35Z" fill="#fff4da"/><ellipse cx="175" cy="88" rx="55" ry="12" fill="#a86c40"/><path d="M227 99q50-16 28 20l-28 13" stroke="#fff4da" strokeWidth="10" fill="none"/></g>:id===1?[75,134,193,252,106,165].map((x,i)=><g key={x} transform={'translate('+x+','+(i<4?134:170)+')'}><path stroke="#493933" strokeWidth="5" d="M-10 0v20M10 0v20"/><ellipse rx="21" ry="13" fill="#fff7df"/><circle cx="-18" cy="-3" r="9" fill="#493933"/></g>):<g><path d="M90 110 168 65h24l78 45v56H90z" fill="#fff9e5"/><path d="M90 113h180M90 151h180" stroke="#167078" strokeWidth="4"/><path d="M155 166v-53h50v53" fill="#b84e26"/><path d="M180 122l13 16-13 16-13-16z" fill="#ffbc4a"/>{id===2&&<path d="M223 85V46" stroke="#563825" strokeWidth="8"/>}</g>}</svg>
}
function App(){
 const [mn,lang]=useState(read().mn??navigator.language.startsWith('mn')),[done,save]=useState(read().done||[]),[id,select]=useState(-1),[step,go]=useState(0),[view,angle]=useState(0),[cut,slice]=useState(false),[hint,say]=useState(''),[photos,pics]=useState([]),[flat,fallback]=useState(false),[panel,show]=useState(false)
 const t=s=>s.split('|')[+mn]||s.split('|')[0],home=id<0,l=lessons[id],task=l?.steps[step],exam=l&&step===l.steps.length,completed=l&&step>l.steps.length
 const canvas=useRef(),stage=useRef(),pick=useRef()
 const enter=i=>{select(i);go(0);slice(false);angle(0);say('');show(false);window.scrollTo(0,0)}
 const next=()=>{const k=step+1;go(k);angle(0);slice(id===2&&k>=1&&k<=4);say('')}
 pick.current=target=>{
   if(home){if(target)enter(target==='flock'||target==='horse'?1:target==='person'?2:0);return}
   if(!task)return
   if(target===task[3])next()
   else say(target==='east'?'Look for the gold cushion.|Шар олбогийг олоорой.':'Use the highlighted lesson instruction or the action below.|Зааврыг уншаад доорх үйлдлийг сонгоорой.')
 }
 useEffect(()=>{document.documentElement.lang=mn?'mn':'en';try{localStorage.setItem('steppe-study-1',JSON.stringify({mn,done}))}catch{}},[mn,done])
 useEffect(()=>{
   try{
     const s=stage.current=createStage(canvas.current,k=>pick.current(k))
     canvas.current.onwebglcontextlost=()=>fallback(true)
     const images=lessons.map((_,i)=>{s.set({id:i,step:i===2?3:0,view:0,cut:i===2});return canvas.current.toDataURL('image/webp',.86)})
     pics(images)
     return ()=>s.dispose()
   }catch{fallback(true)}
 },[])
 useEffect(()=>{if(!flat)stage.current?.set({id,step,view,cut,open:id!==0||step>=3&&step<5})},[id,step,view,cut,flat])
 const first=[0,1,2].find(i=>!done.includes(i))??0
 const scroll=()=>{enter(-1);requestAnimationFrame(()=>document.querySelector('#modules')?.scrollIntoView())}
 const action=(label,fn,primary=false)=> <button key={label} className={primary?'mainBtn':'secondary'} onClick={fn}>{t(label)}</button>
 return <>
 <header><div className="wrap flex justify-between items-center gap-4 py-5">
 <button className="flex items-center gap-2 brand" onClick={()=>enter(-1)}><span><Icon/></span>Nexus</button>
 <nav className="flex items-center gap-6"><button onClick={scroll}>{t('Lessons|Хичээлүүд')}</button><button onClick={()=>show(true)}>{t('Glossary|Толь бичиг')}</button></nav>
 <button className="language" onClick={()=>lang(!mn)}>{mn?'EN':'МН'}</button>
 </div></header>
 <main><section className={home?'hero':'studio wrap'}>
 {home&&<div className="wrap"><div className="intro"><small>{mn?'MONGOLIAN NOMADIC LIFE':'МОНГОЛ АХУЙ'}</small><h1>{mn?'Нүүдэлчний':'Life on the'}<br/><em>{mn?'нэг өдөр':'steppe'}</em></h1><p>{t('Explore a Mongolian ger, guide a flock and share milk tea in three hands-on lessons.|Гэрийн өрх татаж, хонио тууж, зочиндоо сүүтэй цай чанаж суръя.')}</p>{action(done.length&&done.length<3?'Continue learning →|Үргэлжлүүлэх →':'Start exploring →|Эхлэх →',()=>enter(first),true)}</div></div>}
 <div className="viewport">
 {flat&&<div className="flat"><Preview id={home?0:id}/><b>{t('Illustrated preview · Use the lesson buttons below|Зурагт хувилбар · Доорх товчлууруудыг ашиглаарай')}</b></div>}
 <canvas hidden={flat} ref={canvas} aria-label={t('3D camp. Drag to rotate.|3D хот айл. Чирж эргүүлнэ.')}/>
 {!flat&&<div className="tools">{!home&&['Wide|Ерөнхий','Close|Ойроос','Above|Дээрээс'].map((a,i)=><button key={a} aria-pressed={view===i} onClick={()=>angle(i)}>{t(a)}</button>)}
 {!home&&id===0&&<button aria-pressed={cut} onClick={()=>slice(!cut)}>{t(cut?'Exterior|Гадна':'Cutaway|Дотор')}</button>}
 {home&&<span>↔　{t('Drag to rotate|Чирж эргүүлэх')}</span>}
 <button aria-label={t('Zoom out|Холдуулах')} onClick={()=>stage.current.scale(.8)}>−</button><button aria-label={t('Zoom in|Ойртуулах')} onClick={()=>stage.current.scale(1.25)}>+</button></div>}
 {!home&&view===2&&!flat&&<b className="north">↑ {t('N|Хойд')}</b>}
 </div>
 {!home&&<article className="lesson">
 <button className="back" onClick={scroll}>← {t('All lessons|Бүх хичээл')}</button>
 <h2>{t(l.name)}</h2>
 <div className="flex gap-1 my-5">{[...l.steps,l.quiz].map((_,i)=><i key={i} className={'h-1 rounded flex-1 '+(i<step?'bg-emerald-800':i===step?'bg-orange-400':'bg-stone-200')}/>)}</div>
 <small>{completed?t('Complete|Дууссан'):exam?t('Quick check|Мэдлэгээ шалгах'):t('Step |Алхам ')+(step+1)+' / '+l.steps.length}</small>
 <h3>{completed?'✓ '+t('Well done!|Баяр хүргэе!'):exam?t(l.quiz[0]):t(task[0])}</h3>
 {task&&<p>{t(task[1])}</p>}
 <div className="grid gap-2 mt-4">
 {task&&[task[2],task[4]].filter(Boolean).sort().map(a=>action(a,a===task[2]?next:()=>say(task[5]),!task[4]))}
 {exam&&[1,2].sort((a,b)=>id%2?a-b:b-a).map(i=>action(l.quiz[i],()=>{if(i===2)say(l.quiz[3]);else{save([...new Set([...done,id])]);next()}}))}
 {completed&&<><p>{t(l.quiz[3])}</p>{action(id<2?'Next lesson →|Дараагийн хичээл →':'All lessons →|Бүх хичээл →',()=>id<2?enter(id+1):scroll,true)}{action('Play again|Дахин тоглох',()=>enter(id))}</>}
 </div>
 <div role="status" className="text-orange-900 mt-3">{hint&&t(hint)}</div>
 {!completed&&step>0&&<button className="back" onClick={()=>{go(step-1);say('');slice(id===2&&step>1&&step<=5)}}>← {t('Previous step|Өмнөх алхам')}</button>}
 </article>}
 </section>
 {home?<section className="wrap py-10" id="modules"><div className="flex justify-between items-center mb-6"><h2>{t('Explore the lessons|Хичээлүүд')}</h2><span className="progress">{done.length} / 3 {t('complete|дууссан')}</span></div>
 <div className="grid md:grid-cols-3 gap-5">{lessons.map((m,i)=><button key={i} className="card" onClick={()=>enter(i)}>
 <div className={'thumb bg'+i}>{photos[i]&&!flat?<img src={photos[i]} alt=""/>:<Preview id={i}/>}<span>{done.includes(i)?'✓':'0'+(i+1)}</span></div>
 <div className="p-5"><small>{t(m.tag)}</small><h3>{t(m.name)} <span className="text-xl">↗</span></h3><p>{t(m.desc)}</p></div></button>)}</div></section>:<section className="wrap py-8"><h3>{t('Words from this lesson|Хичээлийн үгс')}</h3><Terms list={l.terms}/></section>}
 </main>
 <footer className="wrap py-7 flex gap-5 flex-wrap justify-between border-t"><span>Nexus · Монгол ахуй</span><button onClick={()=>show(true)}>{t('Glossary & notes|Толь ба тайлбар')}</button><a download="nomad-spec.json" href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(spec,null,2))}>{t('Character & prop spec ↓|Дүр ба эдлэлийн загвар ↓')}</a></footer>
 {panel&&<dialog ref={d=>{if(d&&!d.open)d.showModal()}} onClose={()=>show(false)}><button className="float-right text-2xl" onClick={()=>show(false)}>×</button><h2>{t('Glossary|Толь бичиг')}</h2><Terms list={lessons.flatMap(m=>m.terms)}/><p>{t('Customs vary by family and region. The stove scene is illustrative. Follow local fire safety guidance.|Айл, нутаг бүрийн ёс өөр. Зуухны хэсэг нь жишээ бөгөөд галын аюулгүй байдлын зааврыг дагаарай.')}</p><div className="flex gap-4 underline mt-3"><a href="https://www.giz.de/sites/default/files/media/pkb-document/2025-07/giz-2022-en-cbt.pdf#page=193">GIZ</a><a href="https://www.cheshirefire.gov.uk/your-safety/home-safety/stay-safe-at-home/wood-burning-stoves/">Cheshire Fire</a></div></dialog>}
 </>
}
function Terms({list}){return <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">{list.map(([a,b])=><div key={a} className="rounded-xl bg-white p-4"><dt className="font-semibold">{a}</dt><dd>{b}</dd></div>)}</dl>}
createRoot(document.getElementById('root')).render(<App/>)
