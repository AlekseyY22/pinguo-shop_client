'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { ICategoryInput } from '../types/category.interface'
import { categoryService } from '../services/category.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreateCategory = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: createCategory, isPending: isLoadingCreate } = useMutation({
    mutationKey: ['create_category'],
    mutationFn: (data: ICategoryInput) => categoryService.create(data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_categories'],
      })
      toast.success('Категория создана успешно!')
      router.push(ADMIN_URL.categories())
    },
    onError() {
      toast.error('Ошибка при создании категории!')
    },
  })

  return useMemo(
    () => ({
      createCategory,
      isLoadingCreate,
    }),
    [createCategory, isLoadingCreate],
  )
}
