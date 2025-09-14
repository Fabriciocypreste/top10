import { Inter } from 'next/font/google'
import './globals.css'
import MobileApp from './components/MobileApp'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Top iFood Vila Velha - O Guia Real dos Melhores Restaurantes',
  description: 'Descubra os melhores restaurantes de Vila Velha, ES com rankings honestos baseados em experiências reais. Fotos reais vs expectativa, preços atualizados e avaliações sem maquiagem.',
  keywords: 'ifood vila velha, melhores restaurantes vila velha, ranking restaurantes, delivery vila velha, comida vila velha es, fotos reais restaurantes',
  openGraph: {
    title: 'Top iFood Vila Velha - O Guia Real dos Melhores Restaurantes',
    description: 'Rankings honestos baseados em experiências reais. Fotos reais vs expectativa, sem maquiagem!',
    images: ['/og-image.jpg'],
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#ef4444'
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Top iFood VV" />
      </head>
      <body className={inter.className}>
        <MobileApp>
          {children}
        </MobileApp>
      </body>
    </html>
  )
}