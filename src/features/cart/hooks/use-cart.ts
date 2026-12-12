import type { ICartItemResponse } from '../services/cart.service'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { API_URL } from '@/shared/config/api.config'
import { useCartStore } from '@/store/cart.store'
import { axiosClient } from '@/shared/api/api.interceptors'
import { toast } from 'sonner'
import { useMemo } from 'react'

// Ключ кэша для корзины
export const CART_QUERY_KEY = ['cart']

// 1. Хук получения актуальных данных корзины из БД
export const useCartQuery = () => {
  const isAuth = useCartStore((state) => state.isAuth)
  const guestItems = useCartStore((state) => state.items)
  const variantIds = guestItems.map((i) => i.variantId)

  const query = useQuery<ICartItemResponse[]>({
    queryKey: [...CART_QUERY_KEY, isAuth, variantIds],
    queryFn: async () => {
      if (isAuth) {
        const response = await axiosClient<ICartItemResponse[]>({
          url: API_URL.cart(''),
          method: 'GET',
        })
        return (response as any).data || response
      }

      //const currentGuestItems = useCartStore.getState().items
      //const variantIds = currentGuestItems.map((i) => i.variantId)

      if (!isAuth && variantIds.length === 0) return []

      // Для гостя — отправляем запрос на публичный эндпоинт
      const response = await axiosClient<ICartItemResponse[]>({
        url: API_URL.cart('local-details'),
        method: 'POST',
        data: { variantIds },
      })
      return (response as any).data || response
    },
    //staleTime: 1000 * 60 * 5,
  })

  // Синхронизируем количество и состав гостя поверх кэша без повторных запросов
  const data = useMemo(() => {
    if (!query.data) return []
    if (isAuth) return query.data

    return query.data
      .filter((item) => guestItems.some((g) => g.variantId === item.variantId))
      .map((item) => ({
        ...item,
        quantity:
          guestItems.find((i) => i.variantId === item.variantId)?.quantity || 1,
      }))
  }, [query.data, isAuth, guestItems])

  return { ...query, data }
}
//Добавление в корзину
export const useAddToCart = () => {
  const queryClient = useQueryClient()
  const isAuth = useCartStore((state) => state.isAuth)
  const addLocalItem = useCartStore((state) => state.addItem)

  return useMutation({
    mutationFn: async ({
      productId,
      variantId,
      quantity = 1,
    }: {
      productId: string
      variantId: string
      quantity?: number
    }) => {
      addLocalItem(productId, variantId, quantity)

      if (!isAuth) return { isGuest: true }

      return axiosClient({
        url: API_URL.cart(''),
        method: 'POST',
        data: { variantId, quantity },
      })
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [...CART_QUERY_KEY, isAuth] })
    },
  })
}

// 2. Мутация для обновления количества товара
export const useUpdateQuantityMutation = () => {
  const queryClient = useQueryClient()
  const isAuth = useCartStore((state) => state.isAuth)
  const updateLocalQuantity = useCartStore((state) => state.updateQuantity)

  return useMutation({
    mutationFn: async ({
      variantId,
      quantity,
    }: {
      variantId: string
      quantity: number
    }) => {
      if (!isAuth) return { isGuest: true }

      return axiosClient({
        url: API_URL.cart('quantity'),
        method: 'POST',
        data: { variantId, quantity },
      })
    },
    onMutate: async ({ variantId, quantity }) => {
      const queryKey = [...CART_QUERY_KEY, isAuth]
      updateLocalQuantity(variantId, quantity)

      if (!isAuth) return { queryKey }

      await queryClient.cancelQueries({ queryKey })
      const previousCart =
        queryClient.getQueryData<ICartItemResponse[]>(queryKey)

      queryClient.setQueryData<ICartItemResponse[]>(queryKey, (old) =>
        old?.map((item) =>
          item.variantId === variantId ? { ...item, quantity } : item,
        ),
      )

      return { previousCart, queryKey }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previousCart && ctx?.queryKey) {
        queryClient.setQueryData(ctx.queryKey, ctx.previousCart)
      }
      toast.error('Не удалось обновить количество')
    },
    onSettled: (_data, _err, _vars, ctx) => {
      if (isAuth && ctx?.queryKey) {
        queryClient.invalidateQueries({ queryKey: ctx.queryKey })
      }
    },
  })
}

// 3. Мутация для удаления товара из корзины
export const useRemoveItemMutation = () => {
  const queryClient = useQueryClient()
  const isAuth = useCartStore((state) => state.isAuth)
  const removeLocalItem = useCartStore((state) => state.removeItem)

  return useMutation({
    mutationFn: async (variantId: string) => {
      if (!isAuth) return { isGuest: true }

      return axiosClient({
        url: `${API_URL.cart('item')}/${variantId}`,
        method: 'DELETE',
      })
    },
    onMutate: async (variantId) => {
      const queryKey = [...CART_QUERY_KEY, isAuth]
      removeLocalItem(variantId)

      if (!isAuth) return { queryKey }

      await queryClient.cancelQueries({ queryKey })
      const previousCart =
        queryClient.getQueryData<ICartItemResponse[]>(queryKey)

      queryClient.setQueryData<ICartItemResponse[]>(queryKey, (old) =>
        old ? old.filter((item) => item.variantId !== variantId) : [],
      )

      return { previousCart, queryKey }
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.previousCart && ctx?.queryKey) {
        queryClient.setQueryData(ctx.queryKey, ctx.previousCart)
      }
      toast.error('Не удалось удалить товар')
    },
    onSettled: (_data, _err, _vars, ctx) => {
      if (isAuth && ctx?.queryKey) {
        queryClient.invalidateQueries({ queryKey: ctx.queryKey })
      }
    },
  })
}
