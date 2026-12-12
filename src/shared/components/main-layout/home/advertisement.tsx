'use client'

import Image from 'next/image'

import { useGetAdvertisements } from '@/features/advertisement/hooks'

export function Advertisement() {
  const { advertisements, isLoading } = useGetAdvertisements()

  if (!isLoading && advertisements?.length === 0) return null

  return (
    <div className='w-full mx-auto px-4 mb-10'>
      <div className='flex flex-col md:flex-row md:justify-between gap-x-2 items-center gap-y-6'>
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className='w-full aspect-8/3 bg-gray-100 rounded-[5px] animate-pulse border border-gray-200/50'
              />
            ))
          : advertisements?.map((item) => (
              <div
                key={item.id}
                className='relative w-full aspect-8/3 rounded-[5px] overflow-hidden shadow-sm group cursor-pointer shrink'
              >
                {/* Изображение баннера */}
                <div className='relative w-full h-full'>
                  <Image
                    src={item.image}
                    alt={item.title || 'Рекламный баннер'}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px'
                    className='object-cover transition-transform duration-500 group-hover:scale-103'
                  />
                  {/* Эффект легкого затемнения для читаемости текста */}
                  <div className='absolute inset-0 bg-black/20 transition group-hover:bg-black/0 duration-500' />
                </div>

                {/* Абсолютно позиционированный текст по вашему CSS */}
                {item.title && (
                  <div className='absolute inset-0 flex items-center justify-center p-2'>
                    <div className='w-full max-w-70 font-semibold italic text-[22px] lg:text-[24px] leading-6 text-gray-600 text-center select-none'>
                      {item.title}
                    </div>
                  </div>
                )}
              </div>
            ))}
      </div>
    </div>
  )
}
