'use client'

import {
  ISubcategoryColumn,
  subcategoryColumns,
} from '@/features/subcategory/components/subcategory-columns'
import { useGetAdminSubcategories } from '@/features/subcategory/hooks'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { buttonVariants } from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export function Subcategories() {
  const { subcategories, meta, isLoading, page, setPage, perPage, setPerPage } =
    useGetAdminSubcategories()

  const formattedSubcategories: ISubcategoryColumn[] = subcategories
    ? subcategories.map((subcategory) => ({
        id: subcategory.id,
        createdAt: formatDate(subcategory.createdAt),
        title: subcategory.title,
        description: subcategory.description,
        category: subcategory.category.title,
        image: subcategory.image,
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
              title={`Подкатегории (${subcategories?.length})`}
              description='Все подкатегории магазина'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.subcategoryCreate()}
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
              columns={subcategoryColumns}
              data={formattedSubcategories}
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
