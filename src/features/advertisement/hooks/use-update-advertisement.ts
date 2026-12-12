'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IAdvertisementInput } from '../types/advertisement.interface'
import { advertisementService } from '../services/advertisement.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useUpdateAdvertisement = () => {
  const params = useParams<{ advertisementId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: updateAdvertisement, isPending: isLoadingUpdate } =
    useMutation({
      mutationKey: ['update_advertisement'],
      mutationFn: (data: IAdvertisementInput) =>
        advertisementService.update(params.advertisementId, data),
      onSuccess() {
        queryClient.invalidateQueries({
          queryKey: ['all_advertisements'],
        })
        toast.success('Реклама обновлена успешно!')
        router.push(ADMIN_URL.advertisements())
      },
      onError() {
        toast.error('Ошибка при обновлении рекламы!')
      },
    })

  return useMemo(
    () => ({
      updateAdvertisement,
      isLoadingUpdate,
    }),
    [updateAdvertisement, isLoadingUpdate],
  )
}
