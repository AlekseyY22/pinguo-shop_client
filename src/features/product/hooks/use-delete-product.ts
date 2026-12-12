'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { productService } from '../services/product.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useDeleteProduct() {
  const params = useParams<{ productId: string }>()

  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: deleteProduct, isPending: isLoadingDelete } = useMutation({
    mutationKey: ['delete_product'],
    mutationFn: () => productService.delete(params.productId),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_products'],
      })
      toast.success('Товар удален!')
      router.push(ADMIN_URL.products())
    },
    onError() {
      toast.error('Ошибка при удалении товара!')
    },
  })

  return useMemo(
    () => ({ deleteProduct, isLoadingDelete }),
    [deleteProduct, isLoadingDelete],
  )
}
