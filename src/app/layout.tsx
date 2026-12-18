import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/components/Providers'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: 'Art City Gzhel — расписной фарфор из Гжели',
  description: 'Гжельский фарфор с доставкой по России: чайники, кружки, тарелки, сувениры. И маршрут по Гжели: что посмотреть, где поесть, куда пойти на мастер-класс.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Forum&family=Onest:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          <Header />
          {children}
          <CartDrawer />
        </Providers>
      </body>
    </html>
  )
}
