import Link from 'next/link'

const HELP_LINKS = [
  { text: 'О нас', href: '/help/about' },
  { text: 'Возврат', href: '/help/returns' },
  { text: 'Как сделать заказ', href: '/help/order' },
  { text: 'Доставка и оплата', href: '/help/delivery' },
  { text: 'Политика конфиденциальности', href: '/help/privacy' },
]

const LEGAL_INFO = {
  owner: 'ИП Иванов Иван Иванович',
  unp: 'УНП 000000000',
  registration:
    'Свидетельство о гос. регистрации № 000000002 выдано 01.01.2026 Смолевичским райисполкомом',
  tradeRegistry:
    'Включён в Торговый реестр Республики Беларусь 01.01.2026, рег. № 000001',
  address:
    'Юр. адрес: 222201, Республика Беларусь, Минская обл., г. Смолевичи, ул. А.Лфвданского, д. 5',
  schedule:
    'Приём заказов через сайт: круглосуточно. Консультации: Пн–Пт 09:00–18:00',
  phone: '+375 (29) 000-00-00',
  phoneHref: 'tel:+375290000000',
  email: 'info@pinguo-shop.by',
}

const PAYMENT_BADGES = ['VISA', 'MasterCard', 'БЕЛКАРТ', 'ЕРИП', 'bePaid']

export function Footer() {
  return (
    <footer className='flex flex-col border-t mt-10 pt-6 text-gray-700 dark:text-gray-300'>
      {/* Навигация по информационным разделам */}
      <nav aria-label='Покупателям' className='px-4'>
        <ul className='flex flex-col gap-3 justify-around w-full md:flex-row'>
          {HELP_LINKS.map((link) => (
            <li key={link.href} className='text-center md:text-left'>
              <Link
                href={link.href}
                className='text-sm hover:text-gray-500 transition-colors duration-200 no-underline font-medium'
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Обязательные юридические реквизиты и контакты для РБ */}
      <div className='max-w-5xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-500 dark:text-gray-400 text-center md:text-left'>
        <div className='space-y-1'>
          <p className='font-semibold text-gray-700 dark:text-gray-200'>
            {LEGAL_INFO.owner}, {LEGAL_INFO.unp}
          </p>
          <p>{LEGAL_INFO.registration}</p>
          <p>{LEGAL_INFO.tradeRegistry}</p>
          <p>{LEGAL_INFO.address}</p>
        </div>

        <div className='space-y-1 md:text-right'>
          <p>{LEGAL_INFO.schedule}</p>
          <p>
            Телефон:{' '}
            <a
              href={LEGAL_INFO.phoneHref}
              className='font-medium text-gray-700 dark:text-gray-200 hover:underline'
            >
              {LEGAL_INFO.phone}
            </a>
          </p>
          <p>
            Email:{' '}
            <a
              href={`mailto:${LEGAL_INFO.email}`}
              className='font-medium text-gray-700 dark:text-gray-200 hover:underline'
            >
              {LEGAL_INFO.email}
            </a>
          </p>
        </div>
      </div>

      {/* Плашки платёжных систем (перед проверкой банком замени на SVG-логотипы) */}
      <div className='px-4 mt-5 flex flex-wrap justify-center items-center gap-2'>
        {PAYMENT_BADGES.map((badge) => (
          <span
            key={badge}
            className='px-2.5 py-1 text-[11px] font-semibold tracking-wide border rounded bg-gray-50 dark:bg-zinc-900 text-gray-600 dark:text-gray-300'
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Копирайт */}
      <div className='p-4 border-t mt-5 flex justify-center items-center text-xs text-gray-500'>
        <div className='font-semibold'>
          © {new Date().getFullYear()} Pinguo Shop
        </div>
      </div>
    </footer>
  )
}
