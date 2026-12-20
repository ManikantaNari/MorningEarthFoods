export const mobile='917730832757'
export const displayNumber='+91 77308 32757'
export const whatsapp=(message:string)=>'https://wa.me/'+mobile+'?text='+encodeURIComponent('Hello MorningEarthFoods! '+message)
export const powders=[
 {name:'Moringa',colour:'#3c5123',bg:'#e2e8cd'},
 {name:'ABC',colour:'#8b3432',bg:'#f4dbcd'},
 {name:'Carrot',colour:'#904011',bg:'#f8dfb8'},
 {name:'Beetroot',colour:'#822b49',bg:'#f0d5db'},
 {name:'Spirulina',colour:'#185044',bg:'#d1e5da'}
]
export const names=['Beepurehoney',...powders.map(p=>p.name)]
export const powderPhone='917842220506'
export const enquire=(name:string)=>'https://wa.me/'+powderPhone+'?text='+encodeURIComponent('Hello MorningEarthFoods! Please let me know when '+name+' launches and which pack sizes will be available.')
export const packs=[{ml:250,price:300},{ml:500,price:500},{ml:1000,price:1000}]
export const money=(n:number)=>'₹'+n.toLocaleString('en-IN')
export const total=(bag:number[],prices:number[])=>bag.reduce((sum,qty,i)=>sum+qty*prices[i],0)
export function order(bag:number[],prices:number[]){
 const lines=bag.map((qty,i)=>qty?'Beepurehoney '+packs[i].ml+' ml × '+qty+' = '+money(qty*prices[i]):'').filter(Boolean)
 return whatsapp(['I’d like to order',...lines,'Product total including tax '+money(total(bag,prices)),'Please confirm availability and the next steps.'].join('\n'))
}
export function readBag(raw:string|null):number[]{
 try{
  const data=JSON.parse(raw||'[]')
  if(Array.isArray(data)&&data.length===3&&data.every(q=>Number.isInteger(q)&&q>=0&&q<=99))return data
 }catch{}
 return [0,0,0]
}

