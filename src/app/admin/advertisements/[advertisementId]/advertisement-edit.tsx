'use client'

import { AdvertisementForm } from '@/features/advertisement/components'
import { advertisementService } from '@/features/advertisement/services/advertisement.service'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function AdvertisementEdit() {
  const params = useParams<{ advertisementId: string }>()

  const { data } = useQuery({
    queryKey: ['get advertisement', params.advertisementId],
    queryFn: () => advertisementService.getById(params.advertisementId!),
    enabled: !!params.advertisementId,
  })

  return <AdvertisementForm advertisement={data} />
}
