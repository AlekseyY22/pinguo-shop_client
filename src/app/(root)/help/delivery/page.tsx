import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Доставка и оплата | Pinguo Shop',
  description:
    'Способы оплаты банковской картой, через систему ЕРИП и условия доставки по Беларуси.',
}

export default function DeliveryPage() {
  return (
    <main className='max-w-4xl mx-auto px-4 md:px-8 py-10 text-gray-800 dark:text-gray-200'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>Доставка и оплата</h1>

      <div className='space-y-6 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300'>
        <section className='space-y-3'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            Способы оплаты
          </h2>
          <p>
            Оплата товаров в интернет-магазине «Pinguo Shop» производится
            исключительно в{' '}
            <strong className='text-gray-900 dark:text-white'>
              белорусских рублях (BYN)
            </strong>
            .
          </p>

          <div className='space-y-4 pt-2'>
            <div>
              <h3 className='font-semibold text-gray-900 dark:text-white'>
                1. Банковской картой онлайн (через систему bePaid)
              </h3>
              <p>
                К оплате принимаются карты платежных систем{' '}
                <strong className='text-gray-900 dark:text-white'>
                  Белкарт, Visa, MasterCard
                </strong>
                , выпущенные любыми банками. После нажатия кнопки «Оформить
                заказ» вы будете перенаправлены на защищённую платёжную страницу
                процессингового центра. Ввод данных карты осуществляется по
                защищённому протоколу TLS; магазин не получает и не хранит
                реквизиты вашей карты.
              </p>
            </div>

            <div>
              <h3 className='font-semibold text-gray-900 dark:text-white'>
                2. Через систему «Расчёт» (ЕРИП)
              </h3>
              <p>
                Оплатить заказ можно в интернет-банкинге, мобильном приложении
                банка или инфокиоске:
              </p>
              <ul className='list-disc pl-5 mt-1 space-y-1'>
                <li>
                  Выберите: <strong>Система «Расчёт» (ЕРИП)</strong> →{' '}
                  <strong>Интернет-магазины/сервисы</strong> →{' '}
                  <strong>A-Z Латинские домены</strong> → <strong>P</strong> →{' '}
                  <strong>Pinguo-shop.by</strong>.
                </li>
                <li>
                  Введите номер заказа, полученный при оформлении на сайте.
                </li>
                <li>Проверьте сумму платежа и подтвердите оплату.</li>
              </ul>
            </div>

            <div>
              <h3 className='font-semibold text-gray-900 dark:text-white'>
                3. Оплата при получении
              </h3>
              <p>
                Оплата наличными или банковской картой курьеру при доставке либо
                в отделении Европочты / Белпочты при получении посылки.
              </p>
            </div>
          </div>
        </section>

        {/* Обязательный образец чека по требованиям дистанционной торговли РБ */}
        <section className='space-y-3 pt-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            Документ, подтверждающий оплату
          </h2>
          <p>
            Документом, подтверждающим факт приобретения товара, является
            кассовый чек либо электронный карт-чек, направляемый на ваш email
            после онлайн-оплаты:
          </p>

          <div className='p-4 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 font-mono text-xs space-y-1 text-gray-700 dark:text-gray-300 max-w-md'>
            <p className='font-bold'>ИНТЕРНЕТ-МАГАЗИН «PINGUO SHOP»</p>
            <p>ИП Иванов И.И. / УНП 000000000</p>
            <p>Дата и время: 15.12.2026 14:30</p>
            <p>Заказ №: 000125</p>
            <p>Товар: Джинсы LOOSE FIT — 1 шт.</p>
            <p className='font-bold pt-1'>Итого оплачено: 90,00 BYN</p>
            <p>Способ оплаты: Банковская карта / ЕРИП</p>
            <p>Статус: ОПЛАЧЕНО</p>
          </div>
        </section>

        <section className='space-y-3 pt-2'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-900 dark:text-white'>
            Условия и сроки доставки по Беларуси
          </h2>
          <ul className='list-disc pl-5 space-y-2'>
            <li>
              <strong className='text-gray-900 dark:text-white'>
                Пункты выдачи «Европочта»:
              </strong>{' '}
              доставка до выбранного ОПС по всей РБ — от 4,50 BYN (бесплатно при
              заказе от 150 BYN). Срок: 2–4 рабочих дня.
            </li>
            <li>
              <strong className='text-gray-900 dark:text-white'>
                РУП «Белпочта»:
              </strong>{' '}
              доставка в любое почтовое отделение РБ — от 5,00 BYN. Срок: 2–5
              рабочих дней.
            </li>
            <li>
              <strong className='text-gray-900 dark:text-white'>
                Курьерская доставка:
              </strong>{' '}
              до двери по г. Минску и областным центрам — 10,00 BYN (бесплатно
              при заказе от 200 BYN). Срок: 1–3 рабочих дня.
            </li>
          </ul>
        </section>
      </div>
    </main>
  )
}
