import { axiosClient } from '@/shared/api/api.interceptors'
import { IUser } from '../types/user.interface'
import { API_URL } from '@/shared/config/api.config'
import { TypeSettingsSchema } from '../schemas/settings.schema'

class UserService {
  //===========================================
  public async getProfile() {
    const { data } = await axiosClient<IUser>({
      url: API_URL.users('profile'),
      method: 'GET',
    })
    return data
  }

  //===========================================
  public async updateProfile(body: TypeSettingsSchema) {
    const { data } = await axiosClient<IUser>({
      url: API_URL.users('profile'),
      method: 'PATCH',
      data: body,
    })
    return data
  }

  //===========================================
  async toggleFavorite(productId: string) {
    const { data } = await axiosClient<{ isFavorite: boolean }>({
      url: API_URL.users(`profile/favorites/${productId}`),
      method: 'PATCH',
    })
    return data
  }
}

export const userService = new UserService()
