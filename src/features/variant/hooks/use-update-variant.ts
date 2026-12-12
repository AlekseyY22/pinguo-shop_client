'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IVariantInput } from '../types/variant.interface'
import { variantService } from '../services/variant.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useUpdateVariant() {
  const router = useRouter()
  const params = useParams<{ variantId: string; productId: string }>()

  const queryClient = useQueryClient()

  const { mutate: updateVariant, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update_variant', params.variantId],
    mutationFn: (data: IVariantInput) =>
      variantService.update(params.variantId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_variants'],
      })
      toast.success('Вариант товара обновлен!')
      router.push(ADMIN_URL.variants(params.productId))
    },
    onError() {
      toast.error('Ошибка при обновлении варианта товара!')
    },
  })

  return useMemo(
    () => ({
      updateVariant,
      isLoadingUpdate,
    }),
    [updateVariant, isLoadingUpdate],
  )
}
