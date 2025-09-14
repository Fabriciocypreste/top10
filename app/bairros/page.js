'use client';

import { useState, useEffect } from 'react';
import { MapPin, Star, Clock, DollarSign, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function BairrosPage() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('all');
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [neighborhoodRankings, setNeighborhoodRankings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNeighborhoods();
    fetchNeighborhoodRankings();
  }, []);

  const fetchNeighborhoods = async () => {
    try {
      const response = await fetch('/api/neighborhoods');
      const data = await response.json();
      setNeighborhoods(['Todos os Bairros', ...data.neighborhoods]);
    } catch (error) {
      console.error('Error fetching neighborhoods:', error);
    }
  };

  const fetchNeighborhoodRankings = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/neighborhood-rankings');
      const data = await response.json();
      setNeighborhoodRankings(data.neighborhoodRankings);
    } catch (error) {
      console.error('Error fetching neighborhood rankings:', error);
    } finally {
      setLoading(false);
    }
  };

  const neighborhoodInfo = {
    "Praia da Costa": {
      description: "Bairro nobre com vista para o mar, concentra restaurantes sofisticados e especializados em frutos do mar.",
      characteristics: ["Restaurantes premium", "Vista para o mar", "Frutos do mar frescos", "Ambiente sofisticado"],
      deliveryRange: "R$ 5,99 - R$ 8,99",
      averageTime: "35-50 min",
      specialty: "Frutos do mar e culinária italiana",
      color: "from-blue-500 to-teal-500",
      icon: "🌊"
    },
    "Centro": {
      description: "Coração comercial de Vila Velha, oferece variedade gastronômica com opções para todos os bolsos.",
      characteristics: ["Grande variedade", "Preços acessíveis", "Entrega rápida", "Tradicionais"],
      deliveryRange: "R$ 2,99 - R$ 6,99",
      averageTime: "20-35 min",
      specialty: "Comida caseira e pizzarias tradicionais",
      color: "from-red-500 to-orange-500",
      icon: "🏙️"
    },
    "Itapoã": {
      description: "Bairro residencial próximo à praia, conhecido por churrascarias e restaurantes familiares.",
      characteristics: ["Ambiente familiar", "Churrascarias", "Pratos generosos", "Tradição"],
      deliveryRange: "R$ 6,99 - R$ 8,99",
      averageTime: "40-55 min",
      specialty: "Carnes e pratos executivos",
      color: "from-green-500 to-emerald-500",
      icon: "🏖️"
    },
    "Glória": {
      description: "Bairro jovem e moderno, berço das hamburgerias gourmet e estabelecimentos descolados.",
      characteristics: ["Ambiente jovem", "Hamburgerias gourmet", "Inovação", "Descontraído"],
      deliveryRange: "R$ 3,99 - R$ 5,99",
      averageTime: "25-40 min",
      specialty: "Hambúrgueres artesanais e fast food premium",
      color: "from-purple-500 to-pink-500",
      icon: "🍔"
    },
    "Paul": {
      description: "Bairro tradicional que preserva a culinária caseira capixaba com estabelecimentos familiares.",
      characteristics: ["Tradição familiar", "Comida caseira", "Preços justos", "Receitas antigas"],
      deliveryRange: "R$ 2,99 - R$ 4,99",
      averageTime: "20-30 min",
      specialty: "Salgados caseiros e comida tradicional",
      color: "from-yellow-500 to-orange-500",
      icon: "🏠"
    }
  };

  const getCurrentNeighborhoodData = () => {
    if (selectedNeighborhood === 'all' || selectedNeighborhood === 'Todos os Bairros') {
      return null;
    }
    return {
      name: selectedNeighborhood,
      restaurants: neighborhoodRankings[selectedNeighborhood] || [],
      info: neighborhoodInfo[selectedNeighborhood] || {}
    };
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
          <div className="absolute top-3 left-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
            <MapPin className="h-4 w-4" />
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
          
          <div className="flex justify-between items-center">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {restaurant.category}
            </span>
            <span className="text-xs text-gray-500">
              {restaurant.reviewCount} avaliações
            </span>
          </div>
        </div>
      </div>
    </Link>
  );

  const currentData = getCurrentNeighborhoodData();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Rankings por Bairro</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">🏆 Especialidades</Link>
              <Link href="/fotos-reais" className="text-gray-600 hover:text-gray-800">📷 Fotos Reais</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">📊 Top 10</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">ℹ️ Sobre</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${currentData ? currentData.info.color : 'from-indigo-600 to-purple-600'} text-white py-20`}>
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">
            {currentData ? currentData.info.icon : '🗺️'}
          </div>
          <h1 className="text-5xl font-bold mb-6">
            {currentData ? `Melhores de ${currentData.name}` : 'Rankings por Bairro'}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {currentData 
              ? currentData.info.description
              : 'Descubra os melhores restaurantes de cada região de Vila Velha, ES'
            }
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Neighborhood Selector */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <MapPin className="h-5 w-5 text-gray-500" />
            <span className="text-gray-700 font-medium whitespace-nowrap">Escolha o bairro:</span>
            {neighborhoods.map((neighborhood) => (
              <button
                key={neighborhood}
                onClick={() => setSelectedNeighborhood(neighborhood === 'Todos os Bairros' ? 'all' : neighborhood)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-colors ${
                  (selectedNeighborhood === 'all' && neighborhood === 'Todos os Bairros') || 
                  selectedNeighborhood === neighborhood
                    ? 'bg-indigo-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {neighborhood === 'Todos os Bairros' ? '🗺️ ' + neighborhood : neighborhoodInfo[neighborhood]?.icon + ' ' + neighborhood}
              </button>
            ))}
          </div>
        </div>

        {/* Neighborhood Overview */}
        {currentData && (
          <div className="mb-12">
            <section className={`bg-gradient-to-r ${currentData.info.color} text-white rounded-xl p-8 mb-8`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">{currentData.name}</h2>
                  <p className="text-lg text-white/90 mb-6">{currentData.info.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">⏱️ Tempo Médio</h4>
                      <p className="text-white/90">{currentData.info.averageTime}</p>
                    </div>
                    <div className="bg-white/20 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">💰 Faixa de Entrega</h4>
                      <p className="text-white/90">{currentData.info.deliveryRange}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-4">🎯 Características do Bairro</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {currentData.info.characteristics?.map((char, index) => (
                      <div key={index} className="bg-white/20 p-3 rounded-lg text-center">
                        <span className="text-sm font-medium">{char}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 bg-white/20 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">🍽️ Especialidade Local</h4>
                    <p className="text-white/90">{currentData.info.specialty}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* All Neighborhoods Overview */}
        {selectedNeighborhood === 'all' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {Object.entries(neighborhoodInfo).map(([name, info]) => (
              <div key={name} className={`bg-gradient-to-br ${info.color} text-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer`}
                   onClick={() => setSelectedNeighborhood(name)}>
                <div className="text-4xl mb-3">{info.icon}</div>
                <h3 className="text-xl font-bold mb-3">{name}</h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">{info.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{info.averageTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    <span>{info.deliveryRange}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-xs text-white/80">
                    <strong>Especialidade:</strong> {info.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Restaurants List */}
        {currentData && currentData.restaurants.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                🏆 Top Restaurantes - {currentData.name}
              </h2>
              <div className="text-gray-600">
                {currentData.restaurants.length} restaurante{currentData.restaurants.length !== 1 ? 's' : ''}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentData.restaurants.map((restaurant, index) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    rank={index + 1}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Statistics */}
        {currentData && (
          <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              📊 Estatísticas - {currentData.name}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-500 mb-2">
                  {currentData.restaurants.length}
                </div>
                <p className="text-gray-600">Estabelecimentos</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500 mb-2">
                  {currentData.restaurants.length > 0 
                    ? (currentData.restaurants.reduce((acc, r) => acc + r.rating, 0) / currentData.restaurants.length).toFixed(1)
                    : '0.0'
                  }
                </div>
                <p className="text-gray-600">Nota Média</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">
                  {currentData.restaurants.length > 0
                    ? Math.round(currentData.restaurants.reduce((acc, r) => acc + parseInt(r.deliveryTime.split('-')[0]), 0) / currentData.restaurants.length) + 'min'
                    : '0min'
                  }
                </div>
                <p className="text-gray-600">Tempo Médio</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">
                  R$ {currentData.restaurants.length > 0
                    ? (currentData.restaurants.reduce((acc, r) => acc + r.deliveryFee, 0) / currentData.restaurants.length).toFixed(2)
                    : '0.00'
                  }
                </div>
                <p className="text-gray-600">Taxa Média</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            🗺️ Conhece um Bom Restaurante?
          </h3>
          <p className="text-gray-600 mb-6">
            Ajude-nos a mapear os melhores estabelecimentos de cada bairro de Vila Velha
          </p>
          <Link
            href="/contact"
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Sugerir Restaurante
          </Link>
        </div>
      </div>
    </div>
  );
}