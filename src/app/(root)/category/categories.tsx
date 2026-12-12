import { IProductWithVariant } from '@/features/product/types/product.interface'
import Breadcrumbs from '@/shared/components/breadcrumbs'
import { Catalog } from '@/shared/components/catalog/catalog'
import { CategoriesCatalog } from '@/shared/components/main-layout/home'

interface CategoriesProps {
  products: IProductWithVariant[]
}

export function Categories({ products }: CategoriesProps) {
  const breadcrumbsData = [{ text: 'Каталог' }]
  const hasProducts = products && products.length > 0
  return (
    <>
      <Breadcrumbs items={breadcrumbsData} />
      <CategoriesCatalog title='Каталог товаров' />
      {hasProducts && <Catalog title='Популярные товары' products={products} />}
    </>
  )
}
