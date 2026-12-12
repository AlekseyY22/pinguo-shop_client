'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IDeliveryInput } from '../types/delivery.interface'
import { deliveryService } from '../services/delivery.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useUpdateDelivery = () => {
  const params = useParams<{ deliveryId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: updateDelivery, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update_delivery'],
    mutationFn: (data: IDeliveryInput) =>
      deliveryService.update(params.deliveryId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_deliveries'],
      })
      toast.success('Метод доставки обновлен!')
      router.push(ADMIN_URL.deliveries())
    },
    onError() {
      toast.error('Ошибка при обновлении метода доставки!')
    },
  })

  return useMemo(
    () => ({
      updateDelivery,
      isLoadingUpdate,
    }),
    [updateDelivery, isLoadingUpdate],
  )
}
