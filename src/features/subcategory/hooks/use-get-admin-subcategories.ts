'use client'

import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { subcategoryService } from '../services/subcategory.service'

export function useGetAdminSubcategories() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['all_subcategories', page, perPage],
    queryFn: () => subcategoryService.getAll(undefined, page, perPage),
  })

  return useMemo(
    () => ({
      subcategories: data?.subcategories || [],
      meta: data?.meta || {
        totalCount: 0,
        currentPage: 1,
        totalPages: 1,
        hasMore: false,
      },
      isLoading,
      isError,
      page,
      setPage,
      perPage,
      setPerPage,
    }),
    [data, isLoading, isError, page, perPage],
  )
}
