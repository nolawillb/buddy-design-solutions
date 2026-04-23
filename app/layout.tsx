import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Buddy Design Services - Professional Engineering Solutions',
  description: 'Custom engineering solutions for small and large projects with a focus on small business solutions. Mechanical and civil engineering services across the Gulf Coast.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
