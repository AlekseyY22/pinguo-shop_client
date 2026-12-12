import { MainLayout } from '@/shared/components/main-layout/main-layout'
import { PropsWithChildren } from 'react'

export default function Layout({ children }: PropsWithChildren<unknown>) {
  return <MainLayout>{children}</MainLayout>
}
