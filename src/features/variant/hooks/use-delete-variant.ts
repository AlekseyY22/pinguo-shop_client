'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { variantService } from '../services/variant.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useDeleteVariant() {
  const params = useParams<{ variantId: string }>()
  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: deleteVariant, isPending: isLoadingDelete } = useMutation({
    mutationKey: ['delete_variant'],
    mutationFn: () => variantService.delete(params.variantId),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_variants'],
      })
      toast.success('Вариант товара удален!')
      router.push(ADMIN_URL.variants(params.variantId))
    },
    onError() {
      toast.error('Ошибка при удалении варианта товара!')
    },
  })

  return useMemo(
    () => ({
      deleteVariant,
      isLoadingDelete,
    }),
    [deleteVariant, isLoadingDelete],
  )
}
