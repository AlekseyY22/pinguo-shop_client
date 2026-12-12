'use client'

import { PaymentForm } from '@/features/payment/components/payment-form'
import { paymentService } from '@/features/payment/services/payment.service'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function PaymentEdit() {
  const params = useParams<{ paymentId: string }>()

  const { data } = useQuery({
    queryKey: ['id_payment', params.paymentId],
    queryFn: () => paymentService.getById(params.paymentId),
    enabled: !!params.paymentId,
  })

  return <PaymentForm payment={data} />
}
