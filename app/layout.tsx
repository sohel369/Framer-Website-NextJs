import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Residential Emergency Backup Generator Systems | Never Lose Power Again',
  description: 'Protect your home and family with reliable backup generator systems. Licensed, insured, and available 24/7. Get your free quote today.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

