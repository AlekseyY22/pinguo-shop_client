import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'О нас | Pinguo Shop',
  description:
    'Интернет-магазин одежды Pinguo Shop с доставкой по всей Беларуси',
}

export default function AboutPage() {
  return (
    <main className='max-w-4xl mx-auto px-4 md:px-8 py-10 text-gray-800 dark:text-gray-200'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>
        О магазине Pinguo Shop
      </h1>

      <div className='space-y-4 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300'>
        <p>
          <strong className='text-gray-900 dark:text-white'>Pinguo Shop</strong>{' '}
          — современный онлайн-магазин одежды и повседневных товаров с прямыми
          поставками от проверенных производителей Китая.
        </p>
        <p>
          Мы отбираем модели с актуальным кроем, качественными материалами и
          честной ценой без лишних наценок посредников. Каждая партия проходит
          проверку перед отправкой покупателю, а понятная размерная сетка и
          подробные фотографии помогают выбрать вещь, которая сядет точно по
          фигуре.
        </p>

        <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white pt-4'>
          Почему покупают у нас
        </h2>
        <ul className='list-disc pl-5 space-y-2'>
          <li>
            <strong className='text-gray-900 dark:text-white'>
              Прямые поставки.
            </strong>{' '}
            Работаем напрямую с фабриками, поэтому предлагаем оптимальное
            соотношение цены и качества.
          </li>
          <li>
            <strong className='text-gray-900 dark:text-white'>
              Доставка по всей Беларуси.
            </strong>{' '}
            Отправляем заказы Европочтой, Белпочтой и курьерской службой в любой
            населённый пункт РБ.
          </li>
          <li>
            <strong className='text-gray-900 dark:text-white'>
              Официальная продажа и прозрачный возврат.
            </strong>{' '}
            Выдаём чек, принимаем карты Белкарт, Visa, MasterCard, оплату через
            ЕРИП и наложенным платежом. Обмен и возврат в течение 14 дней по
            законодательству РБ.
          </li>
        </ul>

        <div className='pt-6'>
          <Link
            href='/'
            className='inline-block px-5 py-2.5 text-sm font-medium rounded-md bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity'
          >
            Перейти в каталог
          </Link>
        </div>
      </div>
    </main>
  )
}
