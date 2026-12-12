import { axiosClient } from '@/shared/api/api.interceptors'
import { IVariant, IVariantInput } from '../types/variant.interface'
import { API_URL } from '@/shared/config/api.config'

interface IVariantResponse {
  variants: IVariant[]
  meta: {
    totalCount: number
    currentPage: number
    totalPages: number
    hasMore: boolean
  }
}

class VariantService {
  // Получение варианта товара по id (нужно для админки)
  async getById(id: string) {
    const { data } = await axiosClient<IVariant>({
      url: API_URL.variants(`by-id/${id}`),
      method: 'GET',
    })
    return data
  }

  // Получение всех вариантов конкретного товара (нужно для админки)
  async getByProductId(productId: string, page?: number, perPage?: number) {
    const { data } = await axiosClient<IVariantResponse>({
      url: API_URL.variants(`product/${productId}`),
      method: 'GET',
      params: { page, perPage },
    })

    return data
  }

  //Создание варианта товара================================
  async create(productId: string, data: IVariantInput) {
    const { data: createdVariant } = await axiosClient<IVariant>({
      url: API_URL.variants(`product/${productId}`),
      method: 'POST',
      data,
    })
    return createdVariant
  }

  //Обновление товара======================================
  async update(variantId: string, data: IVariantInput) {
    const { data: updatedVariant } = await axiosClient<IVariant>({
      url: API_URL.variants(`${variantId}`),
      method: 'PUT',
      data,
    })
    return updatedVariant
  }

  //==================================================
  async delete(variantId: string) {
    const { data: deletedVariant } = await axiosClient<IVariant>({
      url: API_URL.variants(`${variantId}`),
      method: 'DELETE',
    })
    return deletedVariant
  }
}

export const variantService = new VariantService()
