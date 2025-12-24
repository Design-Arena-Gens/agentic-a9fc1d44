import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Restaurant AI Phone Agent',
  description: 'AI-powered phone agent for restaurant customer service',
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
