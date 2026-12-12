'use client'

import { IVariantProperty } from '@/features/variant-property/types/variant-property.interface'
import { SortableHeader } from '@/shared/components/data-table/sortable-header'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import {
  createColumnHelper,
  rowSortingFeature,
  tableFeatures,
} from '@tanstack/react-table'
import { MoreHorizontal, Pencil } from 'lucide-react'
import { useRouter } from 'next/navigation'

export interface IVariantColumn {
  id: string
  createdAt: string
  price: string
  sku: string
  stock: number
  discount: number
  properties: IVariantProperty[]
}

const features = tableFeatures({
  rowSortingFeature,
})

const VariantActionsCell = ({
  productId,
  id,
}: {
  productId: string
  id: string
}) => {
  const router = useRouter()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant='ghost' className='size-8 p-0'>
            <MoreHorizontal className='size-4' />
          </Button>
        }
      />
      <DropdownMenuContent align='end'>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Действия</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => router.push(ADMIN_URL.variantEdit(productId, id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IVariantColumn>()

export const variantColumns = (productId: string) => [
  columnHelper.accessor('sku', {
    header: ({ column }) => <SortableHeader column={column} title='Код' />,
  }),
  columnHelper.accessor('stock', {
    header: ({ column }) => <SortableHeader column={column} title='Наличие' />,
  }),
  columnHelper.accessor('price', {
    header: ({ column }) => <SortableHeader column={column} title='Цена' />,
  }),
  columnHelper.accessor('discount', {
    header: ({ column }) => <SortableHeader column={column} title='Скидка' />,
  }),
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => (
      <VariantActionsCell productId={productId} id={row.original.id} />
    ),
  }),
]
