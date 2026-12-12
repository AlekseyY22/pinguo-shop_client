'use client'

import { ProductForm } from '@/features/product/components/product-form'
import { useGetSubcategories } from '@/features/subcategory/hooks'
import { subcategoryService } from '@/features/subcategory/services/subcategory.service'
import { useQuery } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'

export function CreateProduct() {
  const { data: subcategoriesData, isLoading: isSubcategoriesLoading } =
    useQuery({
      queryKey: ['all_subcategories_select'],
      queryFn: () => subcategoryService.getAll(undefined, 1, 100),
      select: (res) => res?.subcategories || [],
    })

  if (isSubcategoriesLoading) {
    return (
      <div className='flex h-50 items-center justify-center'>
        <Loader2 className='h-6 w-6 animate-spin text-muted-foreground' />
      </div>
    )
  }

  return <ProductForm subcategories={subcategoriesData || []} />
}
