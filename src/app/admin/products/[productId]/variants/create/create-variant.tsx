'use client'

import { useGetAttributes } from '@/features/attribute/hooks'
import { VariantForm } from '@/features/variant/components/variant-form'

export function CreateVariant() {
  const { attributes } = useGetAttributes()

  return <VariantForm attributes={attributes || []} />
}
