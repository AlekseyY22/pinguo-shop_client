import { productService } from '@/features/product/services/product.service'
import { variantService } from '@/features/variant/services/variant.service'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { Variant } from './variant'
import { getVariantImage } from '@/shared/lib/get-variant-image'

interface VariantPageProps {
  params: Promise<{ variantId: string }>
}

const getProducts = cache(async (variantId: string) => {
  try {
    const variant = await variantService.getById(variantId)

    const product = await productService.getById(variant.product.id)

    const similarProducts = await productService.getSimilar(variantId)
    return { variant, product, similarProducts }
  } catch (error) {
    console.error('Ошибка загрузки данных:', error)
    return null
  }
})

//функция генерации метадынных
export async function generateMetadata({
  params,
}: {
  params: Promise<{ variantId: string }>
}): Promise<Metadata> {
  const { variantId } = await params
  const data = await getProducts(variantId)
  if (!data) return { title: 'Товар не найден' }
  // Подбираем URL картинки под цвет конкретного варианта (или первую общую)
  const previewImageUrl = getVariantImage(
    data.product.images,
    data.variant.properties,
  )
  return {
    title: data.product.title,
    openGraph: {
      images: [
        {
          url: previewImageUrl,
          width: 1000,
          height: 1000,
          alt: data.product.title,
        },
      ],
    },
  }
}

export default async function ProductPage({ params }: VariantPageProps) {
  const { variantId } = await params

  const data = await getProducts(variantId)

  if (!data) return notFound()

  return (
    <Variant
      initialVariant={data.variant}
      similarProducts={data.similarProducts}
      id={variantId}
    />
  )
}
