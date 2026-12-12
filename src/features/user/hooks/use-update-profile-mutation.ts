import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { TypeSettingsSchema } from '../schemas/settings.schema'
import { userService } from '../services/user.service'
import { toast } from 'sonner'
import { DASHBOARD_URL } from '@/shared/config/url.config'
import { toastMessageHandler } from '@/shared/lib/toast-message-handler'

export function useUpdateProfileMutation() {
  const router = useRouter()

  const { mutate: update, isPending: isLoadingUpdate } = useMutation({
    mutationKey: ['update-profile'],
    mutationFn: (data: TypeSettingsSchema) => userService.updateProfile(data),
    onSuccess() {
      toast.success('Профиль успешно обнавлен!')
      router.push(DASHBOARD_URL.home())
    },
    onError(error) {
      toastMessageHandler(error)
    },
  })
  return { update, isLoadingUpdate }
}
