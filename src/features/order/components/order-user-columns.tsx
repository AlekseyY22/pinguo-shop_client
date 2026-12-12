'use client'

import {
  tableFeatures,
  createColumnHelper,
  rowSortingFeature,
} from '@tanstack/react-table'
import { OrderStatus, STATUS_TRANSLATIONS } from '../types/order.interface'
import { SortableHeader } from '@/shared/components/data-table/sortable-header'

export interface IOrderColumn {
  id: string
  createdAt: string
  status: string
  total: string
}

// Конфигурируем для v9
// Инициализируем стандартные фичи (сортировка, пагинация и т.д.)
const features = tableFeatures({
  rowSortingFeature,
})

// Создаем хелпер, жестко привязанный к интерфейсу данных
const columnHelper = createColumnHelper<typeof features, IOrderColumn>()

export const orderUserColumns = [
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.accessor('status', {
    header: ({ column }) => <SortableHeader column={column} title='Статус' />,
    cell: ({ getValue }) => {
      const status = getValue() as OrderStatus
      const statusConfig = STATUS_TRANSLATIONS[status]

      if (!statusConfig) {
        return <span>{status}</span>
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
]
