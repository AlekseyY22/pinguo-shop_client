import { IReview } from '@/features/review/types/review.interface'
import { ISubcategory } from '@/features/subcategory/types/subcategory.interface'
import { IVariant } from '@/features/variant/types/variant.interface'

export interface IProductImage {
  id?: string
  url: string
  order: number
  productId?: string
  attributeId?: string | null
  attributeValue?: string | null
}

export interface IProduct {
  id: string
  createdAt: string
  title: string
  description: string
  images: IProductImage[]
  subcategory: ISubcategory
  reviews: IReview[]
  variants: IVariant[]
}

export interface IProductInput extends Omit<
  IProduct,
  'id' | 'reviews' | 'subcategory' | 'variants' | 'createdAt'
> {
  subcategoryId: string
}

export interface IProductWithVariant extends IProduct {
  variants: IVariant[]
  _count?: {
    variants: number
  }
}

export interface IProductResponse {
  products: IProductWithVariant[]
  meta: {
    totalCount: number
    currentPage: number
    totalPages: number
    hasMore: boolean
  }
}

export interface IFilterParams {
  attributes?: Record<string, string[]>
}
