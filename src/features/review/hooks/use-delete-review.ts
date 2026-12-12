'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { reviewService } from '../services/review.service'
import { toast } from 'sonner'
import { useMemo } from 'react'

export function useDeleteReviews() {
  const queryClient = useQueryClient()
  const params = useParams()

  const variantId = params?.variantId as string

  const { mutate: deleteReview, isPending: isLoadingDelete } = useMutation({
    mutationKey: ['delete_review'],
    mutationFn: (reviewId: string) => reviewService.delete(reviewId),
    onSuccess() {
      // 1. Сбрасываем кэш конкретного товара
      if (variantId) {
        queryClient.invalidateQueries({
          queryKey: ['variant', variantId],
        })
      }
      // 2. Сбрасываем общие ключи
      queryClient.invalidateQueries({ queryKey: ['admin_reviews'] })

      toast.success('Отзыв удален!')
    },
    // onError() {
    //    toast.error('Ошибка при удалении отзыва!');
    // },
    onError(error: unknown) {
      const nestError = error as {
        response?: { data?: { message?: string } }
      }
      const errorMessage =
        nestError?.response?.data?.message || 'Ошибка при удалении отзыва!'
      toast.error(errorMessage)
    },
  })

  return useMemo(
    () => ({ deleteReview, isLoadingDelete }),
    [deleteReview, isLoadingDelete],
  )
}
