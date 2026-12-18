import { CatalogPage } from '../features/catalog/CatalogPage'
import { HomePage } from '../features/home/HomePage'

export default function App() {
  return window.location.pathname === '/catalog' ? <CatalogPage /> : <HomePage />
}
