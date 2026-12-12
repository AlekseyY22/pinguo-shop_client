import { productService } from '@/features/product/services/product.service'
import { Explorer } from './explorer'
import { IProductResponse } from '@/features/product/types/product.interface'

export const dynamic = 'force-dynamic'

interface PageProps {
  searchParams: Promise<{
    searchTerm?: string
    page?: string
    perPage?: string
  }>
}

export default async function ExplorerPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams

  const searchTerm = resolvedParams.searchTerm
  const page = Number(resolvedParams.page) || 1
  const perPage = Number(resolvedParams.perPage) || 12

  let initialProducts: IProductResponse = {
    products: [],
    meta: {
      totalCount: 0,
      currentPage: page,
      totalPages: 1,
      hasMore: false,
    },
  }

  try {
    initialProducts = await productService.getAll(searchTerm, page, perPage)
  } catch (error) {
    console.error('Ошибка при загрузке товаров в ExplorerPage:', error)
  }

  return <Explorer products={initialProducts} />
}
