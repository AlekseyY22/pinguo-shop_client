'use client'

import { useQuery } from '@tanstack/react-query'
import { categoryService } from '../services/category.service'

interface GetCategoriesParams {
  page?: number
  perPage?: number
}

export const useGetCategories = (params?: GetCategoriesParams) => {
  const { data, isLoading } = useQuery({
    queryKey: ['all_categories', params],
    queryFn: () => categoryService.getAll(params?.page, params?.perPage),
  })

  return {
    categories: data?.categories || [],
    meta: data?.meta,
    isLoading,
  }
}
