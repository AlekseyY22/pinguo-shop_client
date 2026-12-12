'use client'

import { useQuery } from '@tanstack/react-query'
import { subcategoryService } from '../services/subcategory.service'

export const useGetSubcategories = (categoryId?: string) => {
  const { data: subcategories = [], isLoading } = useQuery({
    queryKey: ['all_subcategories', categoryId],
    queryFn: () => subcategoryService.getAll(categoryId),
    select: (data) => data?.subcategories || [],
    enabled: Boolean(categoryId),
  })

  return {
    subcategories,
    isLoading,
  }
}
