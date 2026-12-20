import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../../components/Store'
import {titles,copy} from '../../lib/catalog'
// @ts-ignore Vite discovers this route concurrently with the first type check.
export const Route=createFileRoute('/products/abc')({
 component:()=> <Store product={2}/>,
 head:()=>({meta:[{title:titles[0][2]+' | MorningEarthFoods'},{name:'description',content:copy[0][2][1]},{property:'og:image',content:'/assets/harvest2.webp'}]})
})
