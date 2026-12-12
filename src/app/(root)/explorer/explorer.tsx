'use client'

import { productService } from '@/features/product/services/product.service'
import { IProductResponse } from '@/features/product/types/product.interface'
import Breadcrumbs from '@/shared/components/breadcrumbs'
import { Catalog } from '@/shared/components/catalog/catalog'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface ExplorerProps {
  products: IProductResponse
}

export function Explorer({ products: initialData }: ExplorerProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const searchTerm = searchParams.get('searchTerm') || undefined
  const currentPage = Number(searchParams.get('page')) || 1
  const perPage = Number(searchParams.get('perPage')) || 12

  const { data, isLoading } = useQuery({
    queryKey: ['product_explorer', { searchTerm, currentPage, perPage }],
    queryFn: () => productService.getAll(searchTerm, currentPage, perPage),
    initialData: !searchTerm && currentPage === 1 ? initialData : undefined,
    placeholderData: keepPreviousData,
  })

  const handlePageChange = useCallback(
    (newPage: number) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set('page', newPage.toString())

      router.push(`${pathname}?${params.toString()}`)
    },
    [searchParams, pathname, router],
  )

  const breadcrumbsData = [
    { text: 'Каталог', href: PUBLIC_URL.subcategory() },
    { text: 'Список товаров' },
  ]

  return (
    <div className='w-full'>
      <Breadcrumbs items={breadcrumbsData} />
      <Catalog
        title={
          searchTerm ? `Результаты поиска: "${searchTerm}"` : 'Список товаров'
        }
        products={data?.products ?? []}
        isLoading={isLoading}
        currentPage={data?.meta?.currentPage ?? currentPage}
        totalPages={data?.meta?.totalPages ?? 1}
        onPageChange={handlePageChange}
      />
    </div>
  )
}
