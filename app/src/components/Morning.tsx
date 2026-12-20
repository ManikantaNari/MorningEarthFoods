import {useT} from '../lib/catalog'
import {useMorning} from '../hooks/useMorning'
import {names} from '../lib/pantry'

export function Seal(){
 return <span className="seal"><img src="/assets/code.svg" alt="QR linking to MorningEarthFoods certificates"/></span>
}
// [ATTACHED_BOTTLE_IMAGE] Product cutouts have intrinsic dimensions. Replace the matching WebP and lid together.
export function Pack({index=0}:{index?:number}){
 return <span className={'pack '+(index?'pouch':'jar')}><img src={'/assets/'+index+'.webp'} alt={names[index]}/><Seal/></span>
}
export function Sun(){
 return <svg className="sun" viewBox="0 0 92 53" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">{Array.from({length:17},(_,i)=><path key={i} transform={'rotate('+i*11.25+' 46 44)'} d={i%2?'M10 44h10':'M3 44h17'}/>)}<path fill="currentColor" d="M26 43a20 20 0 0 1 40 0Z"/><path d="M4 45h84M18 49h56M32 52h28"/></svg>
}
export function Morning(){
 useMorning();const t=useT()
 return <section id="journey" aria-label="The story of Beepurehoney"><div id="stage">
 <img id="meadow" src="/assets/dawn.webp" alt="Wildflowers at sunrise in rolling green hills" fetchPriority="high"/>
 <div id="intro"><Sun/><p>Smartest lifeline</p><a className="primary" href="#honey">{t('Shop Beepurehoney','తేనె కొనండి','शहद खरीदें')} <span>→</span></a><a className="scrollCue" href="#honey">{t('Scroll to explore','స్క్రోల్ చేయండి','स्क्रॉल करें')} <i>↓</i></a></div>
 <img alt="" id="fly" src="/assets/bee.webp"/>
 <div id="origin"><p className="over">{t('Sundarbans','సుందర్‌బన్స్','सुंदरबन')}</p><h2>{t('One golden','సహజమైన','एक सुनहरा')}<br/><em>{t('ingredient.','తేనె.','स्वाद।')}</em></h2></div>
 <div id="stream"/><img alt="" id="dipper" src="/assets/spoon.webp"/>
 <div id="vessel"><div className="glass"><div className="clearJar" aria-hidden="true"><div className="innerPour"/><div className="pool"/></div><div className="rim5" style={{opacity:"calc(1 - var(--label,0))"}}/><Pack/></div><img id="cap" src="/assets/lid.webp" alt=""/></div>
 <div id="arrival"><p className="over">{t('Raw honey','అడవి తేనె','वन शहद')}</p><h2>Beepurehoney</h2><p>{t('Wild honey, fresh from the Sundarbans.','సుందర్‌బన్స్ నుంచి తాజా అడవి తేనె.','सुंदरबन से ताज़ा वन शहद।')}</p><a href="/products/beepurehoney" className="primary">{t('Discover the honey','తేనె కథ','शहद की कहानी')} <span>↓</span></a></div>
 </div></section>
}

