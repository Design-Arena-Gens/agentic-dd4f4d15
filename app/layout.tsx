import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Receptionist Agent',
  description: 'Professional AI receptionist for appointment scheduling and client support',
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
