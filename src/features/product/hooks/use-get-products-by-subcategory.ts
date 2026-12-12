'use client'

import { IFilterParams } from '@/features/variant/types/variant.interface'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'
import { productService } from '../services/product.service'

export function useGetProductsBySubcategory() {
  const params = useParams<{ subcategoryId: string }>()

  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(12)
  const [filters, setFilters] = useState<IFilterParams>({})

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: [
      'subcategory_products',
      params?.subcategoryId,
      { page, perPage, filters },
    ],
    queryFn: () =>
      productService.getBySubcategory(
        params.subcategoryId,
        page,
        perPage,
        filters,
      ),
    enabled: Boolean(params?.subcategoryId),
    placeholderData: keepPreviousData,
  })

  const updateFilters = useCallback((newFilters: IFilterParams) => {
    setFilters(newFilters)
    setPage(1)
  }, [])

  return useMemo(
    () => ({
      products: data?.products || [],
      meta: data?.meta || {
        totalCount: 0,
        currentPage: 1,
        totalPages: 1,
        hasMore: false,
      },
      isLoading,
      isFetching,
      isError,
      page,
      setPage,
      perPage,
      setPerPage,
      filters,
      updateFilters,
    }),
    [
      data,
      isLoading,
      isFetching,
      isError,
      page,
      perPage,
      filters,
      updateFilters,
    ],
  )
}
