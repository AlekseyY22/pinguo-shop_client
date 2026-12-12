'use client'

import { ISubcategory } from '@/features/subcategory/types/subcategory.interface'
import Image from 'next/image'
import Link from 'next/link'

interface ISubcategoryCatalog {
  subcategories: ISubcategory[]
  isLoading: boolean
  title?: string
}

export function SubcategoriesCatalog({
  subcategories,
  isLoading,
  title,
}: ISubcategoryCatalog) {
  if (isLoading) {
    return (
      <div className='mb-18 w-full animate-pulse'>
        <div className='mx-auto px-4'>
          <div className='h-10 w-64 bg-neutral-200 rounded-md mb-6' />
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className='flex flex-col rounded-xl border border-neutral-200 bg-white overflow-hidden'
              >
                <div className='w-full h-44 bg-neutral-200' />
                <div className='p-4 space-y-2'>
                  <div className='h-5 w-3/4 bg-neutral-200 rounded mx-auto' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!subcategories || subcategories.length === 0) {
    return (
      <div className='mb-18 w-full mx-auto px-4'>
        {title && (
          <h2 className='text-[26px] md:text-[36px] text-orange-300 font-bold md:leading-10.75 mb-6'>
            {title}
          </h2>
        )}
        <p className='text-neutral-500 text-lg'>
          В этой категории пока нет товаров.
        </p>
      </div>
    )
  }

  return (
    <div className='mb-18 w-full'>
      <div className='mx-auto px-4'>
        {title && (
          <h2 className='text-[26px] md:text-[36px] text-orange-300 font-bold md:leading-10.75 mb-6'>
            {title}
          </h2>
        )}

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
          {subcategories.map((subcategory: ISubcategory) => {
            const titleLines = subcategory.title
              ? subcategory.title.split('/')
              : ['Без названия']

            return (
              <Link
                key={subcategory.id}
                href={`/category/subcategory/${subcategory.id}`}
                className='group flex flex-col rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all duration-300 hover:border-orange-300 hover:shadow-lg hover:-translate-y-1'
              >
                {/* Верхний блок с изображением */}
                <div className='relative w-full h-44 bg-neutral-100 bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] bg-size-[14px_14px] flex items-center justify-center overflow-hidden'>
                  {subcategory.image ? (
                    <Image
                      src={subcategory.image}
                      alt={subcategory.title}
                      fill
                      loading='eager'
                      sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                      className='object-contain p-3 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105'
                    />
                  ) : (
                    <span className='text-neutral-400 text-sm'>
                      Нет изображения
                    </span>
                  )}
                </div>

                {/* Нижний блок с текстом */}
                <div className='flex flex-col flex-1 justify-center items-center text-center p-4'>
                  <div className='text-lg font-semibold text-neutral-800 leading-snug transition-colors duration-200 group-hover:text-orange-400'>
                    {titleLines.map((line: string, lineIdx: number) => (
                      <p key={lineIdx}>{line.trim()}</p>
                    ))}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
