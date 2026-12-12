'use client'

import { ICartItem } from '@/features/cart/types/cart.interface'
import { ICatalog } from './catalog.interface'
import { useSyncExternalStore } from 'react'
import { useCartStore } from '@/store/cart.store'
import { useAddToCart } from '@/features/cart/hooks/use-cart'
import { toast } from 'sonner'
import { ProductLoader } from './product-loader'
import { ProductCard } from '../product-card/product-card'
import { Pagination } from './pagination'

const EMPTY_CART: ICartItem[] = []

export function Catalog({
  title,
  products,
  isLoading,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}: ICatalog) {
  const items = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.getState().items,
    () => EMPTY_CART,
  )

  // Подключаем мутацию React Query для фонового сохранения в БД
  const addToCartMutation = useAddToCart()

  const handleAddToCart = (variantId: string) => {
    const targetProduct = products.find(
      (product) => product.variants?.[0]?.id === variantId,
    )
    if (!targetProduct) {
      toast.error('Ошибка добавления: товар не найден')
      return
    }

    addToCartMutation.mutate(
      { productId: targetProduct.id, variantId, quantity: 1 },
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

  return (
    <div className='mx-auto px-4 mb-18.75'>
      <h2 className='text-[26px] md:text-[36px] text-orange-300 font-bold md:leading-10.75 mb-6'>
        {title}
      </h2>
      <div className='flex flex-col lg:flex-row gap-6 items-start'>
        <div className='flex-1 w-full'>
          {isLoading ? (
            <ProductLoader />
          ) : (
            <div className='grid grid-cols-[repeat(auto-fill,230px)] gap-x-10 gap-y-7.5 justify-center md:justify-between'>
              {products.length === 0 ? (
                <div className='col-span-full text-center py-12'>
                  <p className='text-gray-400 font-medium text-[16px]'>
                    В этой категории пока нет доступных товаров
                  </p>
                </div>
              ) : (
                products?.map((product) => {
                  const mainVariant = product.variants?.[0]
                  if (!mainVariant) return null
                  const isInCart = items.some(
                    (item) => item.variantId === mainVariant.id,
                  )

                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={mainVariant}
                      variantsCount={product._count?.variants || 1}
                      onAddToCart={handleAddToCart}
                      isInCart={isInCart}
                      isAdding={
                        addToCartMutation.isPending &&
                        addToCartMutation.variables?.variantId ===
                          mainVariant.id
                      }
                    />
                  )
                })
              )}
            </div>
          )}
          {!isLoading && totalPages > 1 && onPageChange && (
            <div className='w-full flex justify-center mt-10'>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
