'use client'

import { useQuery } from '@tanstack/react-query'
import { productService } from '../services/product.service'
import { useMemo } from 'react'

export function useGetProducts() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['all_products'],
    queryFn: () => productService.getAll(),
  })

  return useMemo(
    () => ({
      products,
      isLoading,
    }),
    [products, isLoading],
  )
}
