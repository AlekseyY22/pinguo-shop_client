import {
  Column,
  RowData,
  rowSortingFeature,
  TableFeatures,
} from '@tanstack/react-table'
import { Button } from '../ui'
import { ArrowUpDown } from 'lucide-react'

type SortingFeatures = TableFeatures &
  Required<Pick<TableFeatures, 'rowSortingFeature'>>

interface SortableHeaderProps<
  TFeatures extends SortingFeatures,
  TData extends RowData,
  TValue = unknown,
> {
  column: Column<TFeatures, TData, TValue>
  title: string
}

export function SortableHeader<
  TFeatures extends SortingFeatures,
  TData extends RowData,
  TValue = unknown,
>({ column, title }: SortableHeaderProps<TFeatures, TData, TValue>) {
  const sortableColumn = column as unknown as Column<
    { rowSortingFeature: typeof rowSortingFeature },
    TData,
    TValue
  >

  return (
    <Button
      variant='ghost'
      onClick={() =>
        sortableColumn.toggleSorting(sortableColumn.getIsSorted() === 'asc')
      }
    >
      {title}
      <ArrowUpDown className='ml-2 size-4' />
    </Button>
  )
}
