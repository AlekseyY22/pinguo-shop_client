import { TypeLoginSchema, TypeRegisterSchema } from '../schemas'

import { axiosClient } from '@/shared/api/api.interceptors'
import { API_URL } from '@/shared/config/api.config'

class AuthService {
  //================================================================
  public async register(data: TypeRegisterSchema, recaptcha: string) {
    const headers = recaptcha ? { recaptcha } : undefined

    const response = await axiosClient({
      url: API_URL.auth('register'),
      method: 'POST',
      data: data,
      headers,
    })

    return response
  }

  //================================================================
  public async login(data: TypeLoginSchema, recaptcha: string) {
    const headers = recaptcha ? { recaptcha } : undefined

    const response = await axiosClient({
      url: API_URL.auth('login'),
      method: 'POST',
      data: data,
      headers,
    })

    return response
  }
  //================================================================
  public async oauthByProvider(provider: 'google' | 'yandex') {
    const response = await axiosClient({
      url: `auth/oauth/connect/${provider}`,
      method: 'GET',
    })

    return response
  }

  //=================================================
  async logout() {
    const response = await axiosClient<boolean>({
      url: API_URL.auth('logout'),
      method: 'POST',
    })

    return response
  }
}

export const authService = new AuthService()
