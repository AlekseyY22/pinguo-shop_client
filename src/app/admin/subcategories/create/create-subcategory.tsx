'use client'

import { useGetCategories } from '@/features/category/hooks/use-get-categories'
import { SubcategoryForm } from '@/features/subcategory/components/subcategory-form'
import { Loader2 } from 'lucide-react'

export function CreateSubcategory() {
  const { categories, isLoading } = useGetCategories()

  if (isLoading) {
    return (
      <div className='flex h-50 items-center justify-center'>
        <Loader2 className='h-6 w-6 animate-spin text-muted-foreground' />
      </div>
    )
  }

  return <SubcategoryForm categories={categories || []} />
}
