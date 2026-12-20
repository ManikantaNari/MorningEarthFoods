import {useState,useContext} from 'react'
import {Lang,useT,titles,paths,copy} from '../lib/catalog'
import {enquire,mobile,money,order,packs,powders,total} from '../lib/pantry'
import {Pack} from './Morning'
function Quantity({n,set,max=99}:{n:number,set:(n:number)=>void,max?:number}){
 return <div className="qty"><button aria-label="Decrease quantity" disabled={n<=1} onClick={()=>set(n-1)}>−</button>{n}<button aria-label="Increase quantity" disabled={n>=max} onClick={()=>set(n+1)}>+</button></div>
}
export function Honey({add,prices,detail}:{prices:number[],detail:boolean,add:(i:number,n:number)=>void}){
 const [i,pick]=useState(0),[n,set]=useState(1)
 const {ml}=packs[i],price=prices[i],t=useT(),l=useContext(Lang)
 return <section id="honey" className="split">
 <div className="still"><Pack key={i}/></div>
 <div className="selection"><span className="over"><i className="veg"/> {t('Vegetarian · Wild honey','శాకాహారం · అడవి తేనె','शाकाहारी · वन शहद')}</span>
 <h2>Beepurehoney</h2>
 <p>{copy[l][0][1]}</p>{!detail&&<a className="under" href={paths[0]}>{t('Explore the Sundarbans','సుందర్‌బన్స్ కథ','सुंदरबन की कहानी')} →</a>}
 <div className="choices" aria-label="Jar volume">{packs.map((pack,k)=><button key={k} aria-pressed={k===i} onClick={()=>{pick(k);set(1)}}>{pack.ml} ml</button>)}</div>
 <div className="price" aria-live="polite">{money(price)} <small>{money(price*100/ml)} {t('per 100 ml · Incl. tax','/ 100 ml · పన్నులతో','/ 100 ml · कर सहित')}</small></div>
 <div className="row"><Quantity n={n} set={set}/><button className="primary" onClick={()=>add(i,n)}>{t('Add to cart','కార్ట్‌లో వేయండి','कार्ट में डालें')} · {money(price*n)}</button></div>
 <a className="wa" href={order(packs.map((_,k)=>k===i?n:0),prices)} target="_blank" rel="noreferrer">{t('Order on WhatsApp','వాట్సాప్‌లో ఆర్డర్ చేయండి','WhatsApp पर ऑर्डर करें')} ↗</a>
 <a className="call" href={'tel:+'+mobile}>{t('Call to order','ఆర్డర్ కోసం కాల్ చేయండి','ऑर्डर के लिए कॉल करें')}</a></div></section>
}
export function Basket({bag,change,close,prices}:{prices:number[],bag:number[],change:(i:number,n:number)=>void,close:()=>void}){
 const t=useT()
 return total(bag,prices)===0?<><p>{t('Your cart is empty.','మీ కార్ట్ ఖాళీగా ఉంది.','आपका कार्ट खाली है।')}</p><a className="primary" onClick={close} href="/#honey">{t("Choose a jar","సీసాను ఎంచుకోండి","जार चुनें")} →</a></>:<>
 {bag.map((q,i)=>q>0&&<div className="line" key={i}><Pack/><div>Beepurehoney <small>{packs[i].ml} ml</small><Quantity n={q} set={n=>change(i,n)}/></div><div>{money(q*prices[i])}<button className="call" onClick={()=>change(i,0)}>{t('Remove','తొలగించండి','हटाएँ')}</button></div></div>)}
 <div className="sum"><strong>{t('Total incl. tax','పన్నులతో మొత్తం','कर सहित कुल')}</strong><strong>{money(total(bag,prices))}</strong></div><p>{t('Review and send your order on WhatsApp to confirm.','వాట్సాప్‌లో మీ ఆర్డర్ చూసి నిర్ధారణకు పంపండి.','WhatsApp पर अपना ऑर्डर जाँचकर भेजें।')}</p>
 <a className="wa" href={order(bag,prices)} target="_blank" rel="noreferrer">{t('Order on WhatsApp','వాట్సాప్‌లో ఆర్డర్ చేయండి','WhatsApp पर ऑर्डर करें')} ↗</a>
 <a className="call" href={'tel:+'+mobile}>{t('Call to order','ఆర్డర్ కోసం కాల్ చేయండి','ऑर्डर के लिए कॉल करें')}</a><button className="call" onClick={close}>{t('Continue shopping','కొనసాగించండి','खरीदारी जारी रखें')}</button></>
}

export function Pantry(){
 const l=useContext(Lang),t=useT()
 return <section id="powders"><div className="heading"><p className="over">{t('Launching soon','త్వరలో','जल्द आ रहा है')}</p>
 <h2>{t('Sun-Dried Pantry','సౌరశక్తితో ఆరబెట్టిన ఆహారం','धूप में सुखाए गए स्वाद')}</h2></div>
 <div className="shelf">{powders.map((p,k)=><div key={k}><a href={paths[k+1]}><Pack index={k+1}/><span>{titles[l][k+1]} →</span></a>
 <a href={enquire(p.name)} target="_blank" rel="noreferrer" className="under">{t('Enquire','విచారణ','पूछें')} ↗</a></div>)}</div></section>
}
export function Notes(){
 const t=useT()
 const qa=[
 [t('Where is it collected?','తేనె ఎక్కడ సేకరిస్తారు?','शहद कहाँ से आता है?'),t('From wild hives in the mangrove forests of the Indian Sundarbans. We add no sugar, flavouring or syrup.','సుందర్‌బన్స్ మడ అడవుల్లో సహజ తుట్టెల నుంచి సేకరిస్తాం. చక్కెర లేదా సిరప్ కలపం.','भारत के सुंदरबन के मैंग्रोव जंगलों के जंगली छत्तों से। इसमें चीनी या सिरप नहीं मिलाते।')],
 [t('Why does the colour change?','రంగు ఎందుకు మారుతుంది?','रंग क्यों बदलता है?'),t('Different blossoms give each harvest its own shade, aroma and sweetness.','పూల రకాన్ని బట్టి రంగు, వాసన, రుచి మారుతాయి.','अलग फूलों से हर बार रंग, खुशबू और मिठास बदलती हैं।')],
 [t('Why does honey turn grainy?','తేనె ఎందుకు గడ్డకడుతుంది?','शहद क्यों जमता है?'),t('Glucose naturally forms crystals. Place the closed jar in warm water to soften it. Crystals alone cannot establish purity.','గ్లూకోజ్ సహజంగా స్ఫటికాలుగా మారుతుంది. మూత పెట్టిన సీసాను గోరువెచ్చని నీటిలో ఉంచండి. దీనితో స్వచ్ఛతను నిర్ధారించలేం.','ग्लूकोज़ के कण बनना स्वाभाविक है। बंद जार को गुनगुने पानी में रखें। जमना शुद्धता की जाँच नहीं है।')],
 [t('How should I store it?','ఎలా నిల్వ చేయాలి?','कैसे रखें?'),t('Close the lid tightly. Store away from sunlight and use a dry spoon.','మూత బిగించి ఎండ తగలకుండా ఉంచండి. పొడి చెంచా వాడండి.','ढक्कन बंद रखें। धूप से बचाएँ और सूखा चम्मच इस्तेमाल करें।')]]
 return <section id="notes" className="split notes"><div><h2>{t('Inside the jar','తేనె గురించి','शहद के बारे में')}</h2>{qa.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><img src="/assets/curd.webp" loading="lazy" alt="Honey and curd"/></section>
}
