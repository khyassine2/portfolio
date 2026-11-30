import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Instrument_Serif } from 'next/font/google'
import 'lenis/dist/lenis.css'
import './globals.css'

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: 'Yassine El-Khadraoui — Développeur Full-Stack & Mobile',
  description:
    "Développeur full-stack & mobile basé à Fès. React Native, Laravel/PHP, Next.js, React, Node.js. Actuellement chez Altek Agency.",
}

export const viewport: Viewport = {
  themeColor: '#09090a',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
