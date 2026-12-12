import Link from 'next/link'
import Image from 'next/image'

const HELP_LINKS = [
  { text: 'О нас', href: '/company/about' },
  { text: 'Возврат', href: '/help/returns' },
  { text: 'Как сделать заказ', href: '/help/order' },
  { text: 'Доставка и оплата', href: '/help/delivery' },
  { text: 'Политика конфиденциальности', href: '/help/privacy' },
]

export function Footer() {
  return (
    <div className='flex flex-col'>
      <div className='flex items-center'>
        <ul className='flex flex-col justify-around w-full md:flex-row'>
          {HELP_LINKS.map((link, index) => (
            <li key={index} className='text-center md:text-left'>
              <Link
                href={link.href}
                className='text-sm hover:text-gray-500 transition-colors duration-200 no-underline font-medium'
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className='p-4 border-t mt-3 flex justify-center items-center text-xs'>
        <div className='font-semibold'>
          © {new Date().getFullYear()} Pinguo Shop
        </div>
      </div>
    </div>
  )
}
