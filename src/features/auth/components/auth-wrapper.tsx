import Link from 'next/link'
import { type ReactNode, type PropsWithChildren } from 'react'
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui'
import { AuthSocial } from './auth-social'

interface AuthWrapperProps {
  heading: string
  description?: string
  backButtonLabel?: string
  backButtonHref?: string
  isShowSocial?: boolean
  logo?: ReactNode
}

export function AuthWrapper({
  children,
  heading,
  description,
  backButtonLabel,
  backButtonHref,
  isShowSocial = false,
  logo,
}: PropsWithChildren<AuthWrapperProps>) {
  return (
    <Card className='w-100'>
      <CardHeader className='flex flex-row items-center justify-between gap-4 space-y-0'>
        <div className='flex flex-col space-y-1.5'>
          <CardTitle className='font-semibold text-xl'>{heading}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {logo && <div className='shrink-0 text-primary'>{logo}</div>}
      </CardHeader>
      <CardContent>
        {children}
        {isShowSocial && <AuthSocial />}
      </CardContent>
      <CardFooter>
        {backButtonLabel && backButtonHref && (
          <Button variant='link' className='w-full font-normal'>
            <Link href={backButtonHref}>{backButtonLabel}</Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
