import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../../components/Store'
import {titles,copy} from '../../lib/catalog'
// @ts-ignore Vite discovers this route concurrently with the first type check.
export const Route=createFileRoute('/products/beepurehoney')({
 component:()=> <Store product={0}/>,
 head:()=>({meta:[{title:titles[0][0]+' | MorningEarthFoods'},{name:'description',content:copy[0][0][1]},{property:'og:image',content:'/assets/harvest0.webp'}]})
})
