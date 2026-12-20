import {useEffect,useRef,useState} from 'react'
import {displayNumber,mobile,powderPhone,readBag} from '../lib/pantry'
import {Lang,useT,useLanguage,paths} from '../lib/catalog'
import {Morning} from './Morning'
import {Benefits} from './Benefits'
import {Film} from './Film'
import {Honey,Basket,Notes,Pantry} from './Shopping'
type Offer={title:string,message:string,product:number,version:number}
const key='morningearth-honey-v2'
const staticPreview=import.meta.env.MODE==='pages'
const previewPrices=[300,500,1000]
export function Store({product=-1}:{product?:number}){
 const {l,change}=useLanguage()
 return <Lang.Provider value={l}><Shell product={product} lang={l} switchTo={change}/></Lang.Provider>
}
function Shell({product,lang,switchTo}:{product:number,lang:number,switchTo:(n:number)=>void}){
 const t=useT(),home=product<0
 const [prices,price]=useState<number[]|null>(null),[error,fail]=useState(false),[offer,announce]=useState<Offer|null>(null)
 const [bag,setBag]=useState([0,0,0]),[ready,init]=useState(false)
 const [panel,show]=useState(''),[limit,warn]=useState(false)
 const modal=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  try{setBag(readBag(localStorage.getItem(key)))}catch{}
  init(true)
  if(staticPreview){price(previewPrices);return}
  let alive=true
  async function sync(){
   try{
    const res=await fetch('/api/shop',{cache:'no-store'})
    if(!res.ok)throw Error()
    const data=await res.json()
    if(!alive)return
    price(data.prices);fail(false)
    const promo=data.offer
    announce(promo)
    if(promo&&!modal.current?.open){
     const seen='offer-'+promo.version
     try{if(!sessionStorage.getItem(seen)){sessionStorage.setItem(seen,'shown');show('offer')}}catch{}
    }else if(!promo)show(old=>old==='offer'?'':old)
   }catch{if(alive){fail(true);price(null)}}
  }
  sync();window.addEventListener('focus',sync)
  const id=setInterval(sync,90000)
  return()=>{alive=false;clearInterval(id);window.removeEventListener('focus',sync)}
 },[])
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(bag))}catch{}},[ready,bag])
 useEffect(()=>{if(panel)modal.current?.showModal();else modal.current?.close()},[panel])
 function change(i:number,n:number){warn(n>99);setBag(old=>old.map((v,k)=>i===k?Math.min(99,n):v))}
 function close(){show('');warn(false)}
 const links=<><a href={paths[0]} onClick={close}>Beepurehoney</a><a href="/#powders" onClick={close}>{t('Sun-Dried Pantry','ఎండలో ఆరబెట్టినవి','सौर उत्पाद')}</a><a href="/#notes" onClick={close}>{t('Honey guide','తేనె గురించి','शहद की जानकारी')}</a><a href="/benefits" onClick={close}>{t('Benefits','ప్రయోజనాలు','फायदे')}</a></>
 const waiting=error?<p className="wait"><a href={'tel:+'+mobile}>{t('Call for current prices','ధరల కోసం కాల్ చేయండి','कीमत के लिए कॉल करें')}</a></p>:<p className="wait" role="status">…</p>
 return <div id="top" className={home?'home':'productPage'}>
 <header id="masthead" className={home?'':'docked'}><a href={home?'#top':'/'} id="wordmark" aria-label="MorningEarthFoods"><span>Morning</span><span>Earth</span><span>Foods</span></a>
 <nav>{links}</nav>
 <select className="lang" aria-label="Language" value={lang} onChange={e=>switchTo(Number(e.target.value))}><option value="0">EN</option><option value="1">తెలుగు</option><option value="2">हिन्दी</option></select>
 <button className="cart" onClick={()=>show('cart')} aria-label={t('Cart','కార్ట్','कार्ट')+' '+bag.reduce((n,q)=>n+q,0)}><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4"/></svg><span>{t('Cart','కార్ట్','कार्ट')}</span>{bag.reduce((n,q)=>n+q,0)}</button>
 <button className="menu" aria-label="Open menu" onClick={()=>show('menu')}><svg viewBox="0 0 28 24" width="26" height="24" stroke="currentColor" strokeWidth="1.8"><path d="M1 8h26M1 16h26"/></svg></button></header>
 {staticPreview&&<div className="previewNotice">Storefront preview · Prices shown are sample prices. Confirm your order on WhatsApp.</div>}
 <main>{home?<Morning/>:product===6?<Benefits/>:<Film i={product}/>}
 {product<=0&&(prices?<Honey detail={!home} prices={prices} add={(i,n)=>{change(i,bag[i]+n);show('cart')}}/>: <div id="honey">{waiting}</div>)}
 {home&&<Pantry/>}{product<=0&&<Notes/>}</main>
 <footer><div><a href="/">MorningEarthFoods</a><em>Smartest lifeline</em></div><div>{t('Honey orders','తేనె ఆర్డర్లు','शहद के ऑर्डर')}<a href={'tel:+'+mobile}>{displayNumber}</a></div><div>{t('Pantry enquiries','విచారణ','जानकारी')}<a href={'https://wa.me/'+powderPhone}>+91 78422 20506 ↗</a></div><a href="#top">{t('Back to top','పైకి','ऊपर जाएँ')} ↑</a></footer>
 <dialog ref={modal} aria-label={panel||'Store'} onCancel={close}>
 <div className="sum"><h3>{panel==='cart'?t('Your cart','మీ కార్ట్','आपका कार्ट'):panel==='menu'?t('Menu','మెనూ','मेनू'):offer?.title}</h3><button aria-label="Close" onClick={close}>×</button></div>
 {panel==='menu'?<div className="mobileLinks">{links}<a href="/certificates">{t('Certificates','ధ్రువపత్రాలు','प्रमाणपत्र')}</a><a href={'tel:+'+mobile}>{t('Call us','కాల్ చేయండి','कॉल करें')}</a></div>:panel==='offer'&&offer?<><p>{offer.message}</p><a className="primary" onClick={close} href={paths[offer.product]}>{t('View product','ఉత్పత్తి చూడండి','उत्पाद देखें')} →</a></>:<>{limit&&<p role="alert">99 max</p>}{prices?<Basket bag={bag} prices={prices} change={change} close={close}/>:waiting}</>}
 </dialog></div>
}
