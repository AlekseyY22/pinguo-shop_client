'use client'

import { useQuery } from '@tanstack/react-query'
import { attributeService } from '../services/attribute.service'

export const useGetAttributes = () => {
  const { data: attributes, isLoading } = useQuery({
    queryKey: ['all_attributes'],
    queryFn: () => attributeService.getAll(),
    select: (data) => data?.attributes || [],
  })

  return {
    attributes,
    isLoading,
  }
}
