'use client'

import Image from 'next/image'

import { useGetAdvertisements } from '@/features/advertisement/hooks'
import { useGetPromotions } from '@/features/promotion/hooks'
import { IPromotion } from '@/features/promotion/types/promotion.interface'
import Link from 'next/link'

export function Promotions() {
  const { promotions, isLoading } = useGetPromotions()

  if (!isLoading && promotions?.length === 0) return null

  return (
    <div className='w-full mx-auto px-4 mb-20'>
      <h2 className='text-[26px] md:text-[36px] text-orange-300 font-bold md:leading-10.75 mb-6'>
        Рекламные акции
      </h2>
      <div className='flex flex-col md:flex-row md:justify-between gap-x-2 items-center gap-y-6'>
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className='w-full aspect-8/3 bg-gray-100 rounded-[5px] animate-pulse border border-gray-200/50'
              />
            ))
          : promotions?.map((promotion: IPromotion) => (
              <Link
                key={promotion.id}
                href={`/promotions/${promotion.id}`}
                className='relative w-full aspect-8/3 rounded-[5px] overflow-hidden shadow-sm group cursor-pointer shrink'
              >
                {/* Изображение баннера */}
                <div className='relative w-full h-full'>
                  <Image
                    src={promotion.image}
                    alt={`${promotion.title} - ${promotion.date}`}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px'
                    className='object-cover transition-transform duration-500 group-hover:scale-103'
                  />
                  {/* Эффект легкого затемнения для читаемости текста */}
                  <div className='absolute inset-0 bg-black/20 transition group-hover:bg-black/0 duration-500' />
                </div>

                {/* Абсолютно позиционированный текст по вашему CSS */}
                {promotion.title && (
                  <div className='absolute inset-0 flex items-center justify-center p-2'>
                    <div className='flex flex-col items-center gap-y-2'>
                      <div className='w-full max-w-70 font-semibold italic text-[22px] lg:text-[24px] leading-6 text-amber-100 text-center select-none'>
                        {promotion.title}
                      </div>
                      <p className='text-sm bg-red-900/70 backdrop-blur-[2px] rounded py-0.5 px-2 w-fit wrap-break-word'>
                        {promotion.date}
                      </p>
                    </div>
                  </div>
                )}
              </Link>
            ))}
      </div>
    </div>
  )
}
