'use client'

import { SortableHeader } from '@/shared/components/data-table/sortable-header'
import {
  createColumnHelper,
  rowSortingFeature,
  tableFeatures,
} from '@tanstack/react-table'
import { ReviewRowActions } from './review-actions'

export interface IReviewColumn {
  id: string
  createdAt: string
  rating: string
  username: string
  text: string
  productName: string
}

const features = tableFeatures({
  rowSortingFeature,
})

const columnHelper = createColumnHelper<typeof features, IReviewColumn>()

export const reviewColumns = [
  columnHelper.accessor('createdAt', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Дата создания' />
    ),
  }),
  columnHelper.accessor('productName', {
    header: ({ column }) => <SortableHeader column={column} title='Товар' />,
  }),
  columnHelper.accessor('rating', {
    header: ({ column }) => <SortableHeader column={column} title='Рейтинг' />,
  }),
  columnHelper.accessor('text', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Текст отзыва' />
    ),
  }),
  columnHelper.accessor('username', {
    header: ({ column }) => (
      <SortableHeader column={column} title='Пользователь' />
    ),
  }),
  columnHelper.display({
    id: 'actions',
    header: 'Действия',
    cell: ({ row }) => <ReviewRowActions reviewId={row.original.id} />,
  }),
]
