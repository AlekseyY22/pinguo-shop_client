'use client'

import { useVerification } from '../hooks'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { Loading } from '@/shared/components/loading'
import { AuthWrapper } from './auth-wrapper'

export function NewVerificationForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const { verification } = useVerification()

  useEffect(() => {
    verification(token)
  }, [token, verification])

  return (
    <AuthWrapper heading='Подтверждение почты'>
      <div>
        <Loading />
      </div>
    </AuthWrapper>
  )
}
