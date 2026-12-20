import {createFileRoute} from '@tanstack/react-router'
import {handle} from '../../lib/shop.server'
// @ts-ignore Vite discovers this path in parallel with the initial type check.
export const Route=createFileRoute('/api/shop')({server:{handlers:{
 GET:({request}:{request:Request})=>handle(request),
 POST:({request}:{request:Request})=>handle(request)
}}})
