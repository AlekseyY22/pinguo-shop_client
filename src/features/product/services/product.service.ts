import { axiosClient } from '@/shared/api/api.interceptors'
import {
  IFilterParams,
  IProduct,
  IProductInput,
  IProductResponse,
  IProductWithVariant,
} from '../types/product.interface'
import { API_URL } from '@/shared/config/api.config'
import { IVariant } from '@/features/variant/types/variant.interface'

class ProductService {
  //Получение всех товаров================================
  async getAll(searchTerm?: string | null, page?: number, perPage?: number) {
    const { data } = await axiosClient<IProductResponse>({
      url: API_URL.products(),
      method: 'GET',
      params: {
        searchTerm: searchTerm || undefined,
        page: page ?? undefined,
        perPage: perPage ?? undefined,
      },
    })

    return data || null
  }

  //Получение товара по id===============================
  async getById(productId: string) {
    const { data } = await axiosClient<IProduct>({
      url: API_URL.products(`by-id/${productId}`),
      method: 'GET',
    })
    return data
  }

  //Получение товаров по подкатегории========================
  async getBySubcategory(
    subcategoryId: string,
    page: number = 1,
    perPage: number = 12,
    filters?: IFilterParams,
  ) {
    const attributes = filters?.attributes
      ? Object.entries(filters.attributes)
          .filter(([, values]) => Array.isArray(values) && values.length > 0)
          .map(([key, values]) => `${key}:${values.join(',')}`)
          .join(';')
      : undefined
    const { data } = await axiosClient<IProductResponse>({
      url: API_URL.products(`by-subcategory/${subcategoryId}`),
      method: 'GET',
      params: {
        page,
        perPage,
        attributes: attributes || undefined,
      },
    })
    return data
  }

  //Получение популярных товаров====================
  async getMostPopular() {
    const { data } = await axiosClient<IProductWithVariant[]>({
      url: API_URL.products('most-popular'),
      method: 'GET',
    })
    return data
  }

  //Получение избранных товаров===========================
  async getFavorites() {
    const { data } = await axiosClient<IProductWithVariant[]>({
      url: API_URL.products('favorites'),
      method: 'GET',
    })
    return data
  }

  //Получение похожих товаров=============================
  async getSimilar(variantId: string) {
    const { data } = await axiosClient<IProductWithVariant[]>({
      url: API_URL.products(`similar/${variantId}`),
      method: 'GET',
    })
    return data
  }

  //Создание товара========================================
  async create(data: IProductInput) {
    const { data: createdProduct } = await axiosClient<IProduct>({
      url: API_URL.products(),
      method: 'POST',
      data,
    })
    return createdProduct
  }

  //Обновление товара======================================
  async update(productId: string, data: IProductInput) {
    const { data: updatedProduct } = await axiosClient<IProduct>({
      url: API_URL.products(`${productId}`),
      method: 'PUT',
      data,
    })
    return updatedProduct
  }

  //==================================================
  async delete(productId: string) {
    const { data: deletedProduct } = await axiosClient<IProduct>({
      url: API_URL.products(`${productId}`),
      method: 'DELETE',
    })
    return deletedProduct
  }
}

export const productService = new ProductService()
