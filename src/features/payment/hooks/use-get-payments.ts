'use client'

import { useQuery } from '@tanstack/react-query'
import { paymentService } from '../services/payment.service'

export const useGetPayments = () => {
  const { data: payments, isLoading } = useQuery({
    queryKey: ['all_payments'],
    queryFn: () => paymentService.getAvailable(),
    select: (data) => data || [],
  })

  return {
    payments,
    isLoading,
  }
}
