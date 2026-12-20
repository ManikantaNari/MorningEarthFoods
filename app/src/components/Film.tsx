import {useContext,useEffect,useRef} from 'react'
import {Lang,useT,copy,titles,paths} from '../lib/catalog'
import {enquire,names,powders} from '../lib/pantry'
import {Story} from './Story'

import {Pack} from './Morning'

export function Film({i}:{i:number}){
 const l=useContext(Lang),t=useT(),ref=useRef<HTMLElement>(null)
 const [headline,description,recipe,steps]=copy[l][i], name=titles[l][i]
 const tint=powders[i-1]?.bg||'#ffe7af', ink=powders[i-1]?.colour||'#71400b'
 const next=(i+1)%6
 useEffect(()=>{
  if(i)return
  const el=ref.current!
  let frame=0
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  function draw(){
   frame=0
   const r=el.getBoundingClientRect()
   const v=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-el.children[0].clientHeight)))
   const smooth=(n:number)=>{const a=Math.min(1,Math.max(0,n));return a*a*(3-2*a)}
   const p=reduce.matches?1:smooth((v-.06)/.78)
   el.style.setProperty('--p',String(p))
   el.style.setProperty('--q',String(1-p))
   el.style.setProperty('--arc',String(Math.sin(p*Math.PI)))
  }
  function request(){if(!frame)frame=requestAnimationFrame(draw)}
  draw();window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);reduce.addEventListener('change',request)
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',request);window.removeEventListener('resize',request);reduce.removeEventListener('change',request)}
 },[i])
 return <article className={i?'film pantryStory':'film'} style={{'--tint':tint,'--ink':ink,'--dir':i%2?1:-1} as React.CSSProperties}>
 {i?<Story i={i}/>:<section ref={ref} className="frames"><div className="freeze">
 <div className="view"><img src={'/assets/harvest'+i+'.webp'} alt={headline} fetchPriority="high"/></div>
 <div className="aura" aria-hidden="true">{Array.from({length:36},(_,j)=><b key={j} style={{transform:'rotate('+j*137+'deg) translateX('+(11+j%9)+'vmin) scale('+(1+j%5)+')'}}/>)}</div>
 <div className="landing"><Pack index={i}/></div>
 <div className="filmTitle"><div className="over">{i?t('Sun-Dried Pantry · Launching soon','ఎండలో ఆరబెట్టినవి · త్వరలో','धूप में सुखाए गए · जल्द ही'):t('Sundarbans · India','సుందర్‌బన్స్ · భారత్','सुंदरबन · भारत')}</div>
 <h1>{name}</h1><p>{headline}</p>
 {i?<a className="primary" href={enquire(names[i])} target="_blank" rel="noreferrer">{t('Enquire on WhatsApp','వాట్సాప్‌లో అడగండి','WhatsApp पर पूछें')} ↗</a>:<a className="primary" href="#honey">{t('Choose your jar','సీసాను ఎంచుకోండి','जार चुनें')} ↓</a>}
 </div><a className="down" href="#inside">{t('Explore','మరింత','और जानें')} ↓</a></div></section>}
 <section id="inside" className="split"><div><div className="over">{t('Inside the pack','ప్యాక్‌లో ఏముంది','पैक के अंदर')}</div>
 <h2>{headline}</h2><p>{description}</p>
 {i>0&&<p>{t('We use solar heat to dry our ingredients before finely milling them. Keep the pouch sealed and use a dry spoon.','సౌరశక్తితో పదార్థాలను ఆరబెట్టి మెత్తగా దంచుతాం. ప్యాక్‌ను మూసి ఉంచి పొడి చెంచా వాడండి.','हम सौर ताप से सामग्री सुखाकर बारीक पीसते हैं। पैक बंद रखें और सूखा चम्मच इस्तेमाल करें।')}</p>}
 <details open><summary>{recipe}</summary><p>{steps}</p></details>
 <a className="under" href={'/benefits#food'+i}>{t('Benefits','ప్రయోజనాలు','फायदे')} ↗</a>　<a className="under" href="/certificates">{t('Certificates','ధ్రువపత్రాలు','प्रमाणपत्र')} ↗</a></div>
 <figure>{i?<img loading="lazy" src={"/assets/story-"+i+"-2.webp"} alt={name}/>:<img loading="lazy" src="/assets/curd.webp" alt={recipe}/>}<figcaption>{i?t('Solar drying · AI visualisation','సౌర ఎండబెట్టడం · నమూనా చిత్రం','सौर सुखाई · उदाहरण चित्र'):t('A serving suggestion','వడ్డించే విధానం','परोसने का सुझाव')}</figcaption></figure></section>
 <a className="next" href={paths[next]}>{t('Next','తరువాత','अगला')} · {titles[l][next]} →</a>
 </article>
}
