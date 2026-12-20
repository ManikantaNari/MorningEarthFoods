import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../components/Store'
// @ts-ignore route generated on build
export const Route=createFileRoute('/benefits')({
 component:()=> <Store product={6}/>,
 head:()=>({meta:[{title:'Everyday benefits | MorningEarthFoods'},{name:'description',content:'Discover Sundarbans honey, moringa, ABC, carrot, beetroot and spirulina in everyday Indian cooking.'}]})
})
