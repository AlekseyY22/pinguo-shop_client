'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { IPaymentInput } from '../types/payment.interface'
import { paymentService } from '../services/payment.service'
import { toast } from 'sonner'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useMemo } from 'react'

export const useUpdatePayment = () => {
  const params = useParams<{ paymentId: string }>()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate: updatePayment, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update_payment'],
    mutationFn: (data: IPaymentInput) =>
      paymentService.update(params.paymentId, data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ['all_payments'],
      })
      toast.success('Метод оплаты обновлен!')
      router.push(ADMIN_URL.payments())
    },
    onError() {
      toast.error('Ошибка при обновлении метода оплаты!')
    },
  })

  return useMemo(
    () => ({
      updatePayment,
      isLoadingUpdate,
    }),
    [updatePayment, isLoadingUpdate],
  )
}
