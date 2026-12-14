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
    'Юр. адрес: 222201, Республика Беларусь, Минская обл., г. Смолевичи, ул. А.Лявданского, д. 5',
  schedule:
    'Приём заказов через сайт: круглосуточно. Консультации: Пн–Пт 09:00–18:00',
  phone: '+375 (29) 000-00-00',
  phoneHref: 'tel:+375290000000',
  email: 'info@pinguo-shop.by',
}

const PAYMENT_BADGES = ['VISA', 'MasterCard', 'БЕЛКАРТ', 'ЕРИП', 'bePaid']

export function Footer() {
  return (
    <footer className='w-full flex flex-col border-t border-gray-200 dark:border-zinc-800 mt-10 text-gray-700 dark:text-gray-300'>
      {/* 1. Блок навигации на всю ширину */}
      <nav aria-label='Покупателям' className='w-full py-5 px-4 md:px-8'>
        <ul className='flex flex-col gap-2.5 justify-around w-full md:flex-row'>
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

      {/* 2. Разделительная линия и блок с УНП / реквизитами на всю ширину */}
      <div className='w-full border-t border-gray-200 dark:border-zinc-800 py-5 px-4 md:px-8'>
        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-500 dark:text-gray-400 text-center md:text-left'>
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

        {/* Плашки платёжных систем */}
        <div className='mt-5 flex flex-wrap justify-center items-center gap-2'>
          {PAYMENT_BADGES.map((badge) => (
            <span
              key={badge}
              className='px-2.5 py-1 text-[11px] font-semibold tracking-wide border border-gray-200 dark:border-zinc-700 rounded bg-gray-50 dark:bg-zinc-900 text-gray-600 dark:text-gray-300'
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Копирайт */}
      <div className='w-full p-4 border-t border-gray-200 dark:border-zinc-800 flex justify-center items-center text-xs text-gray-500'>
        <div className='font-semibold'>
          © {new Date().getFullYear()} Pinguo Shop
        </div>
      </div>
    </footer>
  )
}
