'use client'

import {
  IOrderColumn,
  orderAdminColumns,
} from '@/features/order/components/order-admin-columns'
import { useGetAllOrders } from '@/features/order/hooks'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { formatDate } from '@/shared/lib/format-date'
import { formatPrice } from '@/shared/lib/format-price'
import { useMemo } from 'react'

export function Orders() {
  const { orders, meta, isLoading, page, setPage, perPage, setPerPage } =
    useGetAllOrders()

  const formattedOrders: IOrderColumn[] = useMemo(() => {
    return orders.map((order) => ({
      id: order.id,
      createdAt: formatDate(order.createdAt),
      username: order.user?.displayName || order.firstName || null,
      status: order.status,
      total: formatPrice(Number(order.total)),
    }))
  }, [orders])

  return (
    <div className='p-6'>
      {isLoading ? (
        <DataTableLoading />
      ) : (
        <>
          <div className='flex items-center justify-between'>
            <Heading
              title={`Заказы (${meta.totalCount})`}
              description='Все заказы магазина'
            />
          </div>
          <div className='mt-3'>
            <DataTable
              columns={orderAdminColumns}
              data={formattedOrders}
              filterKey='createdAt'
              rowCount={meta.totalCount}
              pageCount={meta.totalPages}
              paginationState={{
                pageIndex: page - 1,
                pageSize: perPage,
              }}
              onPageChange={(newPage) => setPage(newPage + 1)}
              onPageSizeChange={(newSize) => setPerPage(newSize)}
            />
          </div>
        </>
      )}
    </div>
  )
}
