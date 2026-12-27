'use client'

import { useAddToCart } from '@/features/cart/hooks/use-cart'
import { ICartItem } from '@/features/cart/types/cart.interface'
import { IVariant } from '@/features/variant/types/variant.interface'
import { useCartStore } from '@/store/cart.store'
import { useMemo, useState, useSyncExternalStore } from 'react'
import { toast } from 'sonner'
import Image from 'next/image'
import { formatPrice } from '@/shared/lib/format-price'

const EMPTY_CART: ICartItem[] = []

interface ProductDetailsProps {
  variant: IVariant
  onSelectVariant: (variantId: string) => void
}

export function ProductDetails({
  variant,
  onSelectVariant,
}: ProductDetailsProps) {
  const { price, product, discount, stock } = variant
  const allVariants = product.variants?.length ? product.variants : [variant]

  const items = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.getState().items,
    () => EMPTY_CART,
  )
  const isInCart = items.some((item) => item.variantId === variant.id)

  // Подключаем мутацию React Query для фонового сохранения в БД
  const addToCartMutation = useAddToCart()

  // Переводим цену в число для вычисления скидки
  const currentPriceNum = parseFloat(price) || 0
  const hasDiscount = discount > 0

  // Вычисляем цену, если скидка больше нуля
  const newPrice = hasDiscount ? currentPriceNum * (1 - discount / 100) : null

  // Вычисляем средний рейтинг на основе отзывов
  const reviewsCount = product.reviews?.length || 0
  const averageRating =
    reviewsCount > 0
      ? Math.round(
          (product.reviews!.reduce((acc, r) => acc + r.rating, 0) /
            reviewsCount) *
            10,
        ) / 10
      : 0

  // Вычисляем процент заполнения звезд рейтинга (для золотой заливки)
  const ratingPercentage = (averageRating / 5) * 100

  //Характеристики текущего варианта
  const currentSelection = useMemo(() => {
    const map: Record<string, string> = {}
    variant.properties?.forEach((prop) => {
      map[prop.attribute.name] = prop.value
    })
    return map
  }, [variant.properties])

  // 1. Определяем выбранный цвет текущего варианта
  const selectedColor = useMemo(() => {
    const colorEntry = Object.entries(currentSelection).find(
      ([attrName]) => attrName.trim().toLowerCase() === 'цвет',
    )
    return colorEntry?.[1]?.trim().toLowerCase() ?? null
  }, [currentSelection])

  // 2. Фильтруем галерею: фото выбранного цвета + общие фото (где attributeValue === null)
  const allProductImages = useMemo(() => {
    const imgs = product.images ?? []
    if (!imgs.length) {
      return [{ url: '/no-user-image.png', attributeValue: null }]
    }
    return imgs
  }, [product.images])

  // 3. Главная картинка по умолчанию для текущего цвета
  const colorDefaultImage = useMemo(() => {
    if (!selectedColor) return allProductImages[0].url

    const matched = allProductImages.find(
      (img) => img.attributeValue?.trim().toLowerCase() === selectedColor,
    )
    return matched ? matched.url : allProductImages[0].url
  }, [allProductImages, selectedColor])

  // 4. Ручной выбор миниатюры с автосбросом при смене цвета
  const [manualSelection, setManualSelection] = useState<{
    url: string
    forColor: string | null
  } | null>(null)

  const activeImage =
    manualSelection && manualSelection.forColor === selectedColor
      ? manualSelection.url
      : colorDefaultImage

  // Группировка всех уникальных характеристик по всем вариантам товара
  const attributeGroups = useMemo(() => {
    const groups: Record<string, string[]> = {}
    allVariants.forEach((v) => {
      v.properties?.forEach((prop) => {
        const name = prop.attribute.name
        if (!groups[name]) groups[name] = []
        if (!groups[name].includes(prop.value)) {
          groups[name].push(prop.value)
        }
      })
    })
    return groups
  }, [allVariants])

  // Подбор наиболее подходящего варианта при клике на характеристику
  const findMatchingVariant = (attrName: string, attrValue: string) => {
    const desired = { ...currentSelection, [attrName]: attrValue }
    let bestMatch = allVariants[0]
    let maxScore = -1

    for (const candidate of allVariants) {
      const candidateProps: Record<string, string> = {}
      candidate.properties?.forEach((p) => {
        candidateProps[p.attribute.name] = p.value
      })

      if (candidateProps[attrName] !== attrValue) continue

      let score = 0
      for (const [key, val] of Object.entries(desired)) {
        if (candidateProps[key] === val) score++
      }

      if (score > maxScore) {
        maxScore = score
        bestMatch = candidate
      }
    }

    return bestMatch
  }

  const handleSelectOption = (attrName: string, attrValue: string) => {
    if (currentSelection[attrName] === attrValue) return
    const nextVariant = findMatchingVariant(attrName, attrValue)

    if (nextVariant && nextVariant.id !== variant.id) {
      onSelectVariant(nextVariant.id)
    }
  }

  // 5. Клик по миниатюре: меняем фото и переключаем цвет варианта, если у фото указан цвет
  const handleThumbnailClick = (img: {
    url: string
    attributeValue?: string | null
  }) => {
    const imgColor = img.attributeValue?.trim()
    if (imgColor && imgColor.toLowerCase() !== selectedColor) {
      const colorAttrName = Object.keys(attributeGroups).find(
        (name) => name.trim().toLowerCase() === 'цвет',
      )
      if (colorAttrName) {
        setManualSelection({ url: img.url, forColor: imgColor.toLowerCase() })
        handleSelectOption(colorAttrName, imgColor)
        return
      }
    }

    setManualSelection({ url: img.url, forColor: selectedColor })
  }

  // Предзагрузка фото цвета при наведении на кнопку
  const handlePreloadColorImage = (attrName: string, attrValue: string) => {
    if (attrName.trim().toLowerCase() !== 'цвет') return
    const targetImg = product.images?.find(
      (img) =>
        img.attributeValue?.trim().toLowerCase() ===
        attrValue.trim().toLowerCase(),
    )
    if (targetImg && typeof window !== 'undefined') {
      const preload = new window.Image()
      preload.src = targetImg.url
    }
  }

  const handleAddToCart = (variantId: string, productId: string) => {
    // Если в express-session есть активная сессия, дублируем запрос на бэкенд
    addToCartMutation.mutate(
      { productId, variantId, quantity: 1 },
      {
        onSuccess() {
          toast.success('Товар добавлен в корзину!')
        },
        onError() {
          toast.error('Не удалось добавить товар!')
        },
      },
    )
  }

  const [isHovered, setIsHovered] = useState(false)
  const isAvailable = stock > 0 && !isInCart
  const isAdding = addToCartMutation.isPending

  return (
    <div className='w-full mb-10'>
      <div className='w-full mx-auto'>
        {/* Заголовок товара */}
        <h1 className='text-[28px] md:text-[36px] font-semibold tracking-wide mb-1'>
          {product.title}
        </h1>
        {/* Подзаголовок: Скидка, Рейтинг, Количество отзывов */}
        <div className='flex flex-wrap items-center gap-4 md:gap-6 mb-5 pb-3 text-[14px] border-b border-[#DBEDED]'>
          {/* Метка скидки (показываем, только если discount > 0) */}
          {variant.discount > 0 && (
            <div className='bg-[#63C8D6] text-white font-bold px-2.5 text-[14px] uppercase rounded-[3px] tracking-wider'>
              -{variant.discount}%
            </div>
          )}

          {/* Звездный рейтинг (Интеграция вашей структуры .product__rating) */}
          <div className='flex items-center gap-2'>
            <div className="relative text-gray-200 text-[18px] tracking-[3px] select-none before:content-['★★★★★']">
              {/* Активный слой звезд, закрашивающийся золотым цветом в зависимости от рейтинга */}
              <div
                className="absolute top-0 left-0 text-yellow-400 overflow-hidden before:content-['★★★★★']"
                style={{ width: `${ratingPercentage}%` }}
              />
            </div>
            <span className='font-semibold text-gray-700 text-[15px]'>
              {averageRating > 0 ? averageRating : '0.0'}
            </span>
          </div>

          {/* Количество отзывов */}
          <div className='text-gray-400'>
            отзывов:{' '}
            <span className='text-gray-400 font-medium'>{reviewsCount}</span>
          </div>
        </div>

        <div className='flex flex-col flex-wrap md:flex-row gap-6 w-full mx-auto p-2 justify-center'>
          {/* ЛЕВАЯ КОЛОНКА: Галерея картинок товара */}
          <div
            className='w-full overflow-hidden rounded-lg'
            style={{ maxWidth: '420px' }}
          >
            {/* 1. Ячейка главного большого изображения */}
            <div className='aspect-square relative bg-gray-50 border border-gray-100 rounded-md overflow-hidden mb-4'>
              <Image
                src={activeImage}
                alt={product.title}
                fill
                sizes='420px'
                className='rounded-lg object-contain p-2'
              />
            </div>

            {/* 2. Полоса миниатюр */}
            <div className='flex flex-nowrap gap-3 overflow-x-auto p-2 scrollbar-none w-full shrink-0'>
              {allProductImages.map((img, index) => {
                const isCurrent = activeImage === img.url
                return (
                  <button
                    key={`${img.url}-${index}`}
                    type='button'
                    onClick={() => handleThumbnailClick(img)}
                    className={`w-12 h-auto shrink-0 bg-white border rounded-md overflow-hidden p-2 transition-all ${
                      isCurrent
                        ? 'border-orange-300 ring-2 ring-orange-300'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={`Превью ${index + 1}`}
                      width={75}
                      height={75}
                      className='object-fill'
                      style={{ width: 'auto', height: 'auto' }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* ПРАВАЯ КОЛОНКА: Спецификации, Выбор цвета */}
          <div>
            {/* Выбор варианта по характеристикам */}
            {Object.keys(attributeGroups).length > 0 && (
              <div className='space-y-4 mb-5 pb-5 border-b border-gray-100'>
                {Object.entries(attributeGroups).map(([attrName, values]) => (
                  <div key={attrName}>
                    <div className='text-[13px] text-gray-300 mb-2'>
                      {attrName}:{' '}
                      <span className='font-semibold text-orange-300'>
                        {currentSelection[attrName]}
                      </span>
                    </div>

                    <div className='flex flex-wrap gap-2'>
                      {values.map((val) => {
                        const isSelected = currentSelection[attrName] === val
                        const targetVariant = findMatchingVariant(attrName, val)
                        const isExactMatchAvailable =
                          targetVariant &&
                          Object.entries({
                            ...currentSelection,
                            [attrName]: val,
                          }).every(([k, v]) =>
                            targetVariant.properties?.some(
                              (p) => p.attribute.name === k && p.value === v,
                            ),
                          )
                        return (
                          <button
                            key={val}
                            type='button'
                            onClick={() => handleSelectOption(attrName, val)}
                            className={`px-3.5 py-1.5 rounded-lg text-[14px] font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-orange-300 bg-[#DBEDED]/60 text-gray-900 ring-2 ring-orange-300'
                                : isExactMatchAvailable
                                  ? 'border-gray-200 bg-white text-gray-700 hover:border-[#59AAB9]'
                                  : 'border-dashed border-gray-200 bg-gray-50 text-gray-300 hover:border-gray-300'
                            }`}
                          >
                            {val}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className='flex flex-col min-w-100'>
              <div className='rounded-[5px] text-center w-full p-3'>
                <div className='flex items-center justify-center mb-2'>
                  <span className='text-[22px] font-bold mr-2 text-orange-300'>
                    {formatPrice(newPrice ?? currentPriceNum)}
                  </span>

                  {/* Старая цена */}
                  {hasDiscount && (
                    <span className='text-[16px] line-through text-gray-400'>
                      {formatPrice(currentPriceNum)}
                    </span>
                  )}
                </div>

                <div className='flex items-center justify-center gap-2.5'>
                  <button
                    onClick={() => handleAddToCart(variant.id, product.id)}
                    type='button'
                    disabled={!isAvailable || isInCart || isAdding}
                    onMouseEnter={() => isAvailable && setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                      backgroundColor: isAvailable
                        ? isHovered
                          ? 'rgba(253, 186, 116, 0.5)'
                          : 'rgb(253, 186, 116)'
                        : '#9CA3AF',
                    }}
                    className={`flex-1 max-w-60 rounded-2xl py-3 px-4 text-[18px] text-white font-medium transition-all ${
                      !isAvailable || isInCart
                        ? 'cursor-not-allowed opacity-70'
                        : 'cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    {isAdding
                      ? 'Добавление...'
                      : isInCart
                        ? 'В корзине 🛒'
                        : stock <= 0
                          ? 'Нет на складе'
                          : 'В корзину'}
                  </button>
                </div>
                <div className='mt-3 text-[13px] text-gray-400'>
                  {stock > 0 ? `В наличии: ${stock} шт.` : 'Нет в наличии'}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='px-4'>
          <div className='text-[14px] font-semibold text-gray-300 uppercase tracking-wider mb-1'>
            Описание:
          </div>
          <p className='text-gray-300 text-[15px]'>
            {product.description ||
              'Описание для данного товара временно отсутствует.'}
          </p>
        </div>
      </div>
    </div>
  )
}
