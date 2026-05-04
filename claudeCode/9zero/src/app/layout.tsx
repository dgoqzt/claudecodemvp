import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '9.ZERO — Diego Quiroz',
  description: 'Developer de experiencias web inmersivas con IA.',
  openGraph: {
    title: '9.ZERO — Diego Quiroz',
    description: 'Developer de experiencias web inmersivas con IA.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
