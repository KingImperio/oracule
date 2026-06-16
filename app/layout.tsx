import type { Metadata } from 'next'
import GsapInit from '../components/ui/GsapInit'
import './globals.css'

export const metadata: Metadata = {
  title: 'Oracule — Frontend Developer in Lagos, Nigeria',
  description:
    'Agbalaya Adam is a frontend developer in Lagos, Nigeria building fast, considered web products for startups and businesses.',
  openGraph: {
    title: 'Oracule',
    description:
      'Agbalaya Adam is a frontend developer in Lagos, Nigeria building fast, considered web products for startups and businesses.',
    url: 'https://oracule.dev',
    siteName: 'Oracule',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oracule',
    description:
      'Agbalaya Adam is a frontend developer in Lagos, Nigeria building fast, considered web products for startups and businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen font-primary antialiased">
        <GsapInit />
        {children}
        <div className="fixed bottom-4 left-4 text-xs text-text-faint/40 select-none pointer-events-none font-primary no-print">
          Code by Oracule
        </div>
      </body>
    </html>
  )
}
