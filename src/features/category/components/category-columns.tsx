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
import { MoreHorizontal, Pencil } from 'lucide-react'
import { ADMIN_URL } from '@/shared/config/url.config'
import { useRouter } from 'next/navigation'
import { SortableHeader } from '@/shared/components/data-table/sortable-header'

export interface ICategoryColumn {
  id: string
  createdAt: string
  title: string
  description: string
  actions: string
}

// Конфигурируем для v9
// Инициализируем стандартные фичи (сортировка, пагинация и т.д.)
const features = tableFeatures({
  rowSortingFeature, // Теперь TypeScript знает, что колонки поддерживают сортировку!
})

const CategoryActionsCell = ({ id }: { id: string }) => {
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
            onClick={() => router.push(ADMIN_URL.categoryEdit(id))}
          >
            <Pencil className='size-4 mr-2' />
            Изменить
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Создаем хелпер, жестко привязанный к интерфейсу данных
const columnHelper = createColumnHelper<typeof features, ICategoryColumn>()

export const categoryColumns = [
  columnHelper.accessor('title', {
    header: ({ column }) => <SortableHeader column={column} title='Название' />,
  }),
  columnHelper.accessor('description', {
    header: ({ column }) => <SortableHeader column={column} title='Описание' />,
  }),
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <CategoryActionsCell id={row.original.id} />,
  }),
]
