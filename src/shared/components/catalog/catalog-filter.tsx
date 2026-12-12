'use client'

import { ICartItem } from '@/features/cart/types/cart.interface'
import { useCartStore } from '@/store/cart.store'
import { useState, useSyncExternalStore } from 'react'
import { ICatalog } from './catalog.interface'
import { useAddToCart } from '@/features/cart/hooks/use-cart'
import { toast } from 'sonner'
import { ProductFilters } from './product-filters'
import { ProductLoader } from './product-loader'
import { ProductCard } from '../product-card/product-card'
import { Pagination } from './pagination'

const EMPTY_CART: ICartItem[] = []

export function CatalogWithFilter({
  title,
  products,
  isLoading,
  isFetching = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  activeFilters,
  onFilterChange,
  availableAttributes,
}: ICatalog) {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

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
    <div className='mx-auto px-4 mb-18'>
      <div className='flex flex-col md:flex-row gap-6'>
        {isMobileFiltersOpen && (
          <div
            className='fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300'
            onClick={() => setIsMobileFiltersOpen(false)}
          />
        )}

        <div
          className={`
               fixed top-0 bottom-0 left-0 w-70 sm:w-[320px] bg-background z-50 p-5 overflow-y-auto shadow-2xl transition-all duration-300
               lg:static lg:w-64 lg:p-0 lg:z-auto lg:shadow-none lg:translate-x-0
               ${isMobileFiltersOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}
        >
          {/* Кнопка закрытия внутри шторки на мобильных */}
          <div className='flex justify-end lg:hidden mb-4'>
            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className='text-gray-400 hover:text-gray-700 font-medium text-sm p-1'
            >
              Закрыть
            </button>
          </div>

          <ProductFilters
            activeFilters={activeFilters!}
            onFilterChange={onFilterChange!}
            availableAttributes={availableAttributes}
          />
        </div>
        <div className='flex-1 w-full flex flex-col'>
          <div className='flex items-center justify-between lg:justify-start gap-4 mb-6'>
            <h2 className='text-[24px] sm:text-[26px] md:text-[36px] text-orange-300 font-bold leading-tight'>
              {title}
            </h2>

            <button
              type='button'
              onClick={() => setIsMobileFiltersOpen(true)}
              className='lg:hidden flex items-center gap-2 bg-orange-200 text-black text-[14px] font-medium px-4 py-2 rounded-[3px] transition-all duration-400 hover:bg-orange-100 shrink-0'
            >
              {/* Иконка фильтра */}
              <svg
                className='w-4 h-4'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
                />
              </svg>
              Фильтр
            </button>
          </div>
          <div className='w-full'>
            {isLoading ? (
              <ProductLoader />
            ) : (
              <div
                className={`grid grid-cols-[repeat(auto-fill,230px)] gap-x-10 gap-y-7 justify-center md:justify-start transition-opacity duration-200 ${
                  isFetching ? 'opacity-60 pointer-events-none' : 'opacity-100'
                }`}
              >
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
            {!isLoading && onPageChange && (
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
    </div>
  )
}
