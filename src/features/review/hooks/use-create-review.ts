'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { IReviewInput } from '../types/review.interface'
import { reviewService } from '../services/review.service'
import { toast } from 'sonner'
import { useMemo } from 'react'

export function useCreateReview() {
  const params = useParams<{ variantId: string }>()

  const queryClient = useQueryClient()

  const { mutate: createReview, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_review'],
    mutationFn: (data: IReviewInput) =>
      reviewService.create(params.variantId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['variant', params.variantId],
      })
      toast.success('Отзыв создан!')
    },
    onError() {
      toast.error('Ошибка при создании отзыва!')
    },
  })

  return useMemo(
    () => ({
      createReview,
      isLoadingCreate,
    }),
    [createReview, isLoadingCreate],
  )
}
