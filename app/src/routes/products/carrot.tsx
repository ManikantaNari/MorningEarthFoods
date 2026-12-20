import {createFileRoute} from '@tanstack/react-router'
import {Store} from '../../components/Store'
import {titles,copy} from '../../lib/catalog'
// @ts-ignore Vite discovers this route concurrently with the first type check.
export const Route=createFileRoute('/products/carrot')({
 component:()=> <Store product={3}/>,
 head:()=>({meta:[{title:titles[0][3]+' | MorningEarthFoods'},{name:'description',content:copy[0][3][1]},{property:'og:image',content:'/assets/harvest3.webp'}]})
})
