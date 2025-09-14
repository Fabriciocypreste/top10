'use client';

import { useState, useEffect } from 'react';
import { Star, Clock, DollarSign, Trophy, TrendingUp, Zap, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function App() {
  const [rankings, setRankings] = useState({
    topRated: [],
    fastestDelivery: [],
    bestValue: [],
    mostPopular: []
  });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
    fetchRankings();
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(['Todas as Categorias', ...data.categories]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchRankings = async () => {
    try {
      setLoading(true);
      const params = selectedCategory !== 'all' && selectedCategory !== 'Todas as Categorias' 
        ? `?category=${encodeURIComponent(selectedCategory)}` 
        : '';
      const response = await fetch(`/api/rankings${params}`);
      const data = await response.json();
      setRankings(data);
    } catch (error) {
      console.error('Error fetching rankings:', error);
    } finally {
      setLoading(false);
    }
  };

  const RestaurantCard = ({ restaurant, rank, icon, badgeColor = "bg-blue-500" }) => (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
        <div className="relative h-48">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          <div className={`absolute top-3 left-3 ${badgeColor} text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold`}>
            {icon}
            #{rank}
          </div>
          <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold">{restaurant.rating}</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 mb-1 truncate">{restaurant.name}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{restaurant.description}</p>
          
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

  const RankingSection = ({ title, restaurants, icon, badgeColor, description }) => (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className={`${badgeColor} p-3 rounded-xl text-white`}>
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.slice(0, 4).map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              rank={index + 1}
              icon={icon}
              badgeColor={badgeColor}
            />
          ))}
        </div>
      )}
      
      <div className="text-center mt-6">
        <Link 
          href={`/ranking?type=${title.toLowerCase().replace(/\s+/g, '-')}&category=${selectedCategory}`}
          className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg transition-colors"
        >
          Ver ranking completo
          <TrendingUp className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Os melhores restaurantes da cidade</p>
              </div>
            </div>
            <Link 
              href="/restaurants"
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Ver Todos
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600 to-orange-500 text-white py-20">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-6">
              Descubra os Melhores Restaurantes
              <span className="block text-yellow-300">de Vila Velha, ES</span>
            </h2>
            <p className="text-xl mb-8 text-red-100">
              Rankings atualizados diariamente com base em avaliações reais, tempo de entrega e popularidade
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                ⭐ +{rankings.topRated.length} restaurantes avaliados
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                🚀 Entregas em até 15 minutos
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                🏆 Rankings atualizados diariamente
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white shadow-sm py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <span className="text-gray-700 font-medium whitespace-nowrap">Filtrar por:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'Todas as Categorias' ? 'all' : category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-colors ${
                  (selectedCategory === 'all' && category === 'Todas as Categorias') || 
                  selectedCategory === category
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <RankingSection
          title="Mais Bem Avaliados"
          restaurants={rankings.topRated}
          icon={<Trophy className="h-6 w-6" />}
          badgeColor="bg-yellow-500"
          description="Os restaurantes com as melhores avaliações dos clientes"
        />

        <RankingSection
          title="Entrega Mais Rápida"
          restaurants={rankings.fastestDelivery}
          icon={<Zap className="h-6 w-6" />}
          badgeColor="bg-green-500"
          description="Para quando você tem pressa e quer qualidade"
        />

        <RankingSection
          title="Melhor Custo-Benefício"
          restaurants={rankings.bestValue}
          icon={<DollarSign className="h-6 w-6" />}
          badgeColor="bg-blue-500"
          description="Deliciosos e com entregas mais baratas"
        />

        <RankingSection
          title="Mais Populares"
          restaurants={rankings.mostPopular}
          icon={<Heart className="h-6 w-6" />}
          badgeColor="bg-purple-500"
          description="Os favoritos de Vila Velha com mais pedidos"
        />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-500 p-2 rounded-xl">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Top iFood Vila Velha</h3>
              </div>
              <p className="text-gray-400">
                Seu guia definitivo para os melhores restaurantes de Vila Velha, ES. 
                Rankings atualizados diariamente com base em dados reais.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Rankings</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/ranking?type=top-rated" className="hover:text-white">Mais Bem Avaliados</Link></li>
                <li><Link href="/ranking?type=fastest" className="hover:text-white">Entrega Mais Rápida</Link></li>
                <li><Link href="/ranking?type=best-value" className="hover:text-white">Melhor Custo-Benefício</Link></li>
                <li><Link href="/ranking?type=popular" className="hover:text-white">Mais Populares</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Vila Velha, ES</h4>
              <p className="text-gray-400 text-sm mb-4">
                Cobrimos toda a região de Vila Velha incluindo Centro, Praia da Costa, 
                Itapoã, Paul, Glória e adjacências.
              </p>
              <p className="text-gray-400 text-sm">
                📍 Baseado em dados do iFood<br />
                📊 Atualizado diariamente<br />
                ⭐ Rankings reais e imparciais
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 mt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Top iFood Vila Velha. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}