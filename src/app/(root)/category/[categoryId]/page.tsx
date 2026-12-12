import { Metadata } from 'next'
import { Subcategories } from './subcategories'
import { productService } from '@/features/product/services/product.service'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Каталог товаров',
}

async function getPopularProducts() {
  try {
    const data = await productService.getMostPopular()
    return data.slice(0, 6)
  } catch {
    return []
  }
}

export default async function SubcategoriesPage() {
  const products = await getPopularProducts()
  return <Subcategories products={products} />
}
