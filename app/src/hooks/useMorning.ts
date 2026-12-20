import {useEffect} from 'react'

// Positions are functions of scroll distance. No wheel or touch events are intercepted.
export function useMorning(){
 useEffect(()=>{
 const get=(name:string)=>document.getElementById(name)!
 const scene=get('journey'),stage=get('stage'),mast=get('wordmark'),head=get('masthead')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0
 const ease=(t:number)=>{const v=Math.min(1,Math.max(0,t));return v*v*(3-2*v)}
 function paint(){
 frame=0
 const box=scene.getBoundingClientRect()
 const w=stage.clientWidth,h=stage.clientHeight
 const p=reduce.matches?0:Math.min(1,Math.max(0,-box.top/Math.max(1,box.height-h)))
 const at=(a:number,b:number)=>ease((p-a)/(b-a))
 const dock=reduce.matches?Number(box.top< -20):at(.015,.26)
 const x=w<760?18:w*.049
 const small=Math.min(w<540?w*.495:235,mast.offsetWidth)
 const scale=1+(small/mast.offsetWidth-1)*dock
 const y=h*(w<760?.30:.29)
 mast.style.transform='translate3d('+((w-mast.offsetWidth)/2*(1-dock)+x*dock)+'px,'+(y*(1-dock)+head.offsetHeight*.5*dock)+'px,0) translateY(-50%) scale('+scale+')'
 head.classList.toggle('docked',dock>.93)
 const layer=(id:string,alpha:number,transform:string)=>{
 const el=get(id);el.style.opacity=String(alpha);el.style.transform=transform
 el.style.pointerEvents=alpha>.95?'auto':'none'
 if(id==='intro'||id==='arrival')el.inert=alpha<.92
 }
 layer('meadow',1-at(.19,.43),'scale('+(1+.42*p)+') translateY('+p*5+'%)')
 layer('intro',1-at(.015,.16),'translateY('+-p*55+'px)')
 layer('fly',1-at(.31,.45),'translate3d('+((w<760?.84:.82)-.74*at(.02,.48))*w+'px,'+h*((w<760?.51:.39)+.12*Math.sin(15*p))+'px,0) rotate('+(-14+Math.sin(21*p)*25)+'deg) scale('+(1+at(.08,.4)*1.4)+')')
 const focus=at(.70,.97),pour=at(.26,.49),out=at(.70,.79)
 layer('dipper',at(.18,.37)*(1-out),'translate('+65*(1-pour)+'%, '+(-38*out)+'%) rotate('+(14*(1-pour)-16*out)+'deg)')
 const fill=at(.534,.692)
 const vessel=get('vessel')
 const glass=vessel.querySelector<HTMLElement>('.glass')!
 glass.style.setProperty('--top',(97.4-83.9*fill)+'%')
 glass.style.setProperty('--label',String(at(.697,.76)))
 glass.style.setProperty('--flow',String(at(.524,.537)*(1-at(.67,.696))))
 const stream=get('stream')
 const lip=vessel.offsetTop+.096*vessel.offsetHeight
 stream.style.height=Math.max(0,lip-stream.offsetTop)+'px'
 layer('stream',at(.474,.50)*(1-at(.67,.695)),'scaleY('+at(.48,.528)+')')
 layer('origin',at(.24,.39)*(1-at(.55,.71)),'translateY('+(20-36*at(.22,.65))+'px)')
 layer('vessel',at(.31,.49),'translate3d('+((w<760?0:-.216)*w*focus)+'px,'+((1-at(.33,.49))*.65*h-focus*h*(w<760?.26:.115))+'px,0) scale('+(1+focus*(w<760?-.13:.46))+')')
 layer('cap',at(.735,.815),'translateY('+(-520*(1-at(.75,.89)))+'%) rotate('+(-17*(1-at(.75,.89)))+'deg)')
 layer('arrival',w<760?at(.9,.984):at(.76,.94),'translateY('+(50*(1-focus))+'px)')
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 paint()
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',schedule)
 reduce.addEventListener('change',schedule)
 return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduce.removeEventListener('change',schedule)}
 },[])
}

