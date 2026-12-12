'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { IProductInput } from '../types/product.interface'
import { productService } from '../services/product.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export function useCreateProduct() {
  const router = useRouter()

  const queryCllient = useQueryClient()

  const { mutate: createProduct, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_product'],
    mutationFn: (data: IProductInput) => productService.create(data),
    onSuccess() {
      queryCllient.invalidateQueries({
        queryKey: ['all_products'],
      })
      toast.success('Товар создан!')
      router.push(ADMIN_URL.products())
    },
    onError() {
      toast.error('Ошибка при создании товара!')
    },
  })

  return useMemo(
    () => ({
      createProduct,
      isLoadingCreate,
    }),
    [createProduct, isLoadingCreate],
  )
}
