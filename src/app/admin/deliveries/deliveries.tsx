'use client'

import { deliveryColumns } from '@/features/delivery/components/delivery-columns'
import { useGetAdminDeliveries } from '@/features/delivery/hooks'
import { IDelivery } from '@/features/delivery/types/delivery.interface'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { Button, buttonVariants } from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export function Deliveries() {
  const { deliveries, meta, isLoading, page, perPage, setPage, setPerPage } =
    useGetAdminDeliveries()

  const formattedDeliveries: IDelivery[] = deliveries
    ? deliveries.map((delivery) => ({
        id: delivery.id,
        name: delivery.name,
        code: delivery.code,
        description: delivery.description,
        createdAt: formatDate(delivery.createdAt),
        isEnabled: delivery.isEnabled,
      }))
    : []

  return (
    <div className='p-6'>
      {isLoading ? (
        <DataTableLoading />
      ) : (
        <>
          <div className='flex items-center justify-between'>
            <Heading
              title={`Методы доставки (${deliveries?.length})`}
              description='Все методы доставки магазина'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.deliveryCreate()}
                className={cn(
                  buttonVariants({ variant: 'default' }),
                  'group transition-all duration-300 hover:shadow-md active:scale-95',
                )}
              >
                <Plus className='transition-transform duration-300 group-hover:rotate-90' />
                Создать
              </Link>
            </div>
          </div>
          <div className='mt-3'>
            <DataTable
              columns={deliveryColumns}
              data={formattedDeliveries}
              filterKey='name'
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
