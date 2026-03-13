import * as React from 'react'
import './globals.css'
import { Inter, Noto_Sans_Tamil } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { AppToaster } from '@/components/ui/toaster'
import { ScrollTopButton } from '@/components/layout/ScrollTopButton'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const tamil = Noto_Sans_Tamil({ subsets: ['tamil'], variable: '--font-tamil' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${tamil.variable} font-sans`}>
        <ThemeProvider>
          <QueryProvider>
            <Navbar />
            {children}
            <Footer />
            <AppToaster />
            <ScrollTopButton />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
