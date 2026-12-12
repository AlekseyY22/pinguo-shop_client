'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { ISubcategoryInput } from '../types/subcategory.interface'
import { subcategoryService } from '../services/subcategory.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useCreateSubcategory = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: createSubcategory, isPending: isLoadingCreate } = useMutation(
    {
      mutationKey: ['create_subcategory'],
      mutationFn: (data: ISubcategoryInput) => subcategoryService.create(data),
      async onSuccess() {
        await queryClient.invalidateQueries({
          queryKey: ['all_subcategories'],
        })
        toast.success('Подкатегория создана успешно!')
        router.push(ADMIN_URL.subcategories())
      },
      onError() {
        toast.error('Ошибка при создании подкатегории!')
      },
    },
  )

  return useMemo(
    () => ({
      createSubcategory,
      isLoadingCreate,
    }),
    [createSubcategory, isLoadingCreate],
  )
}
