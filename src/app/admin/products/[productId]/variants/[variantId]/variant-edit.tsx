'use client'

import { useGetAttributes } from '@/features/attribute/hooks'
import { VariantForm } from '@/features/variant/components/variant-form'
import { variantService } from '@/features/variant/services/variant.service'
import { DataTableLoading } from '@/shared/components/data-table'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

export function VariantEdit() {
  const params = useParams<{ variantId: string }>()
  const { attributes, isLoading: isLoadingAttributes } = useGetAttributes()

  const { data } = useQuery({
    queryKey: ['get variant', params.variantId],
    queryFn: () => variantService.getById(params.variantId!),
    enabled: !!params.variantId,
  })

  const isDataLoading = !params.variantId || isLoadingAttributes

  if (isDataLoading) {
    return (
      <div className='p-6'>
        <DataTableLoading />
      </div>
    )
  }

  return <VariantForm attributes={attributes || []} variant={data} />
}
