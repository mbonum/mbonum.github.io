import type { Metadata, Viewport } from 'next'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from './analytics'
import { Footer } from './footer'
import './globals.css'
import { Header } from './header'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://mgb.is-a.dev/'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Mirko Bonomi',
    template: '%s | Mirko Bonomi',
  },
  description: 'Personal website and writing of Mirko Bonomi.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <MotionConfig reducedMotion="user">
            <div className="mx-auto flex min-h-screen w-full max-w-screen-sm flex-col px-4 font-sans">
              <div className="pt-20">
                <Header />
              </div>
              <main className="relative flex-1">{children}</main>
              <Footer />
            </div>
          </MotionConfig>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
