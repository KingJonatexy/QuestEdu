import type { Metadata, Viewport } from 'next'
import { Inter, Press_Start_2P } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _pressStart = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-press-start' })

export const metadata: Metadata = {
  title: 'QuestEdu - Plataforma Gamificada de Aprendizado',
  description: 'Aprenda, complete missoes e evolua seu avatar em uma experiencia educacional gamificada.',
}

export const viewport: Viewport = {
  themeColor: '#3555d5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${_inter.variable} ${_pressStart.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
