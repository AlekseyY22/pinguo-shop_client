'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { IReviewInput } from '../types/review.interface'
import { reviewService } from '../services/review.service'
import { toast } from 'sonner'
import { useMemo } from 'react'

export function useUpdateReview() {
  const params = useParams<{ reviewId: string }>()

  const queryClient = useQueryClient()

  const { mutate: updateReview, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update_review'],
    mutationFn: (data: IReviewInput) =>
      reviewService.update(params.reviewId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['variant'],
      })
      toast.success('Отзыв создан!')
    },
    onError() {
      toast.error('Ошибка при создании отзыва!')
    },
  })

  return useMemo(
    () => ({
      updateReview,
      isLoadingUpdate,
    }),
    [updateReview, isLoadingUpdate],
  )
}
