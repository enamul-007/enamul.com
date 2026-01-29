import './globals.css'
import { Metadata } from 'next'

export const metadata = {
  title: 'Enamul•dev | Web Designer & Frontend Developer',
  description: 'Professional Web Designer & Frontend Developer specializing in responsive UI, interactive animations, and performance optimization.',
  keywords: 'web designer, frontend developer, react, next.js, UI/UX, Bangladesh',
  authors: [{ name: 'MD. Enamul Houque' }],
  openGraph: {
    title: 'Enamul•dev | Web Designer & Frontend Developer',
    description: 'Professional Web Designer & Frontend Developer portfolio',
    type: 'website',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}