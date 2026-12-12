'use client'

import { useQuery } from '@tanstack/react-query'
import { advertisementService } from '../services/advertisement.service'

export const useGetAdvertisements = () => {
  const { data: advertisements, isLoading } = useQuery({
    queryKey: ['all_advertisements'],
    queryFn: () => advertisementService.getAll(),
    select: (data) => data?.advertisements || [],
  })

  return {
    advertisements,
    isLoading,
  }
}
