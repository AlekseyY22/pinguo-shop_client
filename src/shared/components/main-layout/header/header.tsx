import { Suspense } from 'react'
import { CatalogButton } from './catalog-button'
import { Logo } from './logo'
import { SearchInput } from './search-input'
import Link from 'next/link'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { ShoppingCart } from 'lucide-react'
import { CartNum } from '@/features/cart/components/cart-num'
import { ProfileButton } from './profile-button'
import { FavoriteButton } from './favorite-button'

export function Header() {
  return (
    <div className='h-full border-b mb-5 pt-3 pb-3 md:pb-0'>
      <div className='flex justify-between items-center gap-x-3 h-full mb-3'>
        <Logo />
        <CatalogButton />
        <div className='hidden md:block flex-1 max-w-md mx-4'>
          <Suspense
            fallback={
              <div className='h-10 bg-gray-100 animate-pulse rounded-lg w-full' />
            }
          >
            <SearchInput />
          </Suspense>
        </div>
        <div className='flex gap-x-3 md:gap-x-5 items-center justify-end'>
          <FavoriteButton />
          <Link
            href={PUBLIC_URL.cart()}
            className='relative'
            aria-label='Перейти в корзину'
          >
            <ShoppingCart className='w-8 h-8 text-orange-300 hover:text-neutral-400 transition-colors duration-400' />
            <CartNum />
          </Link>
          <ProfileButton />
        </div>
      </div>
      <div className='mt-4 flex items-center justify-center md:hidden w-full'>
        <Suspense
          fallback={
            <div className='h-10 bg-gray-100 animate-pulse rounded-lg w-full' />
          }
        >
          <SearchInput />
        </Suspense>
      </div>
    </div>
  )
}
