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

export interface IPromotionColumn {
  id: string
  createdAt: string
  title: string
  date: string
}

const features = tableFeatures({
  rowSortingFeature,
})

const PromotionActionCell = ({ id }: { id: string }) => {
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
            onClick={() => router.push(ADMIN_URL.promotionEdit(id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IPromotionColumn>()

export const promotionColumns = [
  columnHelper.accessor('title', {
    header: ({ column }) => <SortableHeader column={column} title='Название' />,
  }),
  columnHelper.accessor('date', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата окончания' />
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
    cell: ({ row }) => <PromotionActionCell id={row.original.id} />,
  }),
]
