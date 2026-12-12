'use client'

import { ProductForm } from '@/features/product/components/product-form'
import { productService } from '@/features/product/services/product.service'
import { subcategoryService } from '@/features/subcategory/services/subcategory.service'
import { DataTableLoading } from '@/shared/components/data-table'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function ProductEdit() {
  const params = useParams<{ productId: string }>()
  const { data: subcategoriesData, isLoading: isSubcategoriesLoading } =
    useQuery({
      queryKey: ['all_subcategories_select'],
      queryFn: () => subcategoryService.getAll(undefined, 1, 100),
      select: (res) => res?.subcategories || [],
    })

  const { data: product, isLoading: isProductLoading } = useQuery({
    queryKey: ['get product', params.productId],
    queryFn: () => productService.getById(params.productId),
    enabled: Boolean(params.productId),
  })

  if (isSubcategoriesLoading || isProductLoading) {
    return (
      <div className='p-6'>
        <DataTableLoading />
      </div>
    )
  }

  return (
    <ProductForm subcategories={subcategoriesData || []} product={product} />
  )
}
