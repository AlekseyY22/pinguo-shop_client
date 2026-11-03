import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { SITE_DESCRIPTION, SITE_NAME } from '@/shared/constants/seo.constants'
import { MainProvider } from '@/shared/providers/main-provider'
import { ToggleTheme } from '@/shared/components/toggle-theme'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    absolute: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='ru' suppressHydrationWarning>
      <body
        className={`${geistMono.className} ${geistSans.variable} antialiased`}
      >
        <MainProvider>
          <div className='relative flex flex-col min-h-screen'>
            <ToggleTheme />
            {children}
          </div>
        </MainProvider>
      </body>
    </html>
  )
}
