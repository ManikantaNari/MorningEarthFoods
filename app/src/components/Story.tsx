import {useContext,useRef,useEffect,useState} from 'react'
import {Lang,useT,titles,copy} from '../lib/catalog'
import {enquire,names} from '../lib/pantry'
import {Pack} from './Morning'


export function Story({i}:{i:number}){
 const l=useContext(Lang),t=useT(),name=titles[l][i]
 const [step,setStep]=useState(0),root=useRef<HTMLElement>(null)
 const labels=[t('Origin','మూలం','स्रोत'),i===1?t('Picking','సేకరణ','चुनना'):i===5?t('Filtering','వడపోత','छानना'):t('Slicing','కోత','कटाई'),t('Drying','ఆరబెట్టడం','सुखाना'),t('Milling','దంచడం','पिसाई'),t('Packing','ప్యాకింగ్','पैकिंग')]
 const lines=[copy[l][i][0],[
 '',t('Tender leaflets come away from the stems.','కాడల నుంచి లేత ఆకులను వేరు చేస్తాం.','डंठलों से कोमल पत्तियाँ अलग करते हैं।'),
 t('Apple, beetroot and carrot are cut into thin slices.','ఆపిల్, బీట్‌రూట్, క్యారెట్‌లను పలుచగా కోస్తాం.','सेब, चुकंदर और गाजर के पतले टुकड़े काटते हैं।'),
 t('Fresh carrots are sliced into bright orange rounds.','క్యారెట్లను పలుచని చక్రాలుగా కోస్తాం.','गाजर को पतले गोल टुकड़ों में काटते हैं।'),
 t('Each slice reveals the ruby rings of beetroot.','బీట్‌రూట్ ముక్కల్లో ఎర్రని వలయాలు కనిపిస్తాయి.','हर टुकड़े में चुकंदर के लाल छल्ले दिखते हैं।'),
 t('A fine mesh separates spirulina from the water.','సన్నని వలతో నీటి నుంచి స్పిరులినాను వేరు చేస్తాం.','बारीक जाली से स्पिरुलिना को पानी से अलग करते हैं।')
 ][i],
 t('Spread across trays, the '+(i===1?'leaves dry':i===5?'spirulina dries':'slices dry')+' in the warmth of the sun.','ట్రేలపై పరిచి సూర్యుడి వేడితో ఆరబెడతాం.','ट्रे पर फैलाकर सूरज की गर्मी से सुखाते हैं।'),
 i===2?t('Three dried ingredients become one finely milled blend.','మూడు పదార్థాలను మెత్తగా దంచి కలుపుతాం.','तीनों सूखी चीज़ों को बारीक पीसकर मिलाते हैं।'):t('Once dry, it’s milled to a fine, even texture.','ఆరిన తరువాత మెత్తగా దంచుతాం.','सूखने के बाद बारीक पीसते हैं।'),
 t('Sealed in a resealable pouch for your kitchen.','మళ్లీ మూసే వీలున్న ప్యాక్‌లో నింపుతాం.','दोबारा बंद होने वाले पाउच में भरते हैं।')]
 useEffect(()=>{
 const el=root.current!, panel=el.firstElementChild as HTMLElement
 let raf=0
 const layers=panel.querySelectorAll<HTMLElement>('.scene')
 function paint(){
   raf=0
   const delta=panel.offsetHeight, top=parseFloat(getComputedStyle(panel).top)||0
   const x=Math.max(0,Math.min(4,(top-el.getBoundingClientRect().top)*4/(el.offsetHeight-delta)))
   const idx=Math.round(x)
   setStep(idx)
   for(let n=0;n<5;n++){
    const layer=layers[n]
    const d=Math.max(-1,Math.min(1,x-n))
    layer.style.opacity=String(Math.max(0,Math.min(1,(d+.84)*3, (.84-d)*3)))
    layer.style.transform=n===4?'translateY('+(-d*24)+'%) scale('+(1+d*.24)+')':'scale('+(1.12+d*.12)+')'
   }
 }
 const queue=()=>{if(!raf)raf=requestAnimationFrame(paint)}
 paint();window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue)
 return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)}
 },[i])
 function jump(n:number){
 const el=root.current!,panel=el.firstElementChild as HTMLElement
 window.scrollBy({top:el.getBoundingClientRect().top-parseFloat(getComputedStyle(panel).top)+(el.offsetHeight-panel.offsetHeight)*n/4,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 return <section className="journey" ref={root}><div className="screen" data-step={step}>
 <div className="narrative">
 <div className="over">{step?name+'  /  0'+step+' — 04':t('Sun-Dried Pantry · Launching soon','సౌరశక్తితో ఆరబెట్టినవి · త్వరలో','धूप में सुखाए गए · जल्द ही')}</div>
 <h1 key={step}>{step?labels[step]:name}</h1>
 <p aria-live="polite" key={'line'+step}>{lines[step]}</p>
 <a className="primary" target="_blank" rel="noreferrer" href={enquire(names[i])}>{t('Enquire on WhatsApp','వాట్సాప్‌లో అడగండి','WhatsApp पर पूछें')} ↗</a>
 </div>
 <div className="stage">
 {labels.map((label,n)=><div className="scene" key={n} aria-hidden={n!==step}>{n===0?<img className="raw" alt={name} src={'/assets/harvest'+i+'.webp'} fetchPriority="high"/>:n===4?<div className="filling"><Pack index={i}/></div>:<img className="raw" alt={name+" · "+label} src={"/assets/story-"+i+"-"+n+".webp"}/>}</div>)}
 </div>
 <div className="track" role="group" aria-label={name}>{labels.map((label,n)=><button key={n} onClick={()=>jump(n)} aria-current={step===n?'step':undefined}>{label}</button>)}</div>
 </div></section>
}
