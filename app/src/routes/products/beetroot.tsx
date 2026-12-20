import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../../components/Store'
import {titles,copy} from '../../lib/catalog'
// @ts-ignore Vite discovers this route concurrently with the first type check.
export const Route=createFileRoute('/products/beetroot')({
 component:()=> <Store product={4}/>,
 head:()=>({meta:[{title:titles[0][4]+' | MorningEarthFoods'},{name:'description',content:copy[0][4][1]},{property:'og:image',content:'/assets/harvest4.webp'}]})
})
