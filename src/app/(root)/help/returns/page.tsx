import { Metadata } from 'next'
import { DevPage } from '@/shared/components/dev-page'
import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'

export const metadata: Metadata = {
  title: 'Возврат и обмен товара | Pinguo Shop',
  description:
    'Условия возврата и обмена товаров в интернет-магазине Pinguo Shop по законодательству РБ.',
}

export default function ReturnsPage() {
  return (
    <main className='max-w-4xl mx-auto px-4 md:px-8 py-10 text-gray-800 dark:text-gray-200'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>
        Возврат и обмен товара
      </h1>

      <div className='space-y-6 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300'>
        <p>
          Возврат и обмен товаров осуществляются в соответствии с Законом
          Республики Беларусь от 09.01.2002 № 90-З «О защите прав потребителей»
          и Правилами продажи товаров при осуществлении дистанционной торговли.
        </p>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            1. Возврат товара надлежащего качества
          </h2>
          <p>
            Вы вправе вернуть или обменять непродовольственный товар надлежащего
            качества в течение{' '}
            <strong className='text-gray-900 dark:text-white'>
              14 календарных дней
            </strong>{' '}
            с момента его получения при соблюдении следующих условий:
          </p>
          <ul className='list-disc pl-5 space-y-1.5'>
            <li>
              товар не был в употреблении, сохранены его потребительские
              свойства, фабричные ярлыки, пломбы и оригинальная упаковка;
            </li>
            <li>
              имеется документ или данные, подтверждающие покупку в нашем
              интернет-магазине;
            </li>
            <li>
              товар не входит в Перечень непродовольственных товаров надлежащего
              качества, не подлежащих обмену и возврату (утв. Постановлением
              Совмина РБ от 14.06.2002 № 778 — бельё нательное, чулочно-носочные
              изделия и др.).
            </li>
          </ul>
          <p className='text-xs text-gray-500 dark:text-gray-400 pt-1'>
            При возврате товара надлежащего качества расходы на обратную
            пересылку оплачиваются покупателем.
          </p>
        </section>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            2. Возврат товара ненадлежащего качества (брак)
          </h2>
          <p>
            При обнаружении производственного брака вы вправе потребовать замены
            товара, соразмерного уменьшения цены, безвозмездного устранения
            недостатков либо возврата уплаченной суммы. Обратная доставка товара
            с браком осуществляется за счёт продавца.
          </p>
        </section>

        <section className='space-y-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            3. Порядок возврата и сроки зачисления средств
          </h2>
          <ol className='list-decimal pl-5 space-y-1.5'>
            <li>
              Свяжитесь с нами по телефону <strong>+375 (29) 000-00-00</strong>{' '}
              или напишите на <strong>info@pinguo-shop.by</strong>, указав номер
              заказа и причину возврата.
            </li>
            <li>
              Заполните заявление на возврат и отправьте товар по адресу:{' '}
              <strong>222520, г. Борисов, ул. Примерная, д. 1</strong>.
            </li>
            <li>
              Возврат денежных средств производится тем же способом, которым
              была совершена оплата, в срок{' '}
              <strong>до 7 календарных дней</strong> после получения товара
              продавцом. При оплате банковской картой срок зачисления средств на
              карту зависит от банка-эмитента и составляет от 3 до 30 банковских
              дней.
            </li>
          </ol>
        </section>
      </div>
    </main>
  )
}
