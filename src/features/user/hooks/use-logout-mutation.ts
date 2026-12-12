'use client'

import { authService } from '@/features/auth/services/auth.service'
import { PUBLIC_URL } from '@/shared/config/url.config'
import { toastMessageHandler } from '@/shared/lib/toast-message-handler'
import { useCartStore } from '@/store/cart.store'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export function useLogoutMutation() {
  const router = useRouter()

  const clearCart = useCartStore((state) => state.clearCart)
  const queryClient = useQueryClient()

  const { mutate: logout, isPending: isLoadingLogout } = useMutation({
    mutationKey: ['logout'],
    mutationFn: () => authService.logout(),
    onSuccess() {
      //очищаем весь кэш React Query (корзину, профиль, заказы)
      queryClient.clear()
      //Очищаем локальную корзину в Zustand и localStorage
      clearCart()

      toast.success('Вы вышли из системы!')
      router.push(PUBLIC_URL.home())
    },
    onError(error) {
      toastMessageHandler(error)
    },
  })
  return { logout, isLoadingLogout }
}
