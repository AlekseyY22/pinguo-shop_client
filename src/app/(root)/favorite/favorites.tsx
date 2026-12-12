'use client'

import { useAddToCart } from '@/features/cart/hooks/use-cart'
import { ICartItem } from '@/features/cart/types/cart.interface'
import { useFavoritesQuery } from '@/features/product/hooks/use-get-favorites'
import { ProductLoader } from '@/shared/components/catalog/product-loader'
import { ProductCard } from '@/shared/components/product-card/product-card'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { useProfile } from '@/shared/hooks/use-profile'
import { useCartStore } from '@/store/cart.store'
import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'

const EMPTY_CART: ICartItem[] = []

export function Favorites() {
  const { user, isLoading: isAuthLoading } = useProfile()
  const isAuth = Boolean(user)
  const { data: products = [], isLoading, isError } = useFavoritesQuery()
  const addToCartMutation = useAddToCart()

  const cartItems = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.getState().items,
    () => EMPTY_CART,
  )

  const handleAddToCart = (variantId: string) => {
    const targetProduct = products.find(
      (product) => product.variants?.[0]?.id === variantId,
    )
    if (!targetProduct) return

    addToCartMutation.mutate(
      { productId: targetProduct.id, variantId, quantity: 1 },
      {
        onSuccess: () => toast.success('Товар добавлен в корзину!'),
        onError: () => toast.error('Не удалось добавить товар!'),
      },
    )
  }

  return (
    <div className='mx-auto px-4 py-8 mb-16'>
      <div className='flex items-baseline gap-3 mb-8'>
        <h1 className='text-[28px] md:text-[36px] text-orange-300 font-bold leading-tight'>
          Избранное
        </h1>
      </div>

      {isAuthLoading || isLoading ? (
        <ProductLoader />
      ) : !isAuth ? (
        <div className='flex flex-col items-center justify-center py-16 px-4 text-center'>
          <p className='text-orange-300 font-medium text-lg mb-2'>
            Авторизуйтесь для просмотра избранного
          </p>
          <p className='text-gray-400 text-sm max-w-md mb-6'>
            Войдите в свой профиль, чтобы сохранять понравившиеся товары и
            видеть их на любом устройстве.
          </p>
          <Link
            href={PUBLIC_URL.login()}
            className='px-6 py-2.5 bg-orange-300 hover:bg-neutral-400 text-amber-50 font-medium text-sm rounded-lg transition-colors duration-300'
          >
            Войти в аккаунт
          </Link>
        </div>
      ) : isError ? (
        <div className='flex flex-col items-center justify-center py-16 px-4 text-center'>
          <p className='text-orange-300 font-medium text-lg mb-2'>
            Не удалось загрузить избранное
          </p>
          <p className='text-gray-400 text-sm max-w-md'>
            Произошла ошибка при получении данных. Попробуйте обновить страницу
            позже.
          </p>
        </div>
      ) : products.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl'>
          <p className='text-orange-300 font-medium text-lg mb-2'>
            В избранном пока пусто
          </p>
          <p className='text-gray-400 text-sm max-w-md mb-6'>
            Нажимайте на сердечко в карточках товаров, чтобы сохранить
            понравившиеся позиции и вернуться к ним позже.
          </p>
          <Link
            href={PUBLIC_URL.category()}
            className='px-6 py-2.5 bg-orange-300 hover:bg-neutral-400 text-amber-50 font-medium text-sm rounded-lg transition-colors'
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6'>
          {products.map((product) => {
            const mainVariant = product.variants?.[0]
            if (!mainVariant) return null

            const isInCart = cartItems.some(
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
                  addToCartMutation.variables?.variantId === mainVariant.id
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
