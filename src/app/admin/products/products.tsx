'use client'

import {
  IProductColumn,
  productColumns,
} from '@/features/product/components/product-columns'
import { useGetAdminProducts } from '@/features/product/hooks/use-get-admin-products'
import { DataTable, DataTableLoading } from '@/shared/components/data-table'
import { Heading } from '@/shared/components/heading'
import { buttonVariants } from '@/shared/components/ui'
import { ADMIN_URL } from '@/shared/config/url.config'
import { formatDate } from '@/shared/lib/format-date'
import { cn } from '@/shared/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export function Products() {
  const { products, isLoading, meta, page, setPage, perPage, setPerPage } =
    useGetAdminProducts()

  const formattedProducts: IProductColumn[] = products
    ? products.map((product) => ({
        id: product.id,
        title: product.title,
        subcategory: product.subcategory.title,
        createdAt: formatDate(product.createdAt),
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
              title={`Товары (${products?.length})`}
              description='Все товары магазина'
            />
            <div className='buttons'>
              <Link
                href={ADMIN_URL.productCreate()}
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
              columns={productColumns}
              data={formattedProducts}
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
