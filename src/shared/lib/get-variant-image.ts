import { IProductImage } from '@/features/product/types/product.interface'

interface VariantPropLike {
  value: string
  attributeId?: string
  attribute: {
    name: string
  }
}

//Возвращает URL главной картинки для конкретного варианта (по цвету),
//либо первую общую картинку товара, либо заглушку.

export function getVariantImage(
  images?: IProductImage[],
  properties?: VariantPropLike[],
  fallbackUrl = '/no-user-image.png',
): string {
  if (!images || images.length === 0) {
    return fallbackUrl
  }

  // 1. Ищем свойство "Цвет" у переданного варианта
  const colorProp = properties?.find(
    (prop) => prop.attribute.name.trim().toLowerCase() === 'цвет',
  )

  // 2. Если у варианта есть цвет — ищем первую картинку этого цвета
  if (colorProp) {
    const normalizedColor = colorProp.value.trim().toLowerCase()
    const matchedImage = images.find(
      (img) => img.attributeValue?.trim().toLowerCase() === normalizedColor,
    )
    if (matchedImage) {
      return matchedImage.url
    }
  }

  // 3. Fallback: возвращаем первую картинку из списка (они уже отсортированы по order)
  return images[0]?.url || fallbackUrl
}
