'use client'

import { useQuery } from '@tanstack/react-query'
import { categoryService } from '../services/category.service'

export const useGetCategories = () => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['all_categories'],
    queryFn: () => categoryService.getAll(),
    select: (data) => data?.categories || [],
  })

  return {
    categories,
    isLoading,
  }
}
