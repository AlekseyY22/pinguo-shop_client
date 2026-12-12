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
import { MoreHorizontal, Pencil } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { SortableHeader } from '@/shared/components/data-table/sortable-header'

export interface IAttributeColumn {
  id: string
  createdAt: string
  name: string
}

const features = tableFeatures({
  rowSortingFeature,
})

const AttributeActionCell = ({ id }: { id: string }) => {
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
            onClick={() => router.push(ADMIN_URL.attributeEdit(id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const columnHelper = createColumnHelper<typeof features, IAttributeColumn>()

export const attributeColumns = [
  columnHelper.accessor('name', {
    header: ({ column }) => <SortableHeader column={column} title='Название' />,
  }),
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <AttributeActionCell id={row.original.id} />,
  }),
]
