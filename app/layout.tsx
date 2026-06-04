import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Jawad Rustom | Backend Developer',
  description:
    'Backend Developer portfolio for Jawad Rustom, focused on PHP, Laravel, RESTful APIs, Filament admin panels, MySQL, and scalable backend systems.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  )
}
