import { createRoot } from 'react-dom/client'
import { Store } from './components/Store'
import { Certificates } from './components/Certificates'
import { paths } from './lib/catalog'
import './styles.css'

const path = location.pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '').replace(/\/$/, '') || '/'
const product = paths.findIndex(p => p.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '') === path)
const page = path === '/certificates' ? <Certificates /> :
  <Store product={path === '/benefits' ? 6 : product} />
createRoot(document.getElementById('root')!).render(page)
