'use client'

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

export interface IDeliveryColumn {
  id: string
  createdAt: string
  name: string
  code: string
  isEnabled: boolean
}

const features = tableFeatures({
  rowSortingFeature,
})

const DeliveryActionCell = ({ id }: { id: string }) => {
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
            onClick={() => router.push(ADMIN_URL.deliveryEdit(id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IDeliveryColumn>()

export const deliveryColumns = [
  columnHelper.accessor('name', {
    header: ({ column }) => <SortableHeader column={column} title='Название' />,
  }),
  columnHelper.accessor('code', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Уникальный код' />
    ),
  }),
  columnHelper.accessor('isEnabled', {
    header: ({ column }) => <SortableHeader column={column} title='Статус' />,
    cell: ({ row }) => {
      const isEnabled = row.original.isEnabled
      return (
        <div className='flex items-center'>
          {isEnabled ? (
            <span className='inline-flex items-center'>Активен</span>
          ) : (
            <span className='inline-flex items-center'>Отключен</span>
          )}
        </div>
      )
    },
  }),
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <DeliveryActionCell id={row.original.id} />,
  }),
]
