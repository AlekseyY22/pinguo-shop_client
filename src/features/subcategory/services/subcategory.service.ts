import { axiosClient } from '@/shared/api/api.interceptors'
import { ISubcategory, ISubcategoryInput } from '../types/subcategory.interface'
import { API_URL } from '@/shared/config/api.config'

interface ISubcategoryResponse {
  subcategories: ISubcategory[]
  meta: {
    totalCount: number
    currentPage: number
    totalPages: number
    hasMore: boolean
  }
}

class SubcategoryService {
  //===============================================
  async getAll(categoryId?: string, page?: number, perPage?: number) {
    const { data } = await axiosClient<ISubcategoryResponse>({
      url: API_URL.subcategories(),
      method: 'GET',
      params: { categoryId: categoryId || undefined, page, perPage },
    })
    return data
  }

  //===============================================
  async getById(subcategoryId: string) {
    const { data } = await axiosClient<ISubcategory>({
      url: API_URL.subcategories(`by-id/${subcategoryId}`),
      method: 'GET',
    })
    return data
  }

  //===============================================
  async create(data: ISubcategoryInput) {
    const { data: createdSubcategory } = await axiosClient({
      url: API_URL.subcategories(),
      method: 'POST',
      data,
    })
    return createdSubcategory
  }

  //===============================================
  async update(subcategoryId: string, data: ISubcategoryInput) {
    const { data: updatedSubcategory } = await axiosClient({
      url: API_URL.subcategories(`${subcategoryId}`),
      method: 'PUT',
      data,
    })
    return updatedSubcategory
  }

  //===============================================
  async delete(subcategoryId: string) {
    const { data: deletedSubcategory } = await axiosClient({
      url: API_URL.subcategories(`${subcategoryId}`),
      method: 'DELETE',
    })
    return deletedSubcategory
  }
}

export const subcategoryService = new SubcategoryService()
