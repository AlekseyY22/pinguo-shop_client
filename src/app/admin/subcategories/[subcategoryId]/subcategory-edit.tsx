'use client'

import { useGetCategories } from '@/features/category/hooks/use-get-categories'
import { SubcategoryForm } from '@/features/subcategory/components/subcategory-form'
import { subcategoryService } from '@/features/subcategory/services/subcategory.service'
import { DataTableLoading } from '@/shared/components/data-table'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function SubcategoryEdit() {
  const params = useParams<{ subcategoryId: string }>()
  const { categories, isLoading } = useGetCategories()

  const { data } = useQuery({
    queryKey: ['get subcategory', params.subcategoryId],
    queryFn: () => subcategoryService.getById(params.subcategoryId),
  })

  if (isLoading) {
    return (
      <div className='p-6'>
        <DataTableLoading />
      </div>
    )
  }
  return <SubcategoryForm categories={categories || []} subcategory={data} />
}
