'use client'

import { attributeColumns } from '@/features/attribute/components/attribute-columns'
import { useGetAdminAttributes } from '@/features/attribute/hooks'
import { IAttribute } from '@/features/attribute/types/attribute.interface'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { buttonVariants } from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export function Attributes() {
  const { attributes, isLoading, meta, page, setPage, perPage, setPerPage } =
    useGetAdminAttributes()

  const formattedAttributes: IAttribute[] = attributes
    ? attributes.map((attribute) => ({
        id: attribute.id,
        createdAt: formatDate(attribute.createdAt),
        name: attribute.name,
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
              title={`Характеристики (${attributes?.length})`}
              description='Все характеристики товара'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.attributeCreate()}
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
              columns={attributeColumns}
              data={formattedAttributes}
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
