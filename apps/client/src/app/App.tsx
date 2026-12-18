import { CatalogPage } from '../features/catalog/CatalogPage'
import { CategoryPage } from '../features/category/CategoryPage'
import { HomePage } from '../features/home/HomePage'

export default function App() {
  if (window.location.pathname === '/category') return <CategoryPage />
  return window.location.pathname === '/catalog' ? <CatalogPage /> : <HomePage />
}
