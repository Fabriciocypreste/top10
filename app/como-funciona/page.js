'use client';

import { Shield, Search, Users, BarChart3, Camera, CheckCircle, Star, Clock, DollarSign, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ComoFuncionaPage() {
  const methodology = [
    {
      step: 1,
      title: "Coleta de Pedidos Reais",
      description: "Fazemos pedidos reais nos restaurantes, usando nosso próprio dinheiro, sem avisar os estabelecimentos.",
      icon: <Search className="h-8 w-8" />,
      color: "bg-blue-500",
      details: [
        "Pedidos em horários variados",
        "Diferentes pratos do cardápio",
        "Sem identificação prévia",
        "Experiência real do cliente"
      ]
    },
    {
      step: 2,
      title: "Documentação Completa",
      description: "Fotografamos tudo: embalagem, apresentação, quantidade, comparação com fotos oficiais.",
      icon: <Camera className="h-8 w-8" />,
      color: "bg-green-500",
      details: [
        "Fotos da embalagem",
        "Apresentação real dos pratos",
        "Comparação expectativa vs realidade", 
        "Documentação de problemas"
      ]
    },
    {
      step: 3,
      title: "Avaliação Criteriosa",
      description: "Testamos sabor, temperatura, tempo de entrega, atendimento e custo-benefício com critérios objetivos.",
      icon: <BarChart3 className="h-8 w-8" />,
      color: "bg-yellow-500",
      details: [
        "Sabor e tempero",
        "Temperatura na entrega",
        "Tempo real vs prometido",
        "Qualidade dos ingredientes"
      ]
    },
    {
      step: 4,
      title: "Verificação Anti-Fraude",
      description: "Filtramos avaliações suspeitas, comparamos com outros clientes e verificamos consistência.",
      icon: <Shield className="h-8 w-8" />,
      color: "bg-red-500",
      details: [
        "Análise de avaliações falsas",
        "Comparação com múltiplas fontes",
        "Verificação de consistência",
        "Filtros anti-manipulação"
      ]
    },
    {
      step: 5,
      title: "Ranking Transparente",
      description: "Calculamos a posição final baseada em dados reais, sem influência de pagamentos ou parcerias.",
      icon: <CheckCircle className="h-8 w-8" />,
      color: "bg-purple-500",
      details: [
        "Sem pagamentos dos restaurantes",
        "Critérios públicos",
        "Dados verificáveis",
        "Atualização regular"
      ]
    }
  ];

  const criteria = [
    {
      name: "Sabor",
      weight: "30%",
      description: "Qualidade do tempero, frescor dos ingredientes, execução da receita",
      icon: <Star className="h-6 w-6" />,
      color: "text-yellow-600"
    },
    {
      name: "Entrega",
      weight: "25%",
      description: "Pontualidade, temperatura, estado da embalagem, cuidado no transporte",
      icon: <Clock className="h-6 w-6" />,
      color: "text-blue-600"
    },
    {
      name: "Custo-Benefício",
      weight: "20%",
      description: "Relação entre preço, quantidade, qualidade e taxa de entrega",
      icon: <DollarSign className="h-6 w-6" />,
      color: "text-green-600"
    },
    {
      name: "Apresentação",
      weight: "15%",
      description: "Aparência do prato, organização, capricho na montagem",
      icon: <Camera className="h-6 w-6" />,
      color: "text-purple-600"
    },
    {
      name: "Atendimento",
      weight: "10%",
      description: "Comunicação, resolução de problemas, cortesia, profissionalismo",
      icon: <Users className="h-6 w-6" />,
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Como Funciona</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">🏆 Especialidades</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">📊 Top 10</Link>
              <Link href="/blog" className="text-gray-600 hover:text-gray-800">📰 Blog</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">ℹ️ Sobre</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">📞 Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-5xl font-bold mb-6">Como Funciona Nossa Metodologia</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Transparência total: veja exatamente como avaliamos cada restaurante e 
            por que nossos rankings são confiáveis
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Processo Step by Step */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">📋 Nosso Processo em 5 Etapas</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Cada restaurante passa por este processo rigoroso antes de entrar em nossos rankings
            </p>
          </div>

          <div className="space-y-8">
            {methodology.map((step, index) => (
              <div key={step.step} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                  <div className={`${step.color} text-white p-8 flex items-center justify-center`}>
                    <div className="text-center">
                      <div className="mb-4">{step.icon}</div>
                      <div className="text-4xl font-bold mb-2">0{step.step}</div>
                      <h3 className="text-xl font-bold">{step.title}</h3>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2 p-8">
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <h4 className="font-semibold text-gray-800 mb-3">O que verificamos:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-600 text-sm">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Critérios de Avaliação */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">⚖️ Critérios de Avaliação</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Cada restaurante recebe notas de 0 a 5 em cada critério. A nota final é calculada com base nos pesos abaixo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {criteria.map((criterion, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${criterion.color}`}>
                    {criterion.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{criterion.name}</h3>
                    <span className="text-sm font-semibold text-blue-600">{criterion.weight}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Anti-Fraude */}
        <section className="mb-16">
          <div className="bg-red-50 rounded-xl p-8 border border-red-100">
            <div className="text-center mb-8">
              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">🛡️ Sistema Anti-Fraude</h2>
              <p className="text-gray-700 max-w-3xl mx-auto">
                Sabemos que muitos restaurantes tentam manipular avaliações. Por isso, desenvolvemos filtros rigorosos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg text-center">
                <div className="text-3xl mb-3">🚫</div>
                <h4 className="font-bold mb-2">Filtro de Bots</h4>
                <p className="text-sm text-gray-600">Identificamos e removemos avaliações automatizadas</p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="text-3xl mb-3">👥</div>
                <h4 className="font-bold mb-2">Análise de Perfis</h4>
                <p className="text-sm text-gray-600">Verificamos padrões suspeitos em avaliadores</p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-bold mb-2">Dados Cruzados</h4>
                <p className="text-sm text-gray-600">Comparamos com múltiplas fontes de informação</p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="text-3xl mb-3">🔍</div>
                <h4 className="font-bold mb-2">Verificação Manual</h4>
                <p className="text-sm text-gray-600">Revisão humana de casos suspeitos</p>
              </div>
            </div>
          </div>
        </section>

        {/* Transparência */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">💎 Compromisso com a Transparência</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Investimento Próprio</h4>
                    <p className="text-gray-600 text-sm">Usamos nosso próprio dinheiro para testar os restaurantes</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Sem Conflito de Interesses</h4>
                    <p className="text-gray-600 text-sm">Não recebemos pagamentos dos restaurantes para melhorar posições</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Dados Públicos</h4>
                    <p className="text-gray-600 text-sm">Todos os critérios e metodologias são públicos e transparentes</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Atualizações Regulares</h4>
                    <p className="text-gray-600 text-sm">Rankings atualizados mensalmente com novos testes</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Transparência e confiança"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Nosso compromisso: verdade sempre</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
          <div className="text-4xl mb-4">🤝</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Tem Dúvidas Sobre Nossa Metodologia?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Estamos sempre abertos para esclarecer nosso processo. 
            Transparência é nossa marca registrada!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Fale Conosco
            </Link>
            <Link
              href="/ranking"
              className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Ver Rankings
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}