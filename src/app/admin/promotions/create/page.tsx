import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { PromotionCreate } from './promotion-create'

export const metadata: Metadata = {
  title: 'Создание акции',
  ...NO_INDEX_PAGE,
}

export default function PromotionCreatePage() {
  return <PromotionCreate />
}
