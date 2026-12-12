'use client'

import { useQuery } from '@tanstack/react-query'
import { promotionService } from '../services/promotion.service'

export const useGetPromotions = () => {
  const { data: promotions, isLoading } = useQuery({
    queryKey: ['all_promotions'],
    queryFn: () => promotionService.getAll(),
    select: (data) => data?.promotions || [],
  })

  return {
    promotions,
    isLoading,
  }
}
