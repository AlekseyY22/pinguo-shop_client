'use client'

import { useToggleFavorite } from '@/features/product/hooks/use-get-favorites'
import { useProfile } from '@/shared/hooks/use-profile'
import { useFavoriteStore } from '@/store/favorite.store'
import { toast } from 'sonner'

interface IFavoriteToggleButton {
  productId: string
  className?: string
}

export function FavoriteToggleButton({
  productId,
  className = '',
}: IFavoriteToggleButton) {
  const { user } = useProfile()

  // Подписываемся только на статус конкретного товара (оптимизация ререндеров)
  const isFavorite = useFavoriteStore((state) =>
    state.favoriteIds.includes(productId),
  )

  const { mutate: toggleFavorite, isPending } = useToggleFavorite()

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      toast.error('Войдите в аккаунт, чтобы добавлять товары в избранное')
      return
    }

    toggleFavorite(productId)
  }

  return (
    <button
      type='button'
      disabled={isPending}
      aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      onClick={handleClick}
      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90 shadow-2xs disabled:opacity-70 ${
        isFavorite
          ? 'bg-rose-50 text-red-500 border border-rose-200/80'
          : 'bg-white/85 backdrop-blur-xs text-gray-400 border border-gray-200/70 hover:text-red-500 hover:bg-white'
      } ${className}`}
    >
      <svg
        className='w-4.5 h-4.5 transition-transform duration-200'
        viewBox='0 0 24 24'
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' />
      </svg>
    </button>
  )
}
