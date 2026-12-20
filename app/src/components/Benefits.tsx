import {useContext} from 'react'
import {Lang,useT,titles,paths,copy} from '../lib/catalog'
import {powders} from '../lib/pantry'
export function Benefits(){
 const l=useContext(Lang),t=useT()
 const features=[
 t('Floral sweetness','పూల పరిమళంతో తీపి','फूलों की मिठास'),
 t('Leafy flavour without chopping','తరగకుండానే ఆకుల రుచి','बिना काटे पत्तियों का स्वाद'),
 t('A balance of fruit and roots','పండు, దుంపల సమతుల్య రుచి','फल और जड़ों का मेल'),
 t('Gentle sweetness in batter','పిండిలో సహజమైన తీపి','घोल में हल्की मिठास'),
 t('A splash of ruby colour','ముదురు ఎరుపు రంగు','गहरा गुलाबी रंग'),
 t('A savoury note in a fruit drink','పండ్ల పానీయంలో ప్రత్యేక రుచి','फल के पेय में अलग स्वाद')]
 const tips=[
 t('Try a small drizzle over tart curd. The contrast makes the honey’s floral notes easier to taste.','పుల్లని పెరుగుపై కొద్దిగా తేనె వేస్తే పూల పరిమళం బాగా తెలుస్తుంది.','खट्टे दही पर थोड़ा शहद डालें। फूलों की खुशबू और उभरती है।'),
 t('Stir a pinch into dal with a spoonful of warm broth first to keep it from clumping.','ముందు కొద్దిగా పప్పు నీటిలో కలిపి పప్పులో వేస్తే ఉండలు కట్టదు.','पहले थोड़ा दाल के पानी में घोलें ताकि गुठलियाँ न बनें।'),
 t('Apple softens the earthy taste of beetroot. Carrot adds a mellow finish to plain curd.','ఆపిల్ బీట్‌రూట్ ఘాటును తగ్గిస్తుంది. క్యారెట్ పెరుగుకు తీపి జోడిస్తుంది.','सेब चुकंदर का तीखा स्वाद कम करता है और गाजर दही में मिठास लाती है।'),
 t('Finely milled carrot blends into batter without leaving the long strands of grated carrot.','మెత్తగా దంచిన క్యారెట్ తురుము ముక్కలు లేకుండా పిండిలో కలుస్తుంది.','बारीक गाजर घोल में आसानी से मिलती है और लंबे रेशे नहीं रहते।'),
 t('One light swirl gives a marbled finish. Stir a little longer for an even pink.','తేలికగా కలిపితే రంగుల చారలు, బాగా కలిపితే గులాబీ రంగు వస్తుంది.','हल्का घुमाने से लहरें बनती हैं। अच्छी तरह मिलाने पर एक समान गुलाबी रंग आता है।'),
 t('Start with a pinch. Bright citrus balances the marine flavour without hiding the fruit.','చిటికెడుతో మొదలుపెట్టండి. నిమ్మరసం రుచిని సమతుల్యం చేస్తుంది.','चुटकी भर से शुरू करें। नींबू का रस समुद्री स्वाद को संतुलित करता है।')]
 return <article className="benefits">
 <section className="benefitHero"><div className="over">MorningEarthFoods</div>
 <h1>{t('Everyday benefits','రోజువారీ ప్రయోజనాలు','रोज़ के फायदे')}</h1>
 <p>{t('Choose an ingredient to explore its flavour, what it brings to a dish and how to use it.','రుచి, ఉపయోగాలు, వంటకాలు తెలుసుకోవడానికి పదార్థాన్ని ఎంచుకోండి.','स्वाद, फायदे और बनाने का तरीका जानने के लिए एक सामग्री चुनें।')}</p>
 <div className="choices">{titles[l].map((name,i)=><a key={i} href={'#food'+i}>{name}</a>)}</div></section>
 {titles[l].map((name,i)=><section key={name} id={'food'+i} className="entry" style={{'--ink':powders[i-1]?.colour||'#67370d','--tint':powders[i-1]?.bg||'#fee8b6'} as React.CSSProperties}>
 <img src={'/assets/'+(i?'harvest'+i:'curd')+'.webp'} alt={name} loading={i?'lazy':'eager'}/>
 <div><div className="over">0{i+1} / 06</div><h2>{name}</h2><p>{copy[l][i][1]}</p>
 <h3>{features[i]}</h3><p>{tips[i]}</p>
 <details><summary>{copy[l][i][2]}</summary><p>{copy[l][i][3]}</p></details>
 <a className="under" href={paths[i]}>{t('Explore','చూడండి','देखें')} {name} →</a></div></section>)}
 </article>
}
