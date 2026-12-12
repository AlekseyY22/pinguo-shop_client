import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { Subcategories } from './subcategories'

export const metadata: Metadata = {
  title: 'Подкатегории',
  ...NO_INDEX_PAGE,
}

export default function SubcategoriesPage() {
  return <Subcategories />
}
