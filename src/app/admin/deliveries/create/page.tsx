import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { DeliveryCreate } from './delivery-create'

export const metadata: Metadata = {
  title: 'Создание метода доставки',
  ...NO_INDEX_PAGE,
}

export default function DeliveryCreatePage() {
  return <DeliveryCreate />
}
