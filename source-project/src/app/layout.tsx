import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Layout } from '@/components/common/Layout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Screen Reader Demo Portal - Accessibility Learning Tool',
  description: 'Interactive educational tool for learning web accessibility and screen reader patterns. Compare good vs bad implementations with real-time feedback.',
  keywords: 'accessibility, screen reader, WCAG, ARIA, web development, a11y',
  authors: [{ name: 'Screen Reader Demo Portal Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Screen Reader Demo Portal',
    description: 'Learn web accessibility through interactive examples',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  )
}
