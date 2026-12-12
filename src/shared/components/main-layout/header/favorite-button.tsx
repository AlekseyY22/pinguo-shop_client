'use client'

import {
  useFavoriteIds,
  useFavoritesQuery,
} from '@/features/product/hooks/use-get-favorites'
import Link from 'next/link'

export function FavoriteButton() {
  // Инициализируем загрузку избранного с сервера при монтировании шапки
  useFavoritesQuery()

  const favoriteIds = useFavoriteIds()
  const count = favoriteIds.length

  return (
    <Link
      href='/favorite'
      aria-label='Избранное'
      className='relative p-2 text-orange-300 hover:text-red-500 transition-colors'
    >
      <svg
        className='w-6 h-6'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' />
      </svg>

      {count > 0 && (
        <span className='absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-orange-300 text-white text-[11px] font-bold flex items-center justify-center leading-none'>
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}
