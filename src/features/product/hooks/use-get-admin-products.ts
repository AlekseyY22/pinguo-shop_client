'use clent'

import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { productService } from '../services/product.service'

export function useGetAdminProducts() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['all_products', page, perPage],
    queryFn: () => productService.getAll(null, page, perPage),
  })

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
      isError,
      page,
      setPage,
      perPage,
      setPerPage,
    }),
    [data, isLoading, isError, page, perPage],
  )
}
