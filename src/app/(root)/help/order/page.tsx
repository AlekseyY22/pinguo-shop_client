import { Metadata } from 'next'
import { DevPage } from '@/shared/components/dev-page'
import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'

export const metadata: Metadata = {
  title: 'Как сделать заказ | Pinguo Shop',
  description:
    'Пошаговая инструкция по оформлению заказа в интернет-магазине Pinguo Shop.',
}

const STEPS = [
  {
    step: '01',
    title: 'Выбор товара',
    description:
      'Перейдите в нужный раздел каталога, откройте карточку модели, выберите подходящий размер и цвет, затем нажмите кнопку «Добавить в корзину».',
  },
  {
    step: '02',
    title: 'Проверка корзины',
    description:
      'Откройте корзину в правом верхнем углу экрана, проверьте выбранные позиции, размеры и итоговую стоимость, после чего нажмите «Оформить заказ».',
  },
  {
    step: '03',
    title: 'Данные получателя и доставка',
    description:
      'Укажите имя, контактный телефон и email, выберите удобный способ доставки (Европочта, Белпочта или курьер) и способ оплаты. Подтвердите согласие на обработку персональных данных.',
  },
  {
    step: '04',
    title: 'Подтверждение и оплата',
    description:
      'Нажмите «Подтвердить заказ». При выборе онлайн-оплаты вы будете перенаправлены на защищённую страницу платежа. После оформления на ваш email придёт письмо с номером заказа и трек-номером после отправки.',
  },
]

export default function HowToOrderPage() {
  return (
    <main className='max-w-4xl mx-auto px-4 md:px-8 py-10 text-gray-800 dark:text-gray-200'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>Как сделать заказ</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {STEPS.map((item) => (
          <div
            key={item.step}
            className='p-5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50 space-y-2'
          >
            <span className='text-xs font-bold uppercase tracking-wider text-gray-400'>
              Шаг {item.step}
            </span>
            <h2 className='text-lg font-semibold text-gray-900 dark:text-white'>
              {item.title}
            </h2>
            <p className='text-sm text-gray-600 dark:text-gray-300 leading-relaxed'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}
