'use client'

import { useFavoriteStore } from '@/store/favorite.store'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useSyncExternalStore } from 'react'
import { productService } from '../services/product.service'
import { userService } from '@/features/user/services/user.service'
import { toast } from 'sonner'
import { isAxiosError } from 'axios'
import { useProfile } from '@/shared/hooks/use-profile'

const EMPTY_FAVORITES: string[] = []

export function useFavoriteIds() {
  return useSyncExternalStore(
    useFavoriteStore.subscribe,
    () => useFavoriteStore.getState().favoriteIds,
    () => EMPTY_FAVORITES,
  )
}

export function useFavoritesQuery() {
  const { user } = useProfile()
  const isEnabled = Boolean(user)
  const setFavorites = useFavoriteStore((state) => state.setFavorites)
  const clearFavorites = useFavoriteStore((state) => state.clearFavorites)

  const query = useQuery({
    queryKey: ['favorites'],
    queryFn: () => productService.getFavorites(),
    enabled: isEnabled,
    retry: false,
  })

  useEffect(() => {
    if (!isEnabled) {
      clearFavorites()
      return
    }
    if (query.data) {
      setFavorites(query.data.map((product) => product.id))
    } else if (query.isError) {
      clearFavorites()
    }
  }, [query.data, query.isError, setFavorites, clearFavorites, isEnabled])

  return query
}

export function useToggleFavorite() {
  const queryClient = useQueryClient()
  const toggleLocalFavorite = useFavoriteStore(
    (state) => state.toggleLocalFavorite,
  )

  return useMutation({
    mutationFn: (productId: string) => userService.toggleFavorite(productId),

    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ['favorites'] })

      const previousIds = useFavoriteStore.getState().favoriteIds
      const wasFavorite = previousIds.includes(productId)

      toggleLocalFavorite(productId)

      return { previousIds, wasFavorite }
    },

    onSuccess: (data) => {
      toast.success(
        data.isFavorite ? 'Добавлено в избранное' : 'Удалено из избранного',
      )
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },

    onError: (error, _productId, context) => {
      if (context?.previousIds) {
        useFavoriteStore.getState().setFavorites(context.previousIds)
      }

      if (isAxiosError(error) && error.response?.status === 401) {
        toast.error('Войдите в аккаунт, чтобы добавлять товары в избранное')
        return
      }

      toast.error('Не удалось обновить избранное')
    },
  })
}
