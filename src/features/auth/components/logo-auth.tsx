import { cn } from '@/shared/lib/utils'
import Image from 'next/image'

interface Props {
  className?: string
}

export function LogoAuth({ className }: Props) {
  return (
    <Image
      src='/logo-auth.png'
      alt='Логотип'
      className={cn('w-full h-auto object-contain', className)}
      width={10}
      height={10}
      loading='eager'
    />
  )
}
