'use client'

import {
  tableFeatures,
  createColumnHelper,
  rowSortingFeature,
} from '@tanstack/react-table'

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
import { Layers, MoreHorizontal, Pencil } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { SortableHeader } from '@/shared/components/data-table/sortable-header'

export interface IProductColumn {
  id: string
  title: string
  subcategory: string
  createdAt: string
}

const features = tableFeatures({
  rowSortingFeature,
})

const ProductActionsCell = ({ id }: { id: string }) => {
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
          <DropdownMenuItem onClick={() => router.push(ADMIN_URL.variants(id))}>
            <Layers className='mr-2 h-4 w-4' /> Варианты
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push(ADMIN_URL.productEdit(id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IProductColumn>()

export const productColumns = [
  columnHelper.accessor('title', {
    header: ({ column }) => <SortableHeader column={column} title='Название' />,
  }),

  columnHelper.accessor('subcategory', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Подкатегория' />
    ),
  }),
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <ProductActionsCell id={row.original.id} />,
  }),
]
