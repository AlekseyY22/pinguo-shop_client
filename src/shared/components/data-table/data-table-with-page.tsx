'use no memo'
'use client'

import {
  columnFilteringFeature,
  PaginationState,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  coreFeatures,
  useTable,
  ColumnFiltersState,
  flexRender,
  columnVisibilityFeature,
  createFilteredRowModel,
  createSortedRowModel,
  filterFn_includesString,
  sortFn_alphanumeric,
  sortFn_text,
  SortingState,
} from '@tanstack/react-table'
import React from 'react'
import {
  Button,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui'

export const sharedTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  // Модели строк для обработки данных на клиенте
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),

  filterFns: {
    includesString: filterFn_includesString,
  },

  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
  },
})

interface DataTableProps<TData extends Record<string, any>> {
  // Изменили тип колонок, чтобы он строго соответствовал фичам v9
  columns: any[]
  data: TData[]
  filterKey: string

  // Пропсы для управления серверной пагинацией
  rowCount: number
  pageCount: number
  paginationState: PaginationState
  onPageChange: (pageIndex: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export function DataTable<TData extends Record<string, any>>({
  columns,
  data,
  filterKey,
  rowCount,
  pageCount,
  paginationState,
  onPageChange,
  onPageSizeChange,
}: DataTableProps<TData>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  )
  const [sorting, setSorting] = React.useState<SortingState>([])

  // 2. Инициализируем таблицу через v9 useTable
  const table = useTable({
    features: sharedTableFeatures, // Передаем зарегистрированные фичи
    data,
    columns,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,

    // Серверная пагинация
    manualPagination: true,
    rowCount,
    pageCount,

    state: {
      columnFilters,
      sorting,
      pagination: paginationState,
    },

    onPaginationChange: (updater) => {
      if (typeof updater === 'function') {
        const nextState = updater(paginationState)
        if (nextState.pageIndex !== paginationState.pageIndex) {
          onPageChange(nextState.pageIndex)
        }
        if (nextState.pageSize !== paginationState.pageSize) {
          onPageSizeChange(nextState.pageSize)
        }
      }
    },
  })

  const rows = table.getRowModel().rows

  return (
    <div>
      {/* Фильтрация */}
      <div className='flex items-center py-4'>
        <Input
          placeholder='Поиск...'
          value={(table.getColumn(filterKey)?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn(filterKey)?.setFilterValue(event.target.value)
          }
          className='max-w-sm'
        />
      </div>

      {/* Таблица */}
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className={
                      header.column.getCanSort()
                        ? 'cursor-pointer select-none'
                        : ''
                    }
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {/* В v9 строки берутся напрямую из table.getRows() вместо table.getRowModel().rows */}
            {/* {table.getCoreRowModel().rows?.length ? (
              table.getCoreRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  Нет результатов.
                </TableCell>
              </TableRow>
            )} */}
            {rows?.length ? (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  Нет результатов.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Панель пагинации */}
      <div className='flex items-center justify-end space-x-2 py-4'>
        <div className='text-sm text-muted-foreground mr-4'>
          Страница {paginationState.pageIndex + 1} из {pageCount || 1}
        </div>
        <Button
          variant='outline'
          size='sm'
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Назад
        </Button>
        <Button
          variant='outline'
          size='sm'
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Вперед
        </Button>
      </div>
    </div>
  )
}
