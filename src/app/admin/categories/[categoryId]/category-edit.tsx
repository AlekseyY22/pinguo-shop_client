'use client'

import { CategoryForm } from '@/features/category/components/category-form'
import { categoryService } from '@/features/category/services/category.service'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function CategoryEdit() {
  const params = useParams<{ categoryId: string }>()

  const { data } = useQuery({
    queryKey: ['get category', params.categoryId],
    queryFn: () => categoryService.getById(params.categoryId!),
    enabled: !!params.categoryId,
  })

  return <CategoryForm category={data} />
}
