import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Business Conclave 2026 — Where Ideas Meet Impact',
  description: 'India\'s boldest student business conclave. Pitch, network, and compete with tomorrow\'s founders at SN IoE.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
