import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { PaymentCreate } from './payment-create'

export const metadata: Metadata = {
  title: 'Создание метода оплаты',
  ...NO_INDEX_PAGE,
}

export default function CreatePaymentPage() {
  return <PaymentCreate />
}
