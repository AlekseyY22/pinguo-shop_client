import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { DeliveryEdit } from './delivery-edit'

export const metadata: Metadata = {
  title: 'Настройки метода доставки',
  ...NO_INDEX_PAGE,
}

export default function DeliveryEditPage() {
  return <DeliveryEdit />
}
