'use client'

import { PUBLIC_URL } from '@/shared/config/url.config'
import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { Button } from '../../ui'
import { Grip, Loader2 } from 'lucide-react'

export function CatalogButton() {
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const handleNavigate = () => {
    if (pathname === '/category') return

    startTransition(() => {
      router.push(PUBLIC_URL.category())
    })
  }

  return (
    <Button
      onClick={handleNavigate}
      disabled={isPending}
      aria-label='каталог'
      className='flex gap-2 bg-orange-300 hover:bg-neutral-400 text-amber-50 font-bold text-lg tracking-widest px-3 py-1 rounded-[10px] h-auto disabled:pointer-events-none disabled:opacity-70 transition-colors duration-400'
    >
      {isPending ? (
        <Loader2 className='h-5 w-5 animate-spin' />
      ) : (
        <Grip className='h-5 w-5' />
      )}

      {/* Динамическая смена текста */}
      <span className='hidden sm:inline'>КАТАЛОГ</span>
    </Button>
  )
}
