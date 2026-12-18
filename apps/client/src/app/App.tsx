import { CatalogPage } from '../features/catalog/CatalogPage'
import { CatalogItemDetailPage } from '../features/catalog/CatalogItemDetailPage'
import { CategoryPage } from '../features/category/CategoryPage'
import { HomePage } from '../features/home/HomePage'
import { PortfolioPage } from '../features/portfolio/PortfolioPage'

export default function App() {
  if (window.location.pathname === '/category') return <CategoryPage />
  if (window.location.pathname === '/catalog/item') return <CatalogItemDetailPage />
  if (window.location.pathname === '/portfolio') return <PortfolioPage />
  return window.location.pathname === '/catalog' ? <CatalogPage /> : <HomePage />
}
