import { ICategory } from '@/features/category/types/category.interface'

export interface IAvailableAttribute {
  name: string
  values: string[]
}

export interface ISubcategory {
  id: string
  createdAt: string
  title: string
  description: string
  image: string
  category: ICategory
  availableAttributes?: IAvailableAttribute[]
}

export interface ISubcategoryInput extends Pick<
  ISubcategory,
  'title' | 'description' | 'image'
> {
  categoryId: string
}
