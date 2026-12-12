'use client'

import { ProductDetails, ProductReviews } from '@/features/product/components'
import { IProduct } from '@/features/product/types/product.interface'
import { variantService } from '@/features/variant/services/variant.service'
import { IVariant } from '@/features/variant/types/variant.interface'
import Breadcrumbs, { BreadcrumbItem } from '@/shared/components/breadcrumbs'
import { Catalog } from '@/shared/components/catalog/catalog'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useMemo, useState } from 'react'

interface VariantProps {
  initialVariant: IVariant
  similarProducts: IProduct[]
  id?: string
}

export function Variant({
  initialVariant,
  similarProducts,
  id = '',
}: VariantProps) {
  const queryClient = useQueryClient()
  const [selectedId, setSelectedId] = useState(id || initialVariant.id)

  const { data: variant = initialVariant } = useQuery({
    queryKey: ['variant', selectedId],
    queryFn: () => variantService.getById(selectedId),
    initialData: selectedId === initialVariant.id ? initialVariant : undefined,
    enabled: !!selectedId,
  })

  const product = variant?.product

  const handleVariantChange = (nextVariantId: string) => {
    if (nextVariantId === selectedId) return

    const targetVariant = product.variants?.find((v) => v.id === nextVariantId)

    if (targetVariant) {
      queryClient.setQueryData<IVariant>(['variant', nextVariantId], {
        ...targetVariant,
        product,
      })
    }

    setSelectedId(nextVariantId)
    window.history.replaceState(null, '', `/variant/${nextVariantId}`)
  }

  const breadcrumbsData = useMemo(() => {
    const items: BreadcrumbItem[] = [
      { text: 'Каталог', href: PUBLIC_URL.category() },
    ]
    // Если бэкенд вернул родительскую категорию
    if (product?.subcategory?.category) {
      items.push({
        text: product.subcategory.category.title,
        href: PUBLIC_URL.category(product.subcategory.category.id),
      })
    }
    if (product?.subcategory) {
      items.push({
        text: product.subcategory.title,
        href: PUBLIC_URL.subcategory(product.subcategory.id),
      })
    }
    if (product?.title) {
      const shortTitle =
        product.title.length > 35
          ? `${product.title.slice(0, 35).trim()}...`
          : product.title
      items.push({ text: shortTitle })
    }

    return items
  }, [product])

  return (
    <>
      <Breadcrumbs items={breadcrumbsData} />
      <ProductDetails variant={variant} onSelectVariant={handleVariantChange} />
      <ProductReviews product={product} />
      <Catalog title='Похожие товары' products={similarProducts} />
    </>
  )
}
