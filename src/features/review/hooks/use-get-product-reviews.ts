'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { reviewService } from '../services/review.service'
import { useMemo } from 'react'

export const useGetReviews = () => {
  const params = useParams<{ variantId: string }>()

  const { data: reviews, isLoading } = useQuery({
    queryKey: ['reviews_for_product'],
    queryFn: () => reviewService.getByProduct(params.variantId),
  })

  return useMemo(
    () => ({
      reviews,
      isLoading,
    }),
    [reviews, isLoading],
  )
}
