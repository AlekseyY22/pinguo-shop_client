import { PropsWithChildren } from 'react'

export default function AuthLayout({ children }: PropsWithChildren<unknown>) {
  return (
    <div className='flex items-center justify-center min-h-screen p-4'>
      {children}
    </div>
  )
}
