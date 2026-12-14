import { Metadata } from 'next'
import { DevPage } from '@/shared/components/dev-page'
import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'

export const metadata: Metadata = {
  title: 'Политика конфиденциальности | Pinguo Shop',
  description:
    'Политика обработки персональных данных интернет-магазина Pinguo Shop.',
}

export default function PrivacyPage() {
  return (
    <main className='max-w-4xl mx-auto px-4 md:px-8 py-10 text-gray-800 dark:text-gray-200'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>
        Политика обработки персональных данных
      </h1>

      <div className='space-y-6 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300'>
        <p>
          Настоящая Политика составлена в соответствии с Законом Республики
          Беларусь от 07.05.2021 № 99-З «О защите персональных данных» и
          определяет порядок обработки и защиты персональных данных
          пользователей интернет-магазина{' '}
          <strong className='text-gray-900 dark:text-white'>Pinguo Shop</strong>{' '}
          (далее — Оператор: ИП Иванов Иван Иванович, УНП 000000000).
        </p>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            1. Какие данные мы собираем
          </h2>
          <ul className='list-disc pl-5 space-y-1'>
            <li>фамилия, имя, отчество;</li>
            <li>номер контактного телефона;</li>
            <li>адрес электронной почты (email);</li>
            <li>адрес доставки заказа;</li>
            <li>
              технические данные (IP-адрес, файлы cookie, параметры браузера)
              для корректной работы корзины и авторизации.
            </li>
          </ul>
        </section>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            2. Цели и основания обработки
          </h2>
          <p>
            Обработка данных осуществляется на основании согласия пользователя
            либо для исполнения договора розничной купли-продажи в целях:
          </p>
          <ul className='list-disc pl-5 space-y-1'>
            <li>оформления, оплаты и доставки заказов;</li>
            <li>
              передачи сведений службам доставки (Европочта, Белпочта,
              курьерские службы) для вручения посылки;
            </li>
            <li>информирования о статусе заказа по email или телефону;</li>
            <li>рассмотрения обращений и заявлений на обмен/возврат товара.</li>
          </ul>
        </section>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            3. Права субъекта персональных данных
          </h2>
          <p>
            В соответствии со ст. 10–14 Закона РБ № 99-З вы вправе в любое время
            отозвать согласие на обработку персональных данных, запросить
            информацию об их обработке, а также потребовать их изменения или
            удаления. Для этого направьте заявление в письменной форме по адресу
            Оператора или на электронную почту:{' '}
            <strong className='text-gray-900 dark:text-white'>
              info@pinguo-shop.by
            </strong>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
