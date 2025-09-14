'use client';

import { Trophy, Target, Users, Star, BarChart3, Clock, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Quem Somos</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">Especialidades</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🍴</div>
          <h1 className="text-5xl font-bold mb-6">Bem-vindo ao Guia Real do iFood</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Um lugar onde a verdade sobre a comida fala mais alto. Aqui não tem maquiagem: só recomendações honestas, baseadas em experiências reais.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Nossa História Real */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">A História Verdadeira</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Se você é cliente assíduo do iFood como eu, já deve ter passado por isso: aquela vontade de comer algo gostoso, ver uma nota alta, fotos incríveis, comentários cheios de elogios… e, na hora H, a comida chega e a decepção vem junto.
                </p>
                <p>
                  Paguei mais caro achando que ia ser bom, e muitas vezes parecia que a avaliação tinha sido feita por família e amigos do dono, não por clientes de verdade.
                </p>
                <p>
                  <strong>Depois de tantas frustrações, decidi criar este espaço.</strong> Um lugar onde a verdade sobre a comida fala mais alto. Afinal, como apaixonado por comida, sempre recebo perguntas dos meus amigos: "onde encontro uma torta de verdade?", "qual pizza realmente vale a pena?", "onde tem a coxinha nota 10?".
                </p>
                <p className="text-red-600 font-semibold">
                  Foi assim que nasceu este projeto: um guia feito para você escolher com confiança, sem cair em ciladas e sem jogar dinheiro fora.
                </p>
              </div>
            </div>
            
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Comida real vs expectativa"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-medium">Experiências reais, sem maquiagem</p>
              </div>
            </div>
          </div>
        </section>

        {/* Nosso Propósito */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🎯 O Propósito</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Nosso propósito é simples: <strong>indicar o que realmente é bom no iFood</strong>. 
              Queremos criar uma comunidade de pessoas que amam comer bem e sabem reconhecer qualidade. 
              Aqui você encontra avaliações reais, sinceras e sem enrolação.
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">🍕🍰🥟 Vantagens para Você</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">✔️</div>
                <h4 className="font-bold text-gray-800 mb-2">Transparência Total</h4>
                <p className="text-gray-600 text-sm">Só experiências de verdade, sem comentários comprados.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">💰</div>
                <h4 className="font-bold text-gray-800 mb-2">Mais Economia</h4>
                <p className="text-gray-600 text-sm">Evite gastar caro em pratos que não valem a pena.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">🎯</div>
                <h4 className="font-bold text-gray-800 mb-2">Escolha com Confiança</h4>
                <p className="text-gray-600 text-sm">Descubra os restaurantes que realmente entregam sabor e qualidade.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">🏆</div>
                <h4 className="font-bold text-gray-800 mb-2">Top Recomendações</h4>
                <p className="text-gray-600 text-sm">As melhores pizzas, tortas, coxinhas e muito mais, tudo testado e aprovado.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">👥</div>
                <h4 className="font-bold text-gray-800 mb-2">Comunidade Food Lovers</h4>
                <p className="text-gray-600 text-sm">Troque dicas, compartilhe opiniões e descubra novidades junto com a galera.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-red-100">
                <div className="text-3xl mb-3">❤️</div>
                <h4 className="font-bold text-gray-800 mb-2">Valorizar o Que é Bom</h4>
                <p className="text-gray-600 text-sm">Não é sobre falar mal — é sobre valorizar quem faz comida boa de verdade.</p>
              </div>
            </div>
            
            <div className="text-center mt-8 p-6 bg-white rounded-lg border-2 border-red-200">
              <h4 className="text-xl font-bold text-red-600 mb-3">👉 A Mensagem Final</h4>
              <p className="text-gray-700 text-lg">
                <strong>Se você já se decepcionou no iFood, aqui é o lugar certo para não passar raiva de novo.</strong>
              </p>
              <p className="text-gray-600 mt-2">
                Esse site não é sobre falar mal — é sobre valorizar quem faz comida boa de verdade 
                e ajudar você a ter experiências que valem cada pedido.
              </p>
            </div>
          </div>
        </section>

        {/* Como Funcionamos */}
        <section className="mb-16">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Como Funcionamos</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-yellow-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Coleta de Dados</h3>
                <p className="text-sm text-gray-600">
                  Coletamos informações reais do iFood: avaliações, tempo de entrega, número de pedidos.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Análise Criteriosa</h3>
                <p className="text-sm text-gray-600">
                  Analisamos múltiplos critérios: qualidade, velocidade, preço e satisfação do cliente.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Rankings Imparciais</h3>
                <p className="text-sm text-gray-600">
                  Criamos rankings justos baseados exclusivamente no desempenho e satisfação dos clientes.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Atualização Constante</h3>
                <p className="text-sm text-gray-600">
                  Nossos rankings são atualizados diariamente para refletir a realidade atual.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Por que Confiar em Nós */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1696071506684-98cc784a89df"
                alt="Moqueca capixaba"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Por que Confiar em Nós?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-red-100 p-2 rounded-full">
                    <MapPin className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Conhecimento Local</h3>
                    <p className="text-gray-600">Somos de Vila Velha e conhecemos a cultura gastronômica da cidade.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <BarChart3 className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Dados Reais</h3>
                    <p className="text-gray-600">Baseamos nossos rankings em dados concretos, não em opiniões subjetivas.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Users className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Sem Conflito de Interesses</h3>
                    <p className="text-gray-600">Não recebemos pagamentos dos restaurantes para melhorar posições no ranking.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-yellow-100 p-2 rounded-full">
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Sempre Atualizado</h3>
                    <p className="text-gray-600">Monitoramos constantemente mudanças nos restaurantes e atualizamos informações.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nossos Valores */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Nossos Valores</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">🏆 Excelência</h3>
                <p className="text-gray-600 text-sm">
                  Buscamos sempre destacar o que há de melhor na gastronomia de Vila Velha.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">🤝 Confiança</h3>
                <p className="text-gray-600 text-sm">
                  Construímos nossa reputação com transparência e honestidade em cada ranking.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">❤️ Paixão</h3>
                <p className="text-gray-600 text-sm">
                  Amamos a comida capixaba e queremos compartilhar os melhores sabores com você.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">🔄 Inovação</h3>
                <p className="text-gray-600 text-sm">
                  Estamos sempre buscando formas melhores de apresentar informações úteis.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">🌟 Imparcialidade</h3>
                <p className="text-gray-600 text-sm">
                  Todos os estabelecimentos são avaliados com os mesmos critérios rigorosos.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-800 mb-3">🚀 Agilidade</h3>
                <p className="text-gray-600 text-sm">
                  Informações sempre atualizadas para suas decisões rápidas e certeiras.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="text-center">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Fale Conosco</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Tem sugestões, críticas ou quer ver seu restaurante favorito no nosso ranking? 
              Entre em contato conosco!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="h-5 w-5" />
                <span>(27) 3000-0000</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="h-5 w-5" />
                <span>contato@topifoodvilavelha.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-5 w-5" />
                <span>Vila Velha, ES</span>
              </div>
            </div>
            
            <Link 
              href="/contact"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Enviar Mensagem
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}