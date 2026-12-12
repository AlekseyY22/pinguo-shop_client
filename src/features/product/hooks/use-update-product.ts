'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IProductInput } from '../types/product.interface'
import { productService } from '../services/product.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useUpdateProduct() {
  const params = useParams<{ productId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: updateProduct, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update_product'],
    mutationFn: (data: IProductInput) =>
      productService.update(params.productId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_products'],
      })
      toast.success('Товар обновлен!')
      router.push(ADMIN_URL.products())
    },
    onError() {
      toast.error('Ошибка при обновлении товара!')
    },
  })

  return useMemo(
    () => ({ updateProduct, isLoadingUpdate }),
    [updateProduct, isLoadingUpdate],
  )
}
