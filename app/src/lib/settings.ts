export type Settings={version:number,prices:number[],live:boolean,title:string,message:string,start:string,end:string,product:number}
export function valid(s:Settings){
 return !!s && Number.isSafeInteger(s.version)&&Array.isArray(s.prices)&&s.prices.length===8&&s.prices.every(p=>Number.isSafeInteger(p)&&p>0&&p<=100000)&&typeof s.live==='boolean'&&typeof s.title==='string'&&s.title.length<=60&&typeof s.message==='string'&&s.message.length<=240&&Number.isInteger(s.product)&&s.product>=0&&s.product<=5&&[s.start,s.end].every(d=>typeof d==='string'&&(!d||(/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d)))))&&(!s.start||!s.end||s.end>=s.start)&&(!s.live||!!(s.title.trim()&&s.message.trim()))
}
export function active(s:Settings,now=Date.now()){
 const today=new Date(now+19800000).toISOString().slice(0,10)
 return s.live&&(!s.start||s.start<=today)&&(!s.end||s.end>=today)
}

