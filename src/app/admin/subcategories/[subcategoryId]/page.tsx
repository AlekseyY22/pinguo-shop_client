import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { SubcategoryEdit } from './subcategory-edit'

export const metadata: Metadata = {
  title: 'Настройки подкатегории',
  ...NO_INDEX_PAGE,
}

export default function SubcategoryEditPage() {
  return <SubcategoryEdit />
}
