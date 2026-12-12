'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IDeliveryInput } from '../types/delivery.interface'
import { deliveryService } from '../services/delivery.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreateDelivery = () => {
  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: createDelivery, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_delivery'],
    mutationFn: (data: IDeliveryInput) => deliveryService.create(data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_deliveries'],
      })
      toast.success('Метод доставки создан!')
      router.push(ADMIN_URL.deliveries())
    },
    onError() {
      toast.error('Ошибка при создании метода доставки!')
    },
  })

  return useMemo(
    () => ({
      createDelivery,
      isLoadingCreate,
    }),
    [createDelivery, isLoadingCreate],
  )
}
