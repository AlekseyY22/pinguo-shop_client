import { axiosClient } from '@/shared/api/api.interceptors'
import {
  IFullOrderResponse,
  IOrderResponse,
  IPaymentResponse,
  TypeOrderRequestData,
} from '../types/order.interface'
import { API_URL } from '@/shared/config/api.config'

export interface IPaginationParams {
  page?: number
  perPage?: number
}

class OrderService {
  //Все заказы — только для админа========================
  async getAll(params: IPaginationParams = {}) {
    const { data } = await axiosClient<IOrderResponse>({
      url: API_URL.orders(),
      method: 'GET',
      params,
    })
    return data
  }

  //Заказы текущего пользователя========================
  async getMyOrders(params: IPaginationParams = {}) {
    const { data } = await axiosClient<IOrderResponse>({
      url: API_URL.orders('my-orders'),
      method: 'GET',
      params,
    })
    return data
  }

  //===============================================
  async getById(orderId: string) {
    const { data } = await axiosClient<IFullOrderResponse>({
      url: API_URL.orders(`by-id/${orderId}`),
      method: 'GET',
    })
    return data
  }

  //===============================================
  async updateStatusManual(orderId: string, status: string) {
    const { data } = await axiosClient<IFullOrderResponse>({
      url: API_URL.orders(`${orderId}/status`),
      method: 'PATCH',
      data: { status },
    })
    return data
  }

  //Создание платежа====================================
  async checkout(data: TypeOrderRequestData) {
    return axiosClient<IPaymentResponse>({
      url: API_URL.orders('place'),
      method: 'POST',
      data,
    })
  }
}

export const orderService = new OrderService()
