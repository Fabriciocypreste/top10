'use client';

import { Heart, Frown, Lightbulb, Users, Star, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function MinhaJornadaPage() {
  const timeline = [
    {
      year: "2019",
      title: "A Primeira Decepção",
      description: "Pedi uma pizza com nota 4.8 no iFood. Chegou fria, sem molho e com ingredientes ruins. Foi quando percebi que algo estava errado.",
      icon: <Frown className="h-6 w-6" />,
      color: "bg-red-500",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    },
    {
      year: "2020",
      title: "Pandemia e Mais Frustração",
      description: "Com o lockdown, passei a pedir mais delivery. As decepções se multiplicaram: hambúrguer sem sabor, sushi com peixe duvidoso, marmita fria.",
      icon: <Frown className="h-6 w-6" />,
      color: "bg-orange-500",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
    },
    {
      year: "2021",
      title: "Começando a Investigar",
      description: "Decidi testar sistemicamente os restaurantes. Comecei a documentar: fotos, horários, preços, qualidade real vs expectativa.",
      icon: <Lightbulb className="h-6 w-6" />,
      color: "bg-yellow-500",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    },
    {
      year: "2022",
      title: "Compartilhando com Amigos",
      description: "Meus amigos começaram a me perguntar: 'onde tem uma pizza boa de verdade?', 'qual hambúrguer vale a pena?'. Virei o consultor gastronômico da turma.",
      icon: <Users className="h-6 w-6" />,
      color: "bg-blue-500",
      image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df"
    },
    {
      year: "2023",
      title: "Nascimento da Ideia",
      description: "Percebi que não era só eu que passava por isso. Muita gente estava sendo enganada por avaliações falsas e fotos mentirosas.",
      icon: <Star className="h-6 w-6" />,
      color: "bg-purple-500",
      image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252"
    },
    {
      year: "2024",
      title: "Top iFood Vila Velha",
      description: "Criei este projeto para ajudar outras pessoas a não passarem pela mesma frustração. Um guia real, honesto e sem maquiagem.",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "bg-green-500",
      image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5"
    }
  ];

  const experiences = [
    {
      title: "A Pizza dos Sonhos que Virou Pesadelo",
      description: "Era sábado à noite, 2019. Vi uma pizzaria com 4.9 estrelas e 500+ avaliações. As fotos eram incríveis: pizza com borda recheada, queijo derretendo, ingredientes frescos. Paguei R$ 65 numa pizza grande. Quando chegou, parecia que tinha sido feita há horas: massa dura, queijo borrachudo, calabresa questionável. Foi aí que tudo começou.",
      lesson: "Aprendi que fotos bonitas não garantem qualidade real.",
      emoji: "🍕😤"
    },
    {
      title: "O Hambúrguer de R$ 40 que Era um Lanche de R$ 10",
      description: "Durante a pandemia, pedi um 'hambúrguer artesanal premium' que custou R$ 40. A descrição falava de carne angus, pão brioche, molhos especiais. Chegou um lanche simples, carne ressecada, pão comum, alface murcha. Me senti completamente enganado.",
      lesson: "Descrições pomposas nem sempre correspondem à realidade.",
      emoji: "🍔💸"
    },
    {
      title: "A Moqueca que Me Converteu",
      description: "Depois de tantas decepções, quase desisti do iFood. Mas uma amiga insistiu: 'testa a Atlântica, é diferente'. Relutante, pedi uma moqueca. Quando chegou, era exatamente como prometido: peixe fresco, tempero capixaba autêntico, pirão na medida. Foi quando entendi que existem lugares bons de verdade.",
      lesson: "Existem restaurantes que honram suas promessas.",
      emoji: "🍤😍"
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
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Minha Jornada</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/como-funciona" className="text-gray-600 hover:text-gray-800">🔍 Como Funciona</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">📊 Top 10</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">ℹ️ Sobre</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">📞 Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">❤️</div>
          <h1 className="text-5xl font-bold mb-6">Minha Jornada</h1>
          <h2 className="text-2xl mb-6">De Cliente Frustrado a Defensor dos Consumidores</h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            A história real de como as decepções com delivery me levaram a criar este projeto
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">📅 A Linha do Tempo</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Cinco anos de experiências que me transformaram de consumidor ingênuo em defensor da transparência
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>
            
            {timeline.map((item, index) => (
              <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}>
                  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`${item.color} text-white p-2 rounded-full`}>
                        {item.icon}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-500">{item.year}</span>
                        <h3 className="font-bold text-gray-800">{item.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className={`${item.color} w-8 h-8 rounded-full flex items-center justify-center text-white font-bold z-10`}>
                    {item.year.slice(-2)}
                  </div>
                </div>
                
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="h-32 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experiências Marcantes */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">💔 As Experiências que Marcaram</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Três momentos que definiram minha visão sobre delivery e me motivaram a criar este projeto
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-start gap-6">
                  <div className="text-6xl">{exp.emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{exp.title}</h3>
                    <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                      {exp.description}
                    </p>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <p className="text-blue-800 font-medium">
                        💡 <strong>Lição aprendida:</strong> {exp.lesson}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Por Trás dos Rankings */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">🧠 Por Trás dos Rankings</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Como transformei minhas frustrações em um sistema objetivo de avaliação
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-bold mb-2">Dados, Não Opiniões</h4>
                <p className="text-gray-600 text-sm">
                  Cada avaliação é baseada em critérios objetivos e mensuráveis, não em gostos pessoais.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">💰</div>
                <h4 className="font-bold mb-2">Dinheiro Próprio</h4>
                <p className="text-gray-600 text-sm">
                  Invisto meu próprio dinheiro para testar os restaurantes. Sem parcerias, sem conflitos.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">📷</div>
                <h4 className="font-bold mb-2">Prova Visual</h4>
                <p className="text-gray-600 text-sm">
                  Documento tudo com fotos reais. Você vê exatamente como o prato chega.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">⏰</div>
                <h4 className="font-bold mb-2">Múltiplos Testes</h4>
                <p className="text-gray-600 text-sm">
                  Teste cada restaurante várias vezes, em horários diferentes, para ter certeza.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">🤝</div>
                <h4 className="font-bold mb-2">Comunidade</h4>
                <p className="text-gray-600 text-sm">
                  Escuto feedback da comunidade e incluo experiências de outros clientes reais.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <div className="text-3xl mb-3">🔄</div>
                <h4 className="font-bold mb-2">Sempre Atualizado</h4>
                <p className="text-gray-600 text-sm">
                  Rankings são revisados mensalmente. Restaurantes podem subir ou descer baseado na performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mensagem Pessoal */}
        <section className="text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-4xl mb-4">💌</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Uma Mensagem Pessoal
            </h3>
            <div className="text-gray-700 text-lg leading-relaxed space-y-4">
              <p>
                <strong>Se você chegou até aqui, provavelmente já passou por decepções parecidas com as minhas.</strong> 
                Sabe como é frustrante gastar seu dinheiro suado numa comida que não vale a pena.
              </p>
              <p>
                Este projeto não é perfeito, mas é honesto. Não tenho interesse em enganar ninguém - 
                já fui enganado demais para fazer isso com outros.
              </p>
              <p className="text-red-600 font-semibold">
                Meu compromisso é simples: se eu não recomendaria para um amigo, não vou recomendar para você.
              </p>
              <p>
                Juntos, podemos pressionar os restaurantes a melhorarem e valorizar quem realmente se dedica a fazer comida boa.
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600 italic">
                "A melhor vingança contra quem nos decepcionou é ajudar outros a não passarem pelo mesmo." 
              </p>
              <p className="text-gray-500 text-sm mt-2">- Criador do Top iFood Vila Velha</p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/ranking"
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Ver Rankings Honestos
              </Link>
              <Link
                href="/contact"
                className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Compartilhe Sua História
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}