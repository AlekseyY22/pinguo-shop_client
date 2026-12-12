import { SettingsForm } from '@/features/user/components/settings-form'
import { type Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Настройки профиля',
}

export default function SettingsPage() {
  return (
    <div className='flex flex-col items-center justify-center mb-5'>
      <SettingsForm />
    </div>
  )
}
