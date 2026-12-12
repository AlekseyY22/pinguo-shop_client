import { axiosClient } from '@/shared/api/api.interceptors'
import {
  IMainStatistics,
  IMiddleStatistics,
} from '../types/statistics.interface'
import { API_URL } from '@/shared/config/api.config'

class StatisticsService {
  async getMain() {
    const { data } = await axiosClient<IMainStatistics[]>({
      url: API_URL.statistics(`main`),
      method: 'GET',
    })

    return data
  }

  async getMiddle() {
    const { data } = await axiosClient<IMiddleStatistics>({
      url: API_URL.statistics(`middle`),
      method: 'GET',
    })

    return data
  }
}

export const statisticsService = new StatisticsService()
