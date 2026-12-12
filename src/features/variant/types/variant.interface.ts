import { IProduct } from '@/features/product/types/product.interface'
import { IVariantProperty } from '@/features/variant-property/types/variant-property.interface'

export interface IVariant {
  id: string
  createdAt: string
  price: string
  sku: string
  stock: number
  discount: number
  product: IProduct
  properties: IVariantProperty[]
}

export interface IVariantInput extends Omit<
  IVariant,
  'id' | 'properties' | 'createdAt'
> {
  properties: {
    attributeId: string
    value: string
  }[]
}
