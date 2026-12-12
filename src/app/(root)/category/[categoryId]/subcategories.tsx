'use client'

import { categoryService } from '@/features/category/services/category.service'
import { ICategory } from '@/features/category/types/category.interface'
import { IProductWithVariant } from '@/features/product/types/product.interface'
import { useGetSubcategories } from '@/features/subcategory/hooks'
import Breadcrumbs from '@/shared/components/breadcrumbs'
import { Catalog } from '@/shared/components/catalog/catalog'
import { SubcategoriesCatalog } from '@/shared/components/main-layout/home/subcategories-catalog'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

interface SubcategoriesProps {
  products: IProductWithVariant[]
}

export function Subcategories({ products }: SubcategoriesProps) {
  const params = useParams<{ categoryId: string }>()
  const { subcategories, isLoading } = useGetSubcategories(params.categoryId)
  const hasProducts = products && products.length > 0

  const { data: categoryData, isLoading: isCategoryLoading } =
    useQuery<ICategory>({
      queryKey: ['category_id', params.categoryId],
      queryFn: () => categoryService.getById(params.categoryId),
      enabled: !!params.categoryId,
    })

  const categoryTitle =
    categoryData?.title ||
    (isCategoryLoading ? 'Загрузка категории...' : 'Каталог')

  const breadcrumbsData = [
    { text: 'Каталог', href: PUBLIC_URL.category() },
    { text: categoryTitle },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbsData} />
      <SubcategoriesCatalog
        subcategories={subcategories}
        isLoading={isLoading}
        title='Каталог товаров'
      />
      {hasProducts && (
        <Catalog
          title='Популярные товары'
          products={products}
          isLoading={isLoading}
        />
      )}
    </>
  )
}
