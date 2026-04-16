import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TestOpv2',
  description: 'A modern Next.js application built with TypeScript',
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