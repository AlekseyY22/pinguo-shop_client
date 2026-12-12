'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { ISubcategoryInput } from '../types/subcategory.interface'
import { subcategoryService } from '../services/subcategory.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useUpdateSubcategory = () => {
  const params = useParams<{ subcategoryId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: updateSubcategory, isPending: isLoadingUpdate } = useMutation(
    {
      mutationKey: ['update_subcategory'],
      mutationFn: (data: ISubcategoryInput) =>
        subcategoryService.update(params.subcategoryId, data),
      async onSuccess() {
        await queryClient.invalidateQueries({
          queryKey: ['all_subcategories'],
        })
        toast.success('Подкатегория обновлена успешно!')
        router.push(ADMIN_URL.subcategories())
      },
      onError() {
        toast.error('Ошибка при обновлении подкатегории!')
      },
    },
  )

  return useMemo(
    () => ({
      updateSubcategory,
      isLoadingUpdate,
    }),
    [updateSubcategory, isLoadingUpdate],
  )
}
