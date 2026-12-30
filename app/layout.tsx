import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Îngrijire Acasă RO - Matching pentru îngrijire la domiciliu',
  description: 'Conectăm familiile cu îngrijitori verificați în România. Cerere mare, ofertă organizată mică.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
