'use client'

import { useGetAdminCategories } from '@/features/category/hooks/use-get-admin-categories'
import { ICategory } from '@/features/category/types/category.interface'
import { formatDate } from '@/shared/lib/format-date'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import Link from 'next/link'
import { buttonVariants } from '@/shared/components/ui'
import { Plus } from 'lucide-react'
import { categoryColumns } from '@/features/category/components/category-columns'
import { ADMIN_URL } from '@/shared/config/url.config'
import { cn } from '@/shared/lib/utils'

export function Categories() {
  const { categories, meta, isLoading, page, setPage, perPage, setPerPage } =
    useGetAdminCategories()

  const formattedCategories: ICategory[] = categories
    ? categories.map((category) => ({
        id: category.id,
        createdAt: formatDate(category.createdAt),
        title: category.title,
        description: category.description,
        image: category.image,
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
              title={`Категории (${categories?.length})`}
              description='Все категории магазина'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.categoryCreate()}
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
              columns={categoryColumns}
              data={formattedCategories}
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
