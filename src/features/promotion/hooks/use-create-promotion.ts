'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IPromotionInput } from '../types/promotion.interface'
import { promotionService } from '../services/promotion.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreatePromotion = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: createPromotion, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_promotion'],
    mutationFn: (data: IPromotionInput) => promotionService.create(data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_promotions'],
      })
      toast.success('Акция создана успешно!')
      router.push(ADMIN_URL.promotions())
    },
    onError() {
      toast.error('Ошибка при создании акции!')
    },
  })

  return useMemo(
    () => ({
      createPromotion,
      isLoadingCreate,
    }),
    [createPromotion, isLoadingCreate],
  )
}
