import {createContext,useContext,useEffect,useState} from 'react'
export const paths=['beepurehoney','moringa','abc','carrot','beetroot','spirulina'].map(s=>'/products/'+s)
export const Lang=createContext(0)
export function useLanguage(){
 const [l,set]=useState(0)
 useEffect(()=>{try{const stored=Number(localStorage.getItem('mef-language'));if([0,1,2].includes(stored))set(stored)}catch{}},[])
 useEffect(()=>{document.documentElement.lang=['en','te','hi'][l]},[l])
 function change(i:number){set(i);try{localStorage.setItem('mef-language',String(i))}catch{}}
 return {l,change}
}
export function useT(){const l=useContext(Lang);return (en:string,te:string,hi:string)=>[en,te,hi][l]}
export const titles=[
 ['Beepurehoney','Moringa Leaf','ABC Blend','Carrot','Beetroot','Spirulina'],
 ['అడవి తేనె','మునగాకు','ఏబీసీ మిశ్రమం','క్యారెట్','బీట్‌రూట్','స్పిరులినా'],
 ['वन शहद','सहजन की पत्ती','एबीसी मिश्रण','गाजर','चुकंदर','स्पिरुलिना']]
export const copy=[
 [
 ['Wild honey from the Sundarbans','Our honey comes from wild hives in India’s Sundarbans mangrove forest. Freshly extracted and packed raw, it goes into the jar without further processing. Nothing is added.','A spoonful on warm roti','Tear a warm roti into pieces. Add a little honey and a pinch of crushed cardamom. The floral notes can change with each harvest.'],
 ['A little green in your dal','Finely ground drumstick leaves have a green, tea-like aroma and a gently bitter finish. A pinch adds a leafy note to familiar dishes.','Moringa chapati','Mix a pinch into atta before adding water. Knead and roll as usual, then cook on a hot tawa. Serve with curd.'],
 ['Orchard meets root garden','Apple, beetroot and carrot come together in a finely ground blend. The fruit softens the earthy beetroot and brings out the mellow sweetness of carrot.','A rosy breakfast bowl','Whisk a little of the blend into plain curd. Top with diced apple and roasted nuts for crunch.'],
 ['A touch of golden sweetness','Finely ground carrots bring a warm orange hue and a gentle sweetness. They disappear easily into moist batters and give savoury dishes a softer edge.','Carrot idli','Stir a little into a spoonful of idli batter first. Fold it through the bowl and steam the idlis as usual.'],
 ['A deep ruby swirl','Ground beetroot has a bold earthy taste and a vivid colour. A little goes a long way in a bowl of curd or a batch of dosa batter.','Beetroot raita','Whisk with thick curd until evenly pink. Finish with roasted cumin, chopped coriander and a pinch of salt.'],
 ['A shade of deep green','Spirulina is a blue-green algae. Finely ground, it has a distinctly savoury flavour that pairs well with the brightness of citrus and tropical fruit.','Pineapple and lime','Blend fresh pineapple with lime juice and chilled water. Blend in a small pinch of spirulina just before serving.']
 ],
 [
 ['సుందర్‌బన్స్ అడవి తేనె','భారతదేశంలోని సుందర్‌బన్స్ మడ అడవులలో తేనెటీగల సహజ తుట్టెల నుంచి ఈ తేనెను సేకరిస్తాం. తీసిన వెంటనే మరే ప్రక్రియ లేకుండా, ఏమీ కలపకుండా సీసాలో నింపుతాం.','వేడి రొట్టెతో తేనె','వెచ్చని రొట్టెపై కొద్దిగా తేనె వేసి యాలకులు చల్లుకోండి. పూల రకాన్ని బట్టి తేనె రుచి మారవచ్చు.'],
 ['పప్పులో మునగాకు రుచి','మెత్తగా దంచిన మునగాకులో తాజా ఆకుల సువాసన, స్వల్పంగా చేదు ఉంటాయి. కొంచెం కలిపినా వంటకు ప్రత్యేక రుచి వస్తుంది.','మునగాకు చపాతీ','గోధుమ పిండిలో చిటికెడు కలిపి నీటితో ముద్ద చేయండి. చపాతీలు కాల్చి పెరుగుతో తినండి.'],
 ['మూడు రుచుల కలయిక','ఆపిల్, బీట్‌రూట్, క్యారెట్‌లను మెత్తగా దంచిన మిశ్రమం. ఆపిల్ రుచి బీట్‌రూట్ ఘాటును తగ్గించి క్యారెట్ తీపిని పెంచుతుంది.','గులాబీ రంగు పెరుగు','కొద్దిగా మిశ్రమాన్ని పెరుగులో కలపండి. ఆపిల్ ముక్కలు, వేయించిన గింజలు వేసుకోండి.'],
 ['సహజమైన తీపి','మెత్తగా దంచిన క్యారెట్ వంటలకు లేత తీపి, నారింజ రంగును ఇస్తుంది. ఇడ్లీ, దోస పిండిలో సులభంగా కలుస్తుంది.','క్యారెట్ ఇడ్లీ','ముందు ఒక చెంచా ఇడ్లీ పిండిలో కొద్దిగా కలపండి. మిగిలిన పిండిలో కలిపి ఆవిరిపై ఉడికించండి.'],
 ['ఎర్రని రంగు, ప్రత్యేక రుచి','బీట్‌రూట్‌లోని గాఢమైన రంగు, నేల పరిమళం పెరుగులోనూ దోస పిండిలోనూ కొంచెం కలిపినా కనిపిస్తాయి.','బీట్‌రూట్ రైతా','చిక్కని పెరుగులో కలిపి వేయించిన జీలకర్ర, కొత్తిమీర, చిటికెడు ఉప్పు వేయండి.'],
 ['ముదురు ఆకుపచ్చ రంగు','స్పిరులినా నీలి ఆకుపచ్చ శైవలం. దీని ప్రత్యేక రుచి నిమ్మరసం, పైనాపిల్‌తో బాగా కలుస్తుంది.','పైనాపిల్ నిమ్మరసం','పైనాపిల్, నిమ్మరసం, చల్లటి నీరు కలిపి మిక్సీలో తిప్పండి. తాగే ముందు చిటికెడు స్పిరులినా కలపండి.']
 ],
 [
 ['सुंदरबन का वन शहद','भारत के सुंदरबन के मैंग्रोव जंगलों में जंगली छत्तों से हमारा शहद आता है। निकालने के बाद इसे बिना किसी और प्रक्रिया या मिलावट के सीधे जार में भरते हैं।','गर्म रोटी के साथ','गुनगुनी रोटी पर थोड़ा शहद और कुटी इलायची डालें। फूलों के साथ हर मौसम में स्वाद भी बदल सकता है।'],
 ['दाल में हरा स्वाद','बारीक पिसी सहजन की पत्तियों में चाय जैसी खुशबू और हल्की कड़वाहट है। थोड़ी सी मात्रा रोज़ के खाने में नया स्वाद लाती है।','सहजन की चपाती','गेहूँ के आटे में एक चुटकी मिलाकर गूंधें। तवे पर चपाती सेंकें और दही के साथ परोसें।'],
 ['तीन स्वाद एक साथ','सेब, चुकंदर और गाजर का बारीक पिसा मिश्रण। सेब की मिठास चुकंदर के मिट्टी जैसे स्वाद को हल्का करती है।','गुलाबी दही','दही में थोड़ा मिश्रण फेंटें। सेब के टुकड़े और भुने मेवे डालें।'],
 ['हल्की मिठास','बारीक पिसी गाजर से खाने में हल्की मिठास और नारंगी रंग आता है। यह घोल में आसानी से मिल जाती है।','गाजर की इडली','पहले एक चम्मच घोल में थोड़ी गाजर मिलाएँ। फिर बाकी घोल में डालकर इडली भाप में पकाएँ।'],
 ['गहरा लाल रंग','चुकंदर का गहरा रंग और मिट्टी जैसी खुशबू दही या डोसे के घोल में थोड़ी मात्रा से ही उभरती है।','चुकंदर का रायता','गाढ़े दही में मिलाएँ। भुना जीरा, हरा धनिया और चुटकी भर नमक डालें।'],
 ['गहरा हरा रंग','स्पिरुलिना नीले हरे रंग का शैवाल है। इसका खास स्वाद नींबू और अनानास जैसे फलों के साथ अच्छा लगता है।','अनानास और नींबू','अनानास, नींबू का रस और ठंडा पानी ब्लेंड करें। परोसने से पहले चुटकी भर स्पिरुलिना मिलाएँ।']
 ]]

