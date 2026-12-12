import { PUBLIC_URL } from '@/shared/config/url.config'
import { cn } from '@/shared/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

interface Props {
  className?: string
}

export function Logo({ className }: Props) {
  return (
    <Link
      href={PUBLIC_URL.home()}
      className={cn('w-28 sm:w-32 md:w-36 lg:w-44 xl:w-48 shrink-0', className)}
    >
      <Image
        src='/logo.png'
        alt='Логотип'
        className='w-full h-auto object-contain'
        width={480}
        height={170}
        loading='eager'
      />
    </Link>
  )
}
