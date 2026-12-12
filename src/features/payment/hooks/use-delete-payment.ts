'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { paymentService } from '../services/payment.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useDeletePayment = () => {
  const params = useParams<{ paymentId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: deletePayment, isPending: isLoadingDelete } = useMutation({
    mutationKey: ['delete_payment'],
    mutationFn: () => paymentService.delete(params.paymentId),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_payments'],
      })
      toast.success('Метод оплаты удален!')
      router.push(ADMIN_URL.payments())
    },
    onError() {
      toast.error('Ошибка при удалении метода оплаты!')
    },
  })

  return useMemo(
    () => ({
      deletePayment,
      isLoadingDelete,
    }),
    [deletePayment, isLoadingDelete],
  )
}
