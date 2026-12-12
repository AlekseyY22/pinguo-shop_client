'use client'

import { advertisementColumns } from '@/features/advertisement/components'
import { useGetAdminAdvertisements } from '@/features/advertisement/hooks/use-get-admin-advertisements'
import { IAdvertisement } from '@/features/advertisement/types/advertisement.interface'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { buttonVariants } from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export function Advertisements() {
  const {
    advertisements,
    meta,
    isLoading,
    page,
    setPage,
    perPage,
    setPerPage,
  } = useGetAdminAdvertisements()

  const formattedAdvertisements: IAdvertisement[] = advertisements
    ? advertisements.map((advertisement) => ({
        id: advertisement.id,
        createdAt: formatDate(advertisement.createdAt),
        title: advertisement.title,
        image: advertisement.image,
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
              title={`Реклама (${advertisements?.length})`}
              description='Вся реклама магазина'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.advertisementCreate()}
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
              columns={advertisementColumns}
              data={formattedAdvertisements}
              filterKey='title'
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
