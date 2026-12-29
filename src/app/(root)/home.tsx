import { IProductWithVariant } from '@/features/product/types/product.interface'
import { IVariant } from '@/features/variant/types/variant.interface'
import { Catalog } from '@/shared/components/catalog/catalog'
import {
  Advertisement,
  CategoriesCatalog,
  PrimarySlider,
  Promotions,
} from '@/shared/components/main-layout/home'

interface HomeProps {
  products: IProductWithVariant[]
}

export function Home({ products }: HomeProps) {
  const hasProducts = products && products.length > 0
  return (
    <>
      <PrimarySlider />
      <CategoriesCatalog title='Популярные категории' limit={4} />
      <Promotions />
      {hasProducts && <Catalog title='Популярные товары' products={products} />}
      <Advertisement />
    </>
  )
}
