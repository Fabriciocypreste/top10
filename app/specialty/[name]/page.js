'use client';

import { useState, useEffect } from 'react';
import { Trophy, Award, Star, Clock, DollarSign, MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function SpecialtyDetailPage({ params }) {
  const [specialtyRanking, setSpecialtyRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const specialtyName = decodeURIComponent(params.name);

  useEffect(() => {
    fetchSpecialtyRanking();
  }, [specialtyName]);

  const fetchSpecialtyRanking = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/specialty-rankings?specialty=${encodeURIComponent(specialtyName)}`);
      const data = await response.json();
      setSpecialtyRanking(data.restaurants || []);
    } catch (error) {
      console.error('Error fetching specialty ranking:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSpecialtyIcon = (specialty) => {
    const icons = {
      'Melhor Pizza': '🍕',
      'Melhor Hambúrguer': '🍔',
      'Melhor Moqueca': '🍤',
      'Melhor Açaí': '🍇',
      'Melhor Coxinha': '🥟',
      'Melhor Empada': '🥧',
      'Melhor Sushi': '🍣',
      'Melhor Picanha': '🥩',
      'Melhor Batata Frita': '🍟',
      'Melhor Lasagna': '🍝'
    };
    return icons[specialty] || '🏆';
  };

  const getSpecialtyColor = (specialty) => {
    const colors = {
      'Melhor Pizza': 'from-red-500 to-orange-500',
      'Melhor Hambúrguer': 'from-yellow-500 to-red-500',
      'Melhor Moqueca': 'from-blue-500 to-teal-500',
      'Melhor Açaí': 'from-purple-500 to-pink-500',
      'Melhor Coxinha': 'from-yellow-500 to-orange-500',
      'Melhor Empada': 'from-amber-500 to-yellow-500',
      'Melhor Sushi': 'from-green-500 to-teal-500',
      'Melhor Picanha': 'from-red-600 to-red-800',
      'Melhor Batata Frita': 'from-yellow-400 to-orange-400',
      'Melhor Lasagna': 'from-green-600 to-red-600'
    };
    return colors[specialty] || 'from-gray-500 to-gray-700';
  };

  const RestaurantCard = ({ restaurant, rank }) => (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
        <div className="relative h-48">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          <div className={`absolute top-3 left-3 ${
            rank === 1 ? 'bg-yellow-500' : 
            rank === 2 ? 'bg-gray-400' : 
            rank === 3 ? 'bg-amber-600' : 'bg-blue-500'
          } text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold`}>
            <Trophy className="h-4 w-4" />
            #{rank}
          </div>
          <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold">{restaurant.rating}</span>
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="font-bold text-lg text-gray-800 mb-2 truncate">{restaurant.name}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2 h-10">{restaurant.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span>R$ {restaurant.deliveryFee.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {restaurant.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin className="h-3 w-3" />
              <span>{restaurant.address.split(',')[1]?.trim()}</span>
            </div>
          </div>
          
          {restaurant.popularDishes && (
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Especialidade:</p>
              <p className="text-sm font-medium text-gray-700">{restaurant.popularDishes[0]}</p>
            </div>
          )}
          
          <div className="mt-3 flex justify-between items-center text-xs text-gray-500">
            <span>{restaurant.reviewCount} avaliações</span>
            <span>{restaurant.totalOrders.toLocaleString()} pedidos</span>
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/specialties" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft className="h-5 w-5" />
                <span>Voltar às Especialidades</span>
              </Link>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">Quem Somos</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${getSpecialtyColor(specialtyName)} text-white py-20`}>
        <div className="container mx-auto px-4 text-center">
          <div className="text-8xl mb-6">
            {getSpecialtyIcon(specialtyName)}
          </div>
          <h1 className="text-5xl font-bold mb-4">{specialtyName}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Os melhores estabelecimentos de Vila Velha especializados em {specialtyName.toLowerCase()}. 
            Ranking baseado em avaliações reais dos clientes e dados do iFood.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
            <Trophy className="h-5 w-5" />
            <span>{specialtyRanking.length} estabelecimento{specialtyRanking.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse"></div>
            ))}
          </div>
        ) : specialtyRanking.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-4">
              Nenhum restaurante encontrado
            </h3>
            <p className="text-gray-500 mb-6">
              Ainda não temos restaurantes cadastrados na categoria {specialtyName}.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Sugerir Restaurante
            </Link>
          </div>
        ) : (
          <>
            {/* Podium Section */}
            {specialtyRanking.length >= 3 && (
              <section className="mb-16">
                <div className="bg-white rounded-xl shadow-sm p-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                    🏆 Pódio - {specialtyName}
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto">
                    {/* 2nd Place */}
                    <div className="text-center order-1 md:order-1">
                      <div className="relative mb-6">
                        <div className="bg-gray-300 text-gray-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
                          2°
                        </div>
                        <div className="absolute -top-2 -right-2">
                          <Star className="h-6 w-6 text-gray-400 fill-current" />
                        </div>
                      </div>
                      <div className="bg-gray-100 rounded-xl p-6">
                        <h3 className="font-bold text-xl text-gray-800 mb-2">{specialtyRanking[1].name}</h3>
                        <div className="flex items-center justify-center gap-1 mb-3">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          <span className="font-bold text-lg">{specialtyRanking[1].rating}</span>
                          <span className="text-gray-500 text-sm">({specialtyRanking[1].reviewCount})</span>
                        </div>
                        <p className="text-sm text-gray-600">{specialtyRanking[1].popularDishes?.[0]}</p>
                      </div>
                    </div>

                    {/* 1st Place */}
                    <div className="text-center order-2 md:order-2">
                      <div className="relative mb-6">
                        <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-yellow-900 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-4xl font-bold shadow-lg">
                          1°
                        </div>
                        <div className="absolute -top-3 -right-3">
                          <Trophy className="h-8 w-8 text-yellow-500 fill-current" />
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-3 border-yellow-300 rounded-xl p-8">
                        <h3 className="font-bold text-2xl text-gray-800 mb-3">{specialtyRanking[0].name}</h3>
                        <div className="flex items-center justify-center gap-1 mb-4">
                          <Star className="h-6 w-6 text-yellow-400 fill-current" />
                          <span className="font-bold text-2xl">{specialtyRanking[0].rating}</span>
                          <span className="text-gray-500">({specialtyRanking[0].reviewCount})</span>
                        </div>
                        <p className="text-gray-700 font-medium mb-2">{specialtyRanking[0].popularDishes?.[0]}</p>
                        <p className="text-sm text-gray-600">{specialtyRanking[0].totalOrders.toLocaleString()} pedidos</p>
                      </div>
                    </div>

                    {/* 3rd Place */}
                    <div className="text-center order-3 md:order-3">
                      <div className="relative mb-6">
                        <div className="bg-gradient-to-br from-amber-600 to-amber-800 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
                          3°
                        </div>
                        <div className="absolute -top-2 -right-2">
                          <Award className="h-6 w-6 text-amber-600 fill-current" />
                        </div>
                      </div>
                      <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
                        <h3 className="font-bold text-xl text-gray-800 mb-2">{specialtyRanking[2].name}</h3>
                        <div className="flex items-center justify-center gap-1 mb-3">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          <span className="font-bold text-lg">{specialtyRanking[2].rating}</span>
                          <span className="text-gray-500 text-sm">({specialtyRanking[2].reviewCount})</span>
                        </div>
                        <p className="text-sm text-gray-600">{specialtyRanking[2].popularDishes?.[0]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Full Ranking */}
            <section>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Ranking Completo</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {specialtyRanking.map((restaurant, index) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    rank={index + 1}
                  />
                ))}
              </div>
            </section>

            {/* Statistics */}
            <section className="mt-16">
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                  📊 Estatísticas - {specialtyName}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-500 mb-2">
                      {specialtyRanking.length}
                    </div>
                    <p className="text-gray-600">Estabelecimentos</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-500 mb-2">
                      {(specialtyRanking.reduce((acc, r) => acc + r.rating, 0) / specialtyRanking.length).toFixed(1)}
                    </div>
                    <p className="text-gray-600">Nota Média</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-500 mb-2">
                      {Math.round(specialtyRanking.reduce((acc, r) => acc + parseInt(r.deliveryTime.split('-')[0]), 0) / specialtyRanking.length)}min
                    </div>
                    <p className="text-gray-600">Tempo Médio</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500 mb-2">
                      R$ {(specialtyRanking.reduce((acc, r) => acc + r.deliveryFee, 0) / specialtyRanking.length).toFixed(2)}
                    </div>
                    <p className="text-gray-600">Taxa Média</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Call to Action */}
      <section className={`bg-gradient-to-r ${getSpecialtyColor(specialtyName)} text-white py-12`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Conhece algum lugar que deveria estar aqui?</h2>
          <p className="text-white/90 mb-6">
            Ajude-nos a manter o ranking sempre atualizado sugerindo novos estabelecimentos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="bg-white text-gray-800 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Sugerir Restaurante
            </Link>
            <Link 
              href="/specialties"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-800 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Ver Outras Especialidades
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}