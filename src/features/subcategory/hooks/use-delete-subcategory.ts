'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { subcategoryService } from '../services/subcategory.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useDeleteSubcategory = () => {
  const params = useParams<{ subcategoryId: string }>()
  const router = useRouter()

  const queryClient = useQueryClient()

  const { mutate: deleteSubcategory, isPending: isLoadingDelete } = useMutation(
    {
      mutationKey: ['delete_subcategory'],
      mutationFn: () => subcategoryService.delete(params.subcategoryId),
      async onSuccess() {
        await queryClient.invalidateQueries({
          queryKey: ['all_subcategories'],
        })
        toast.success('Подкатегория удалена успешно!')
        router.push(ADMIN_URL.subcategories())
      },
      onError() {
        toast.error('Ошибка при удалении подкатегории!')
      },
    },
  )

  return useMemo(
    () => ({
      deleteSubcategory,
      isLoadingDelete,
    }),
    [deleteSubcategory, isLoadingDelete],
  )
}
