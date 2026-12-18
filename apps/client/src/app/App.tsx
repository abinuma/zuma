import { CatalogPage } from '../features/catalog/CatalogPage'
import { CatalogItemDetailPage } from '../features/catalog/CatalogItemDetailPage'
import { CategoryPage } from '../features/category/CategoryPage'
import { HomePage } from '../features/home/HomePage'
import { PortfolioPage } from '../features/portfolio/PortfolioPage'
import { AboutPage } from '../features/about/AboutPage'
import { ContactPage } from '../features/contact/ContactPage'

export default function App() {
  if (window.location.pathname === '/category') return <CategoryPage />
  if (window.location.pathname === '/catalog/item') return <CatalogItemDetailPage />
  if (window.location.pathname === '/portfolio') return <PortfolioPage />
  if (window.location.pathname === '/about') return <AboutPage />
  if (window.location.pathname === '/contact') return <ContactPage />
  return window.location.pathname === '/catalog' ? <CatalogPage /> : <HomePage />
}
