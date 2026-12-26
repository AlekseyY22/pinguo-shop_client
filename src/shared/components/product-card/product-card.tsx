'use client'

import { IProduct } from '@/features/product/types/product.interface'
import { IVariant } from '@/features/variant/types/variant.interface'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { formatPrice } from '@/shared/lib/format-price'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FavoriteToggleButton } from './favorite-toggle-button'
import { getVariantImage } from '@/shared/lib/get-variant-image'

interface IProductCardProps {
  product: IProduct
  variant: IVariant
  variantsCount?: number
  onAddToCart: (variantId: string) => void
  isInCart?: boolean
  isAdding?: boolean
}

export function ProductCard({
  product,
  variant,
  variantsCount = 1,
  onAddToCart,
  isInCart,
  isAdding,
}: IProductCardProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const { id, price, discount, stock } = variant || {}
  const productImage = getVariantImage(product?.images, variant?.properties, '')

  const currentPriceNum = parseFloat(price) || 0
  const hasDiscount = discount > 0
  const newPrice = hasDiscount ? currentPriceNum * (1 - discount / 100) : null
  const isOutOfStock = stock <= 0
  const hasMultipleVariants = variantsCount > 1

  const handleCardClick = () => {
    if (!id) return
    startTransition(() => {
      router.push(`/variant/${variant.id}`)
    })
  }

  return (
    <div className='w-full h-full relative flex flex-col justify-between p-3.5 rounded-xl bg-white border border-neutral-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] hover:border-orange-200 hover:-translate-y-1 transition-all duration-300 group'>
      <div
        onClick={handleCardClick}
        className='flex flex-col no-underline mb-4 cursor-pointer'
      >
        {isPending && (
          <div className='absolute inset-0 z-50 flex flex-col items-center justify-center rounded-md bg-white/80 backdrop-blur-[1px] transition-all duration-300'>
            <div className='w-8 h-8 border-4 border-gray-200 border-t-[#e8ba21] rounded-full animate-spin'></div>
            <span className='text-[12px] text-gray-500 mt-2 font-medium'>
              Загрузка...
            </span>
          </div>
        )}

        <div className='relative w-full max-w-50 mx-auto aspect-square mb-5 shrink-0 flex items-center justify-center'>
          {productImage ? (
            <Image
              src={productImage}
              alt={product?.title || 'Товар'}
              fill
              sizes='(max-w-768px) 50vw, 200px'
              className='object-contain transition-transform duration-300 group-hover:scale-102'
            />
          ) : (
            <span className='text-xs text-gray-400'>Нет фото</span>
          )}

          {product?.id && (
            <FavoriteToggleButton
              productId={product.id}
              className='absolute top-0 -right-1.5 z-20'
            />
          )}

          {hasDiscount && (
            <div className='absolute bottom-0 left-0 text-[14px] font-medium font-sans leading-none text-white bg-[#63C8D6] px-2 py-1 z-10 rounded-sm shadow-sm'>
              -{discount}%
            </div>
          )}
        </div>

        {/* Блок цен */}
        <div className='flex items-baseline flex-wrap gap-x-2 mb-2'>
          <span className='text-[19px] font-bold text-gray-900 font-sans'>
            {hasMultipleVariants && (
              <span className='text-[14px] font-normal text-gray-500 mr-1'>
                от
              </span>
            )}
            {formatPrice(newPrice ?? currentPriceNum)}
          </span>

          {/* Старая цена */}
          {hasDiscount && (
            <span className='text-[14px] text-gray-400 line-through font-sans'>
              {formatPrice(currentPriceNum)}
            </span>
          )}
        </div>

        <h3 className='text-[14px] leading-snug font-normal text-gray-800 mb-2 line-clamp-3 wrap-break-word'>
          {product?.title}
        </h3>
        <span className='text-[12px] text-gray-400'>
          Вариантов: {variantsCount}
        </span>
      </div>

      {hasMultipleVariants ? (
        <button
          onClick={handleCardClick}
          type='button'
          className='w-full h-10 text-gray-900 px-4 border border-orange-300 bg-orange-300/15 rounded-lg text-[14px] font-medium leading-none transition-all duration-300 hover:bg-orange-300 active:scale-[0.98] mt-auto cursor-pointer'
        >
          Выбрать
        </button>
      ) : (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            if (id) onAddToCart(id)
          }}
          type='button'
          disabled={isOutOfStock || isAdding || isInCart}
          className='w-full h-10 text-gray-900 px-4 border border-orange-300 bg-orange-300/15 rounded-lg text-[14px] font-medium leading-none transition-all duration-300 hover:bg-orange-300 active:scale-[0.98] mt-auto cursor-pointer'
        >
          {isAdding
            ? 'Добавление...'
            : isInCart
              ? 'В корзине 🛒'
              : isOutOfStock
                ? 'Нет на складе'
                : 'В корзину'}
        </button>
      )}
    </div>
  )
}
