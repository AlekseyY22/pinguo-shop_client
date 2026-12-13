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
import { OrderStatus, STATUS_TRANSLATIONS } from '../types/order.interface'

export interface IOrderColumn {
  id: string
  createdAt: string
  username: string | null
  status: string
  total: string
}

const features = tableFeatures({
  rowSortingFeature,
})

const OrderActionCell = ({ id }: { id: string }) => {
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
            onClick={() => router.push(ADMIN_URL.orderInfo(id))}
          >
            <Pencil className='size-4 mr-2' />
            Подробнее
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IOrderColumn>()

export const orderAdminColumns = [
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.accessor('username', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Имя пользователя' />
    ),
  }),
  columnHelper.accessor('status', {
    header: ({ column }) => <SortableHeader column={column} title='Статус' />,
    cell: ({ row }) => {
      const status = row.getValue('status') as OrderStatus
      const statusConfig = STATUS_TRANSLATIONS[status]
      if (!statusConfig) {
        return <span>{status}</span> // Запасной вариант
      }
      return (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusConfig.color}`}
        >
          {statusConfig.text}
        </span>
      )
    },
  }),
  columnHelper.accessor('total', {
    header: ({ column }) => <SortableHeader column={column} title='Сумма' />,
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <OrderActionCell id={row.original.id} />,
  }),
]
