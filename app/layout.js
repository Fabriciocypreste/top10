import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Top iFood Vila Velha - Os Melhores Restaurantes',
  description: 'Descubra os melhores restaurantes de Vila Velha, ES. Rankings atualizados diariamente com base em avaliações reais, tempo de entrega e popularidade no iFood.',
  keywords: 'ifood vila velha, melhores restaurantes vila velha, ranking restaurantes, delivery vila velha, comida vila velha es',
  openGraph: {
    title: 'Top iFood Vila Velha - Os Melhores Restaurantes',
    description: 'Descubra os melhores restaurantes de Vila Velha, ES com rankings atualizados diariamente.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}