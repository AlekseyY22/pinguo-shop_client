import { PropsWithChildren } from 'react'
import { Footer } from './footer/footer'
import { Header } from './header/header'

export function MainLayout({ children }: PropsWithChildren<unknown>) {
  return (
    <div className='flex flex-col min-h-screen mx-5 lg:mx-14'>
      <Header />
      <main className='flex-[1_1_auto]'>{children}</main>
      <Footer />
    </div>
  )
}
