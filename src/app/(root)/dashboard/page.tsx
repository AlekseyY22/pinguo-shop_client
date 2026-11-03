import { NO_INDEX_PAGE } from '@/shared/constants/seo.constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Личный кабинет',
  ...NO_INDEX_PAGE,
}

export default function DashboardPage() {
  return <div>Dashboard</div>
}
