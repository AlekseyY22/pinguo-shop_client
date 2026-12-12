import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'
import { CreateSubcategory } from './create-subcategory'

export const metadata: Metadata = {
  title: 'Создание подкатегории',
  ...NO_INDEX_PAGE,
}

export default function CreateSubcategoryPage() {
  return <CreateSubcategory />
}
