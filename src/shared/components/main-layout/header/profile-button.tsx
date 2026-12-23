'use client'

import { UserButtonLoading } from '@/features/user/components/user-button'
import { useLogoutMutation } from '@/features/user/hooks'
import { DASHBOARD_URL, PUBLIC_URL } from '@/shared/config/url.config'
import { useProfile } from '@/shared/hooks/use-profile'
import { useRouter } from 'next/navigation'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../ui'
import { LogIn, Settings } from 'lucide-react'
import { LuLogOut } from 'react-icons/lu'
import Link from 'next/link'
import Image from 'next/image'

export function ProfileButton() {
  const { user, isLoading } = useProfile()
  const { logout, isLoadingLogout } = useLogoutMutation()
  const router = useRouter()

  const onSettings = () => {
    router.push(DASHBOARD_URL.home())
  }

  return (
    <>
      {isLoading ? (
        <UserButtonLoading />
      ) : user ? (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar>
              <AvatarImage
                src={user.picture ?? undefined}
                alt={user.displayName || 'Аватар пользователя'}
              />
              <AvatarFallback className='p-0 overflow-hidden'>
                <Image
                  src='/no-user-image.png'
                  alt='Аватар по умолчанию'
                  width={40}
                  height={40}
                  className='h-full w-full object-cover'
                />
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-40' align='end'>
            <DropdownMenuItem onClick={onSettings}>
              <Settings className='mr-2 size-4' />
              Профиль
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={isLoadingLogout}
              onClick={() => logout()}
            >
              <LuLogOut className='mr-2 size-4' />
              Выйти
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link href={PUBLIC_URL.login()} aria-label='Войти в личный кабинет'>
          <Button
            className='rounded-full h-8 w-8'
            aria-label='Войти в личный кабинет'
          >
            <LogIn className='size-4' />
          </Button>
        </Link>
      )}
    </>
  )
}
