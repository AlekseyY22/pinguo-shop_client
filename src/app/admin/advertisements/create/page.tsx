import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { AdvertisementCreate } from './advertisement-create'

export const metadata: Metadata = {
  title: 'Создание рекламы',
  ...NO_INDEX_PAGE,
}

export default function AdvertisementCreatePage() {
  return <AdvertisementCreate />
}
