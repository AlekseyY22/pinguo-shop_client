'use client'

import { ICategory } from '@/features/category/types/category.interface'
import { useGetProductsBySubcategory } from '@/features/product/hooks/use-get-products-by-subcategory'
import { subcategoryService } from '@/features/subcategory/services/subcategory.service'
import Breadcrumbs from '@/shared/components/breadcrumbs'
import { CatalogWithFilter } from '@/shared/components/catalog/catalog-filter'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useMemo } from 'react'

interface ISubcategoryWithFilters extends ICategory {
  category?: Pick<ICategory, 'id' | 'title'>
  availableAttributes?: {
    name: string
    values: string[]
  }[]
}

export function Products() {
  const params = useParams<{ subcategoryId: string }>()
  const {
    products: productsData,
    isLoading: isProductsLoading,
    isFetching: isProductsFetching,
    page,
    setPage,
    meta,
    filters,
    updateFilters,
  } = useGetProductsBySubcategory()

  const { data: subcategoryData, isLoading: isSubcategoryLoading } =
    useQuery<ISubcategoryWithFilters>({
      queryKey: ['subcategory_id', params.subcategoryId],
      queryFn: () => subcategoryService.getById(params.subcategoryId!),
      enabled: !!params.subcategoryId,
    })

  const subcategoryTitle =
    subcategoryData?.title ||
    (isSubcategoryLoading ? 'Загрузка подкатегории...' : 'Каталог')

  const breadcrumbsData = [
    { text: 'Каталог', href: PUBLIC_URL.category() },
    ...(subcategoryData?.category
      ? [
          {
            text: subcategoryData.category.title,
            href: PUBLIC_URL.category(subcategoryData.category.id),
          },
        ]
      : []),
    { text: subcategoryTitle },
  ]

  return (
    <div className='w-full'>
      <Breadcrumbs items={breadcrumbsData} />
      <CatalogWithFilter
        title={subcategoryTitle}
        products={productsData}
        isLoading={isProductsLoading}
        isFetching={isProductsFetching}
        currentPage={page}
        totalPages={meta.totalPages}
        onPageChange={setPage}
        activeFilters={filters}
        onFilterChange={updateFilters}
        availableAttributes={subcategoryData?.availableAttributes || []}
      />
    </div>
  )
}
