import { Metadata } from 'next'
import { Home } from './home'
import { productService } from '@/features/product/services/product.service'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Товары из Китая',
}

async function getPopularProducts() {
  try {
    const data = await productService.getMostPopular()

    return data.slice(0, 6)
  } catch {
    return []
  }
}

export default async function HomePage() {
  const products = await getPopularProducts()
  return <Home products={products} />
}
