import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Accelio Lab - AI Infrastructure Consulting',
  description: 'Building AI Infrastructures for medium to large sized businesses',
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
