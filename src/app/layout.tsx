import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PolicyDraft — Employee Handbook Generator for Small Business',
  description: 'Generate a professional, state-compliant employee handbook in 15 minutes. $29/mo, not $5,000.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  )
}
