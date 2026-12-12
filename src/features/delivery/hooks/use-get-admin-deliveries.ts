'use client'

import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { deliveryService } from '../services/delivery.service'

export function useGetAdminDeliveries() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['all_deliveries', page, perPage],
    queryFn: () => deliveryService.getAll(page, perPage),
  })

  return useMemo(
    () => ({
      deliveries: data?.deliveries || [],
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
