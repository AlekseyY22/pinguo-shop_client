'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { paymentService } from '../services/payment.service'

export function useGetAdminPayments() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['all_payments', page, perPage],
    queryFn: () => paymentService.getAll(page, perPage),
    //  placeholderData: keepPreviousData,
  })

  return useMemo(
    () => ({
      payments: data?.payments || [],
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
