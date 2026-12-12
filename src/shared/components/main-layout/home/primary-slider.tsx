'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PUBLIC_URL } from '@/shared/config/url.config'

const slides = [
  {
    id: 1,
    title: 'ТОВАРЫ ИЗ КИТАЯ ПО ЛУЧШИМ ЦЕНАМ!',
    link: PUBLIC_URL.catalog('/sales'),
    image: '/slider/china-shop.jpg',
  },
  {
    id: 2,
    title: 'КАТАЛОГ МУЖСКОЙ ОДЕЖДЫ',
    link: PUBLIC_URL.catalog('/sales'),
    image: '/slider/china-shop-2.webp',
  },
  {
    id: 3,
    title: 'КАТАЛОГ СПОРТИВНОЙ ОДЕЖДЫ',
    link: PUBLIC_URL.catalog('/sales'),
    image: '/slider/china-shop-3.jpg',
  },
  {
    id: 4,
    title: 'РАДОСТЬ ОТ КАЖДОЙ ПОКУПКИ!',
    link: PUBLIC_URL.catalog(),
    image: '/slider/china-shop-4.jpg',
  },
]

export function PrimarySlider() {
  // Инициализация Embla слайдера с опцией бесконечной прокрутки (loop)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

  // Состояния для пагинации
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  // Обработчики кликов для кнопок навигации
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  // Функция для перехода к конкретному слайду по индексу
  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi],
  )

  // Переключение активного индекса при смене слайда
  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [])

  // Инициализация данных пагинации при готовности слайдера
  useEffect(() => {
    if (!emblaApi) return

    // Функция для первоначальной настройки и обновления при изменении размера окна
    const updateSnaps = () => {
      setScrollSnaps(emblaApi.scrollSnapList())
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    // Вызываем внутри обработчиков событий Embla, чтобы избежать синхронного вызова в теле эффекта
    emblaApi.on('init', updateSnaps)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', updateSnaps)

    // Если API уже готов к моменту подписки, принудительно обновляем в следующем тике
    if (emblaApi.scrollSnapList().length > 0) {
      updateSnaps()
    }

    return () => {
      emblaApi.off('init', updateSnaps)
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', updateSnaps)
    }
  }, [emblaApi, onSelect])

  return (
    <div className='w-full py-6'>
      <div className='mx-auto px-4'>
        <div className='relative w-full'>
          {/* Ограничитель видимости слайдера (Viewport) */}
          <div className='overflow-hidden rounded-2xl' ref={emblaRef}>
            {/* Контейнер для слайдов (Flex-ряд) */}
            <div className='flex'>
              {slides.map((slide) => (
                <div key={slide.id} className='min-w-full relative'>
                  <div className='relative aspect-15/9 sm:aspect-3/1 w-full bg-neutral-900 overflow-hidden flex items-center justify-center'>
                    {/* Фоновое изображение слайда */}
                    <div className='absolute inset-0 w-full h-full z-0'>
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        loading='eager'
                        priority={slide.id === 1} // Первая картинка загружается мгновенно
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px'
                        className='object-cover object-center opacity-85 transition-transform duration-700'
                      />
                    </div>

                    {/* Контент поверх изображения */}
                    <div className='relative z-10 max-w-sm md:max-w-2xl px-8 md:px-16 flex flex-col gap-2 sm:gap-4 text-center items-center'>
                      <h2 className='text-sm sm:text-3xl md:text-4xl text-orange-300 font-black italic md:tracking-wide leading-tight uppercase drop-shadow-md [text-shadow:2px_2px_4px_rgba(9,9,11,0.9)]'>
                        {slide.title}
                      </h2>
                      <Link
                        href={slide.link}
                        className='inline-flex w-fit bg-orange-300 hover:bg-neutral-400 text-zinc-200 font-semibold px-2 py-1 sm:px-4 sm:py-2 rounded-lg shadow-sm transition-colors duration-400 text-sm md:text-base text-center'
                      >
                        Подробнее
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Кнопки управления (Стрелки) */}
          <div className='absolute inset-y-0 left-0 right-0 px-4 md:px-5 flex items-center justify-between pointer-events-none z-20'>
            <button
              onClick={scrollPrev}
              className='pointer-events-auto hidden md:w-8 md:h-8 rounded-full bg-white/80 hover:bg-white shadow-md sm:flex items-center justify-center cursor-pointer text-neutral-800 transition-all hover:scale-105 active:scale-95'
              aria-label='Предыдущий слайд'
            >
              <ChevronLeft className='w-5 h-5 md:w-6 md:h-6' />
            </button>

            <button
              onClick={scrollNext}
              className='pointer-events-auto hidden md:w-8 md:h-8 rounded-full bg-white/80 hover:bg-white shadow-md sm:flex items-center justify-center cursor-pointer text-neutral-800 transition-all hover:scale-105 active:scale-95'
              aria-label='Следующий слайд'
            >
              <ChevronRight className='w-5 h-5 md:w-6 md:h-6' />
            </button>
          </div>
          {/* Блок пагинации (Точки) */}
          <div className='flex justify-center items-center gap-2 h-6 mt-4'>
            {scrollSnaps.length > 0 ? (
              scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    index === selectedIndex
                      ? 'w-8 bg-neutral-800'
                      : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
                  }`}
                  aria-label={`Перейти к слайду ${index + 1}`}
                />
              ))
            ) : (
              <div className='h-2.5 w-8 bg-neutral-200/50 rounded-full animate-pulse' />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
