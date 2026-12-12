import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { VariantEdit } from './variant-edit'

export const metadata: Metadata = {
  title: 'Настройки вариации',
  ...NO_INDEX_PAGE,
}

export default function VariantEditPage() {
  return <VariantEdit />
}
