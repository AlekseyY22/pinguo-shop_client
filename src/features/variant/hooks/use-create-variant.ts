'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IVariantInput } from '../types/variant.interface'
import { variantService } from '../services/variant.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useCreateVariant() {
  const router = useRouter()
  const params = useParams<{ productId: string }>()

  const queryClient = useQueryClient()

  const { mutate: createVariant, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_variant'],
    mutationFn: (data: IVariantInput) =>
      variantService.create(params.productId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_variants'],
      })
      toast.success('Вариант товара создан!')
      router.push(ADMIN_URL.variants(params.productId))
    },
    onError() {
      toast.error('Ошибка при создании варианта товара!')
    },
  })

  return useMemo(
    () => ({
      createVariant,
      isLoadingCreate,
    }),
    [createVariant, isLoadingCreate],
  )
}
