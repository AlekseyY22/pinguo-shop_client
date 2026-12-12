import { AdminLayout } from '@/features/admin/components/admin-layout'
import { PropsWithChildren } from 'react'

export default function Layout({ children }: PropsWithChildren) {
  return <AdminLayout>{children}</AdminLayout>
}
