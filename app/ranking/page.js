'use client';

import { useState, useEffect } from 'react';
import { Trophy, Star, Clock, DollarSign, MapPin, Award, TrendingUp, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function RankingPage() {
  const [topRestaurants, setTopRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopRestaurants();
  }, []);

  const fetchTopRestaurants = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/rankings');
      const data = await response.json();
      // Pegar os top 10 restaurantes mais bem avaliados
      setTopRestaurants(data.topRated.slice(0, 10));
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const getExplanationText = (restaurant, position) => {
    const explanations = {
      1: {
        title: "🏆 CAMPEÃO ABSOLUTO",
        text: `${restaurant.name} conquistou o primeiro lugar com uma combinação perfeita de qualidade excepcional e preço justo. Com ${restaurant.rating} estrelas e mais de ${restaurant.reviewCount} avaliações, demonstra consistência no sabor, ingredientes frescos e atendimento impecável. A taxa de entrega de R$ ${restaurant.deliveryFee.toFixed(2)} é competitiva para a qualidade oferecida, tornando-se a melhor opção custo-benefício de Vila Velha.`
      },
      2: {
        title: "🥈 VICE-CAMPEÃO",
        text: `Em segundo lugar, ${restaurant.name} se destaca pela excelência gastronômica e valor agregado. Com ${restaurant.rating} estrelas, oferece pratos de alta qualidade com ingredientes premium. O tempo de entrega de ${restaurant.deliveryTime} é respeitado consistentemente, e mesmo com taxa de R$ ${restaurant.deliveryFee.toFixed(2)}, o custo-benefício permanece excelente devido à generosidade das porções e sabor incomparável.`
      },
      3: {
        title: "🥉 TERCEIRO COLOCADO",
        text: `${restaurant.name} completa o pódio com uma proposta sólida de qualidade e acessibilidade. A nota ${restaurant.rating} reflete a satisfação dos ${restaurant.reviewCount} clientes que valorizam tanto o sabor quanto o preço justo. Com entrega em ${restaurant.deliveryTime} e taxa de apenas R$ ${restaurant.deliveryFee.toFixed(2)}, oferece uma das melhores relações custo-benefício da cidade.`
      }
    };

    if (position <= 3) {
      return explanations[position];
    }

    // Para posições 4-10, gerar explicações dinâmicas
    const reasons = [];
    
    if (restaurant.rating >= 4.5) {
      reasons.push("alta qualidade dos pratos");
    }
    if (restaurant.deliveryFee <= 5.0) {
      reasons.push("taxa de entrega acessível");
    }
    if (parseInt(restaurant.deliveryTime.split('-')[0]) <= 30) {
      reasons.push("entrega rápida");
    }
    if (restaurant.reviewCount >= 500) {
      reasons.push("aprovação consistente dos clientes");
    }
    if (restaurant.totalOrders >= 3000) {
      reasons.push("alta popularidade");
    }

    const costBenefit = restaurant.deliveryFee <= 4.0 ? "excelente" : 
                       restaurant.deliveryFee <= 6.0 ? "muito bom" : "bom";

    return {
      title: `#${position} DESTAQUE`,
      text: `${restaurant.name} ocupa a ${position}ª posição com ${restaurant.rating} estrelas, conquistadas através de ${reasons.join(", ")}. Com mais de ${restaurant.reviewCount} avaliações, mantém padrão de qualidade elevado. A entrega em ${restaurant.deliveryTime} por R$ ${restaurant.deliveryFee.toFixed(2)} oferece um custo-benefício ${costBenefit}, justificando sua posição entre os melhores de Vila Velha.`
    };
  };

  const getRankingColor = (position) => {
    if (position === 1) return "from-yellow-400 to-yellow-600";
    if (position === 2) return "from-gray-300 to-gray-500";
    if (position === 3) return "from-amber-600 to-amber-800";
    if (position <= 5) return "from-blue-500 to-blue-700";
    return "from-green-500 to-green-700";
  };

  const getRankingIcon = (position) => {
    if (position === 1) return <Trophy className="h-8 w-8" />;
    if (position === 2) return <Award className="h-8 w-8" />;
    if (position === 3) return <Star className="h-8 w-8" />;
    return <CheckCircle className="h-8 w-8" />;
  };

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
                <p className="text-gray-600 text-sm">Top 10 Ranking Oficial</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">Especialidades</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">Quem Somos</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-5xl font-bold mb-4">Top 10 Melhores Restaurantes</h1>
          <h2 className="text-2xl mb-6">Vila Velha, Espírito Santo</h2>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Ranking oficial baseado em qualidade, custo-benefício, avaliações reais dos clientes 
            e análise criteriosa de cada estabelecimento
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-white/20 px-6 py-3 rounded-full">
            <TrendingUp className="h-5 w-5" />
            <span className="font-semibold">Atualizado diariamente</span>
          </div>
        </div>
      </section>

      {/* Ranking List */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="space-y-8">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-8 animate-pulse">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
                  <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-20 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {topRestaurants.map((restaurant, index) => {
              const position = index + 1;
              const explanation = getExplanationText(restaurant, position);
              
              return (
                <div key={restaurant.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Header com posição */}
                  <div className={`bg-gradient-to-r ${getRankingColor(position)} text-white p-4`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-white/20 p-3 rounded-full">
                          {getRankingIcon(position)}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold">#{position}</h3>
                          <p className="text-white/90">{explanation.title}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-2xl font-bold">
                          <Star className="h-8 w-8 text-yellow-300 fill-current" />
                          {restaurant.rating}
                        </div>
                        <p className="text-white/90">{restaurant.reviewCount} avaliações</p>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-start gap-8">
                      {/* Logo */}
                      <div className="flex-shrink-0">
                        <div className="relative w-32 h-32 rounded-xl overflow-hidden border-4 border-gray-100">
                          <Image
                            src={restaurant.logoUrl}
                            alt={`${restaurant.name} logo`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>

                      {/* Restaurant Info */}
                      <div className="flex-1">
                        <div className="mb-4">
                          <h2 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h2>
                          <p className="text-gray-600 text-lg">{restaurant.description}</p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                          <div className="bg-yellow-50 p-4 rounded-lg text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                              <Star className="h-5 w-5 text-yellow-500 fill-current" />
                              <span className="text-2xl font-bold text-yellow-600">{restaurant.rating}</span>
                            </div>
                            <p className="text-sm text-gray-600">Avaliação</p>
                          </div>
                          
                          <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                              <Clock className="h-5 w-5 text-blue-500" />
                              <span className="text-lg font-bold text-blue-600">{restaurant.deliveryTime}</span>
                            </div>
                            <p className="text-sm text-gray-600">Entrega</p>
                          </div>
                          
                          <div className="bg-green-50 p-4 rounded-lg text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                              <DollarSign className="h-5 w-5 text-green-500" />
                              <span className="text-lg font-bold text-green-600">R$ {restaurant.deliveryFee.toFixed(2)}</span>
                            </div>
                            <p className="text-sm text-gray-600">Taxa</p>
                          </div>
                          
                          <div className="bg-purple-50 p-4 rounded-lg text-center">
                            <div className="flex items-center justify-center gap-1 mb-2">
                              <TrendingUp className="h-5 w-5 text-purple-500" />
                              <span className="text-lg font-bold text-purple-600">{restaurant.totalOrders.toLocaleString()}</span>
                            </div>
                            <p className="text-sm text-gray-600">Pedidos</p>
                          </div>
                        </div>

                        {/* Category and Location */}
                        <div className="flex items-center gap-4 mb-6">
                          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                            {restaurant.category}
                          </span>
                          <div className="flex items-center gap-1 text-gray-500 text-sm">
                            <MapPin className="h-4 w-4" />
                            <span>{restaurant.address.split(',')[1]?.trim()}</span>
                          </div>
                        </div>

                        {/* Explanation */}
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            Por que está em #{position}?
                          </h4>
                          <p className="text-gray-700 leading-relaxed">{explanation.text}</p>
                        </div>

                        {/* Popular Dishes */}
                        {restaurant.popularDishes && (
                          <div className="mt-4">
                            <h5 className="font-semibold text-gray-800 mb-2">Pratos Mais Pedidos:</h5>
                            <div className="flex flex-wrap gap-2">
                              {restaurant.popularDishes.map((dish, idx) => (
                                <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                  {dish}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Button */}
                        <div className="mt-6 flex gap-4">
                          <Link
                            href={`/restaurant/${restaurant.id}`}
                            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                          >
                            Ver Detalhes
                          </Link>
                          <a
                            href={`https://www.ifood.com.br/delivery/vila-velha-es/restaurante/${restaurant.name.toLowerCase().replace(/\s+/g, '-')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                          >
                            Pedir no iFood
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Statistics Section */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">📊 Estatísticas do Top 10</h3>
          
          {!loading && topRestaurants.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500 mb-2">
                  {(topRestaurants.reduce((acc, r) => acc + r.rating, 0) / topRestaurants.length).toFixed(1)}
                </div>
                <p className="text-gray-600">Nota Média</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">
                  {Math.round(topRestaurants.reduce((acc, r) => acc + parseInt(r.deliveryTime.split('-')[0]), 0) / topRestaurants.length)}min
                </div>
                <p className="text-gray-600">Tempo Médio</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">
                  R$ {(topRestaurants.reduce((acc, r) => acc + r.deliveryFee, 0) / topRestaurants.length).toFixed(2)}
                </div>
                <p className="text-gray-600">Taxa Média</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500 mb-2">
                  {topRestaurants.reduce((acc, r) => acc + r.totalOrders, 0).toLocaleString()}
                </div>
                <p className="text-gray-600">Total de Pedidos</p>
              </div>
            </div>
          )}
        </div>

        {/* Methodology */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">🔍 Nossa Metodologia</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Critérios de Avaliação:</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Avaliação média dos clientes (40%)</li>
                <li>• Número de avaliações (20%)</li>
                <li>• Tempo de entrega (15%)</li>
                <li>• Custo-benefício (15%)</li>
                <li>• Total de pedidos (10%)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Fontes de Dados:</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Dados oficiais do iFood</li>
                <li>• Avaliações verificadas de clientes</li>
                <li>• Análise de desempenho histórico</li>
                <li>• Pesquisa de satisfação local</li>
                <li>• Monitoramento contínuo</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}