'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IAttributeInput } from '../types/attribute.interface'
import { attributeService } from '../services/attribute.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreateAttribute = () => {
  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: createAttribute, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_attribute'],
    mutationFn: (data: IAttributeInput) => attributeService.create(data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_attributes'],
      })
      toast.success('Характеристика создана!')
      router.push(ADMIN_URL.attributes())
    },
    onError() {
      toast.error('Ошибка при создании характеристики!')
    },
  })

  return useMemo(
    () => ({
      createAttribute,
      isLoadingCreate,
    }),
    [createAttribute, isLoadingCreate],
  )
}
