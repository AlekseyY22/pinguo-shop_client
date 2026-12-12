'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IAdvertisementInput } from '../types/advertisement.interface'
import { advertisementService } from '../services/advertisement.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreateAdvertisement = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: createAdvertisement, isPending: isLoadingCreate } =
    useMutation({
      mutationKey: ['create_advertisement'],
      mutationFn: (data: IAdvertisementInput) =>
        advertisementService.create(data),
      onSuccess() {
        queryClient.invalidateQueries({
          queryKey: ['all_advertisements'],
        })
        toast.success('Реклама создана успешно!')
        router.push(ADMIN_URL.advertisements())
      },
      onError() {
        toast.error('Ошибка при создании рекламы!')
      },
    })

  return useMemo(
    () => ({
      createAdvertisement,
      isLoadingCreate,
    }),
    [createAdvertisement, isLoadingCreate],
  )
}
