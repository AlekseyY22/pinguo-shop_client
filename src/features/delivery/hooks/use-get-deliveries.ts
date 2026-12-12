'use client'

import { useQuery } from '@tanstack/react-query'
import { deliveryService } from '../services/delivery.service'

export const useGetDeliveries = () => {
  const { data: deliveries, isLoading } = useQuery({
    queryKey: ['all_deliveries'],
    queryFn: () => deliveryService.getAvailable(),
    select: (data) => data || [],
  })

  return {
    deliveries,
    isLoading,
  }
}
