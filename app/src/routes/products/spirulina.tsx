import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../../components/Store'
import {titles,copy} from '../../lib/catalog'
// @ts-ignore Vite discovers this route concurrently with the first type check.
export const Route=createFileRoute('/products/spirulina')({
 component:()=> <Store product={5}/>,
 head:()=>({meta:[{title:titles[0][5]+' | MorningEarthFoods'},{name:'description',content:copy[0][5][1]},{property:'og:image',content:'/assets/harvest5.webp'}]})
})
