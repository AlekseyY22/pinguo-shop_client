import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { Orders } from './orders'

export const metadata: Metadata = {
  title: 'Заказы',
  ...NO_INDEX_PAGE,
}

export default function OrdersPage() {
  return <Orders />
}
