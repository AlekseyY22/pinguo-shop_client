'use client'

import { useGetCategories } from '@/features/category/hooks/use-get-categories'
import { ICategory } from '@/features/category/types/category.interface'
import Image from 'next/image'
import Link from 'next/link'

interface CategoriesCatalogProps {
  title: string
  limit?: number
}

export function CategoriesCatalog({ title, limit }: CategoriesCatalogProps) {
  const { categories, isLoading } = useGetCategories(
    limit ? { page: 1, perPage: limit } : undefined,
  )

  if (isLoading) {
    return (
      <div className='mb-18 w-full animate-pulse'>
        <div className='mx-auto px-4'>
          <div className='h-10 w-64 bg-neutral-200 rounded-md mb-6' />
          {/* Сетка скелетонов одинакового размера */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className='w-full h-30 sm:h-40 bg-neutral-200 rounded-lg'
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!categories || categories.length === 0) return null

  return (
    <div className='mb-18 w-full'>
      <div className='mx-auto px-4'>
        <h2 className='text-[26px] md:text-[36px] text-orange-300 font-bold md:leading-10.75 mb-6'>
          {title}
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
          {categories.map((category: ICategory) => {
            // Разделяем имя по " / ", если нужно переносить строки
            const titleLines = category.title
              ? category.title.split('/')
              : ['Без названия']

            return (
              <Link
                key={category.id}
                href={`/category/${category.id}`}
                className='relative block w-full h-40 group overflow-hidden rounded-lg bg-neutral-300 transition-all duration-300 hover:shadow-md border-2'
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  loading='eager'
                  sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                  className='object-contain transition-transform duration-300 group-hover:scale-110'
                />

                {/* Градиентное затемнение, чтобы черный/белый текст лучше читался на любых картинках */}
                <div className='absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-transparent z-0' />

                <div className='absolute bottom-0 left-0 right-0 text-center p-[5px_15px] text-[20px] font-semibold italic leading-5 text-mist-800 z-10'>
                  {titleLines.map((line: string, lineIdx: number) => (
                    <p key={lineIdx}>{line}</p>
                  ))}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
