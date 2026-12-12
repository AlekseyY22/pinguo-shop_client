import { useQuery } from '@tanstack/react-query'
import { statisticsService } from '../services/statistics.service'
import { useMemo } from 'react'

export const useGetStatistics = () => {
  const { data: main } = useQuery({
    queryKey: ['main_statistics'],
    queryFn: () => statisticsService.getMain(),
  })

  const { data: middle } = useQuery({
    queryKey: ['middle_statistics'],
    queryFn: () => statisticsService.getMiddle(),
  })

  return useMemo(() => ({ main, middle }), [main, middle])
}
