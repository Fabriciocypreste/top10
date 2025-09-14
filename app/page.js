'use client';

import { useState, useEffect } from 'react';
import { Star, Clock, DollarSign, Trophy, TrendingUp, Zap, Heart, Award, MapPin, Phone, ChevronLeft, ChevronRight, Quote, Users, BarChart3, ThumbsUp, Crown, Upload, Vote, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import RankingVisual, { PodiumDisplay } from './components/RankingVisual';
import { MobileActionButtons } from './components/MobileApp';

export default function App() {
  const [rankings, setRankings] = useState({
    topRated: [],
    fastestDelivery: [],
    bestValue: [],
    mostPopular: []
  });
  const [specialtyRankings, setSpecialtyRankings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [weeklyVotingResults, setWeeklyVotingResults] = useState({ pizza: 234, burger: 189 });

  // Banners atualizados com novo texto
  const banners = [
    {
      id: 1,
      title: "Aqui não tem fake review: só comida de verdade! 🍕🍔🍰",
      subtitle: "Chega de cair em cilada!",
      description: "Comparo expectativa x realidade e mostro os lugares que realmente valem cada pedido.",
      buttonText: "👉 Ver o Ranking Agora",
      buttonLink: "/ranking",
      gradient: "from-red-600 to-orange-500",
      icon: "🎯"
    },
    {
      id: 2,
      title: "As fotos enganam? A gente mostra a real! 📷",
      subtitle: "Expectativa vs Realidade",
      description: "Compare as fotos do iFood com como realmente chega na sua casa",
      buttonText: "Ver Fotos Reais",
      buttonLink: "/fotos-reais",
      gradient: "from-green-500 to-teal-500",
      icon: "📷"
    },
    {
      id: 3,
      title: "🏆 Oscar da Comida - Dezembro 2024",
      subtitle: "Coxinha do Ano: Coxinha da Vovó",
      description: "Premiação mensal dos melhores pratos de Vila Velha",
      buttonText: "Ver Vencedores",
      buttonLink: "/melhor-do-mes",
      gradient: "from-yellow-500 to-amber-500",
      icon: "🏆"
    },
    {
      id: 4,
      title: "🎮 Você é #TimePizza ou #TimeHambúrguer?",
      subtitle: "Descubra seu perfil gastronômico",
      description: "Quiz divertido com recomendações personalizadas",
      buttonText: "Fazer Quiz",
      buttonLink: "/quiz",
      gradient: "from-purple-500 to-pink-500",
      icon: "🎮"
    },
    {
      id: 5,
      title: "🚨 Maiores Fiascos de Vila Velha",
      subtitle: "Modo Troll: Os que não prestam",
      description: "Lista dos maiores arrependimentos gastronômicos",
      buttonText: "Ver Fiascos",
      buttonLink: "/modo-troll",
      gradient: "from-gray-600 to-red-600",
      icon: "🚨"
    }
  ];

  // Depoimentos de "raiva do cliente"
  const rageTestimonials = [
    {
      id: 1,
      name: "Carlos M.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      title: "A Pizza que Virou Frisbee",
      story: "Cara, paguei R$ 65 numa pizza 'gourmet' que chegou mais dura que sola de sapato. Meu cachorro brincou com ela por 3 dias! 😂",
      category: "Pizza",
      rating: 1,
      emoji: "😤",
      date: "Dezembro 2024"
    },
    {
      id: 2,
      name: "Fernanda S.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b0e95b1d?w=150&h=150&fit=crop&crop=face",
      title: "O Hambúrguer Fantasma",
      story: "Pedi um X-Tudo e veio só o X. Fiquei 10 minutos procurando a carne igual Where's Wally! 🔍",
      category: "Hambúrguer",
      rating: 1.5,
      emoji: "🤯",
      date: "Dezembro 2024"
    },
    {
      id: 3,
      name: "Ricardo L.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      title: "A Marmita do Polo Norte",
      story: "A marmita chegou tão gelada que formou geada no arroz. Pensei que tinha pedido sorvete! ❄️",
      category: "Marmita",
      rating: 2,
      emoji: "🧊",
      date: "Novembro 2024"
    }
  ];

  // Estatísticas divertidas
  const funStats = [
    { icon: "😤", number: "500+", label: "Decepções Evitadas" },
    { icon: "💸", number: "R$ 50K", label: "Economia dos Usuários" },
    { icon: "🤤", number: "98%", label: "Taxa de Satisfação" },
    { icon: "📷", number: "200+", label: "Fotos Reais" },
    { icon: "🏆", number: "15", label: "Campeões Descobertos" },
    { icon: "🚨", number: "12", label: "Ciladas Identificadas" }
  ];

  useEffect(() => {
    fetchCategories();
    fetchRankings();
    fetchSpecialtyRankings();
  }, [selectedCategory]);

  // Auto-slide para banners
  useEffect(() => {
    const bannerInterval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    
    return () => clearInterval(bannerInterval);
  }, [banners.length]);

  // Auto-slide para depoimentos de raiva
  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % rageTestimonials.length);
    }, 4000);
    
    return () => clearInterval(testimonialInterval);
  }, [rageTestimonials.length]);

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

  const fetchSpecialtyRankings = async () => {
    try {
      const response = await fetch('/api/specialties');
      const data = await response.json();
      setSpecialtyRankings(data.specialties);
    } catch (error) {
      console.error('Error fetching specialties:', error);
    }
  };

  const nextBanner = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % rageTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + rageTestimonials.length) % rageTestimonials.length);
  };

  const RestaurantCard = ({ restaurant, rank, icon, badgeColor = "bg-blue-500", showPrice = true }) => (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
        <div className="relative h-48">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          <div className="absolute top-3 left-3">
            <RankingVisual position={rank} size="badge" />
          </div>
          <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold">{restaurant.rating}</span>
          </div>
          {showPrice && restaurant.averagePrice && (
            <div className="absolute bottom-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              R$ {restaurant.averagePrice.toFixed(2)}
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-gray-800 flex-1 pr-2 truncate">{restaurant.name}</h3>
            {restaurant.valeAPena && (
              <div className="text-xs">
                <span className="text-green-600 font-bold">{restaurant.valeAPena.sim}</span>
                <span className="text-gray-400">/</span>
                <span className="text-red-600">{restaurant.valeAPena.nao}</span>
                <div className="text-xs text-gray-500">vale a pena?</div>
              </div>
            )}
          </div>
          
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
          
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {restaurant.category}
            </span>
            <span className="text-xs text-gray-500">
              {restaurant.reviewCount} avaliações
            </span>
          </div>

          {/* Emoji Score */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-lg">
                {restaurant.rating >= 4.5 ? '🤤' : 
                 restaurant.rating >= 3.5 ? '😋' : 
                 restaurant.rating >= 2.5 ? '😐' : '🤮'}
              </span>
              <span className="text-xs text-gray-600">
                {restaurant.rating >= 4.5 ? 'Excelente' : 
                 restaurant.rating >= 3.5 ? 'Bom' : 
                 restaurant.rating >= 2.5 ? 'Sem Graça' : 'Decepção'}
              </span>
            </div>
            
            <div className="flex gap-1">
              <button className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold">
                👍 Vale
              </button>
              <button className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">
                👎 Não
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );

  const RankingSection = ({ title, restaurants, icon, badgeColor, description }) => (
    <section className="mb-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`${badgeColor} p-3 rounded-xl text-white`}>
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
      
      {/* Podium for top 3 */}
      {restaurants.length >= 3 && (
        <PodiumDisplay restaurants={restaurants} />
      )}
      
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
          href="/ranking"
          className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Ver Top 10 Completo
          <TrendingUp className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Action Buttons */}
      <MobileActionButtons />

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
                <p className="text-gray-600 text-sm">O Guia Real - Sem Fake Review</p>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-4 text-sm">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/fotos-reais" className="text-gray-600 hover:text-gray-800">📷 Fotos Reais</Link>
              <Link href="/quiz" className="text-gray-600 hover:text-gray-800">🎮 Quiz</Link>
              <Link href="/ranking" className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors">🏆 Top 10</Link>
              <Link href="/modo-troll" className="text-gray-600 hover:text-gray-800">🚨 Fiascos</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Banner Slider */}
      <section className="relative overflow-hidden">
        <div className="flex transition-transform duration-1000 ease-in-out" 
             style={{ transform: `translateX(-${currentBannerIndex * 100}%)` }}>
          {banners.map((banner, index) => (
            <div key={banner.id} className={`min-w-full bg-gradient-to-r ${banner.gradient} text-white py-20 flex-shrink-0`}>
              <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                  <div className="text-8xl mb-6 animate-pulse">{banner.icon}</div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">{banner.title}</h2>
                  <h3 className="text-xl md:text-2xl mb-4 text-white/90">{banner.subtitle}</h3>
                  <p className="text-lg md:text-xl mb-8 text-white/80">{banner.description}</p>
                  <Link 
                    href={banner.buttonLink}
                    className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-lg transition-colors"
                  >
                    {banner.buttonText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Banner Controls */}
        <button 
          onClick={prevBanner}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors z-20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={nextBanner}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors z-20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Banner Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBannerIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentBannerIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Quick Actions Mobile-Style */}
      <section className="bg-white py-6 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/fotos-reais" className="bg-green-50 hover:bg-green-100 p-4 rounded-xl text-center transition-colors">
              <div className="text-3xl mb-2">📷</div>
              <div className="font-bold text-sm text-green-700">Fotos Reais</div>
              <div className="text-xs text-gray-600">Expectativa vs Realidade</div>
            </Link>
            
            <Link href="/quiz" className="bg-purple-50 hover:bg-purple-100 p-4 rounded-xl text-center transition-colors">
              <div className="text-3xl mb-2">🎮</div>
              <div className="font-bold text-sm text-purple-700">Teste Paladar</div>
              <div className="text-xs text-gray-600">Descubra seu perfil</div>
            </Link>
            
            <Link href="/melhor-do-mes" className="bg-yellow-50 hover:bg-yellow-100 p-4 rounded-xl text-center transition-colors">
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-bold text-sm text-yellow-700">Oscar da Comida</div>
              <div className="text-xs text-gray-600">Melhores do mês</div>
            </Link>
            
            <Link href="/modo-troll" className="bg-red-50 hover:bg-red-100 p-4 rounded-xl text-center transition-colors">
              <div className="text-3xl mb-2">🚨</div>
              <div className="font-bold text-sm text-red-700">Maiores Fiascos</div>
              <div className="text-xs text-gray-600">Evite decepções</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section - Divertida */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🎉 Nosso Impacto Real</h2>
            <p className="text-gray-600">Números que mostram como estamos mudando o jogo em Vila Velha</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {funStats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-red-600 mb-2">{stat.number}</div>
                <p className="text-xs md:text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Votação da Semana */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🗳️ Votação da Semana</h2>
            <p className="text-gray-600">Pizza vs Hambúrguer - O que reina em Vila Velha?</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-red-50 to-yellow-50 rounded-xl p-6 border border-red-100">
              <div className="grid grid-cols-2 gap-6">
                <button className="bg-white hover:bg-red-50 p-6 rounded-xl text-center transition-colors border-2 border-red-200">
                  <div className="text-6xl mb-3">🍕</div>
                  <h3 className="font-bold text-lg text-gray-800">#TeamPizza</h3>
                  <div className="text-2xl font-bold text-red-500 mt-2">{weeklyVotingResults.pizza}</div>
                  <div className="text-sm text-gray-600">votos</div>
                </button>
                
                <button className="bg-white hover:bg-yellow-50 p-6 rounded-xl text-center transition-colors border-2 border-yellow-200">
                  <div className="text-6xl mb-3">🍔</div>
                  <h3 className="font-bold text-lg text-gray-800">#TeamBurger</h3>
                  <div className="text-2xl font-bold text-yellow-500 mt-2">{weeklyVotingResults.burger}</div>
                  <div className="text-sm text-gray-600">votos</div>
                </button>
              </div>
              
              <div className="text-center mt-6">
                <Link 
                  href="/quiz"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-yellow-500 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  🎯 Descobrir Meu Perfil
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-gray-100 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <span className="text-gray-700 font-medium whitespace-nowrap">🍽️ Categorias:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'Todas as Categorias' ? 'all' : category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-colors ${
                  (selectedCategory === 'all' && category === 'Todas as Categorias') || 
                  selectedCategory === category
                    ? 'bg-red-500 text-white'
                    : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Rankings com Ícones Divertidos */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🏆 Rankings Especiais</h2>
            <p className="text-gray-600">Encontre os campeões de cada categoria</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {specialtyRankings.slice(0, 10).map((specialty, index) => {
              const icons = {
                'Melhor Pizza': { emoji: '🍕', color: 'from-red-500 to-orange-500' },
                'Melhor Hambúrguer': { emoji: '🍔', color: 'from-yellow-500 to-red-500' },
                'Melhor Moqueca': { emoji: '🍤', color: 'from-blue-500 to-teal-500' },
                'Melhor Açaí': { emoji: '🍇', color: 'from-purple-500 to-pink-500' },
                'Melhor Coxinha': { emoji: '🥟', color: 'from-yellow-500 to-orange-500' },
                'Melhor Empada': { emoji: '🥧', color: 'from-amber-500 to-yellow-500' },
                'Melhor Sushi': { emoji: '🍣', color: 'from-green-500 to-teal-500' },
                'Melhor Picanha': { emoji: '🥩', color: 'from-red-600 to-red-800' },
                'Melhor Batata Frita': { emoji: '🍟', color: 'from-yellow-400 to-orange-400' },
                'Melhor Lasagna': { emoji: '🍝', color: 'from-green-600 to-red-600' }
              };
              
              const iconData = icons[specialty] || { emoji: '🏆', color: 'from-gray-500 to-gray-700' };
              
              return (
                <Link
                  key={specialty}
                  href={`/specialty/${encodeURIComponent(specialty)}`}
                  className={`bg-gradient-to-br ${iconData.color} text-white rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 group`}
                >
                  <div className="text-4xl mb-3 group-hover:animate-bounce">
                    {iconData.emoji}
                  </div>
                  <h3 className="font-semibold text-sm">{specialty}</h3>
                  <div className="text-xs mt-1 opacity-90">Campeão</div>
                </Link>
              );
            })}
          </div>
          
          <div className="text-center mt-8">
            <Link 
              href="/specialties"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Ver Todas as Especialidades
              <Award className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Rankings Content */}
      <main className="container mx-auto px-4 py-12">
        <RankingSection
          title="🏆 Mais Bem Avaliados"
          restaurants={rankings.topRated}
          icon={<Trophy className="h-6 w-6" />}
          badgeColor="bg-yellow-500"
          description="Os restaurantes que realmente entregam qualidade"
        />

        <RankingSection
          title="⚡ Entrega Mais Rápida"
          restaurants={rankings.fastestDelivery}
          icon={<Zap className="h-6 w-6" />}
          badgeColor="bg-green-500"
          description="Para quando a fome não pode esperar"
        />

        <RankingSection
          title="💰 Melhor Custo-Benefício"
          restaurants={rankings.bestValue}
          icon={<DollarSign className="h-6 w-6" />}
          badgeColor="bg-blue-500"
          description="Qualidade sem quebrar o orçamento"
        />
      </main>

      {/* Depoimentos de "Raiva do Cliente" */}
      <section className="bg-gradient-to-r from-orange-50 to-red-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">😤 Raiva do Cliente</h2>
            <p className="text-gray-600">Histórias reais de decepções gastronômicas (para você não passar pela mesma)</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonialIndex * 100}%)` }}
              >
                {rageTestimonials.map((testimonial) => (
                  <div key={testimonial.id} className="min-w-full flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-lg p-8 mx-4 border-2 border-orange-200">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            {testimonial.name}
                            <span className="text-2xl">{testimonial.emoji}</span>
                          </h4>
                          <p className="text-gray-600 text-sm">{testimonial.title}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <Quote className="h-8 w-8 text-orange-200 absolute -top-2 -left-2" />
                        <p className="text-gray-700 leading-relaxed text-lg italic mb-4 pl-6">
                          "{testimonial.story}"
                        </p>
                      </div>
                      
                      <div className="border-t pt-4 mt-4 bg-orange-50 rounded-lg p-3">
                        <p className="text-sm text-orange-600 font-medium">
                          🏪 Categoria: {testimonial.category}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{testimonial.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial Controls */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:bg-gray-50 p-3 rounded-full transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:bg-gray-50 p-3 rounded-full transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* Upload de Fotos Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">📸 Mostre a Real!</h2>
            <p className="text-gray-600">Envie fotos dos seus pedidos e ajude outros consumidores</p>
          </div>
          
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 text-center">
            <div className="text-6xl mb-4">📱</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Vire um Colaborador!</h3>
            <p className="text-gray-600 mb-6">
              Tire uma foto do seu pedido e mostre como realmente chegou. 
              Sua experiência pode ajudar milhares de pessoas!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Enviar Foto Real
              </button>
              <Link 
                href="/fotos-reais"
                className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                Ver Fotos da Galera
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-6 animate-bounce">🚀</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quer evitar decepções e descobrir só o que realmente vale a pena?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-red-100 max-w-3xl mx-auto">
            Junte-se à comunidade que está mudando o jogo do delivery em Vila Velha
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/ranking"
              className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              👉 Explorar os Melhores Lugares
            </Link>
            <Link 
              href="/quiz"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              🎮 Fazer Quiz do Paladar
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-500 p-2 rounded-xl">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Top iFood Vila Velha</h3>
              </div>
              <p className="text-gray-400 mb-4">
                O guia real do iFood em Vila Velha, ES. Recomendações honestas, sem maquiagem, 
                baseadas em experiências reais para você não cair em ciladas.
              </p>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Vila Velha, Espírito Santo</span>
              </div>
              <p className="text-gray-500 text-xs mt-2">
                👉 Se você já se decepcionou no iFood, aqui é o lugar certo!
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">🏆 Rankings</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/ranking" className="hover:text-white">👑 Top 10 Oficial</Link></li>
                <li><Link href="/fotos-reais" className="hover:text-white">📷 Fotos Reais</Link></li>
                <li><Link href="/melhor-do-mes" className="hover:text-white">🏆 Melhor do Mês</Link></li>
                <li><Link href="/modo-troll" className="hover:text-white">🚨 Maiores Fiascos</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">🎮 Interativo</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/quiz" className="hover:text-white">🎯 Quiz do Paladar</Link></li>
                <li><Link href="/votacao" className="hover:text-white">🗳️ Votação da Semana</Link></li>
                <li><Link href="/upload-foto" className="hover:text-white">📸 Enviar Foto</Link></li>
                <li><Link href="/gamificacao" className="hover:text-white">🎖️ Ranking de Pontos</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">📞 Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/minha-jornada" className="hover:text-white">❤️ Minha História</Link></li>
                <li><Link href="/como-funciona" className="hover:text-white">🔍 Como Funciona</Link></li>
                <li><Link href="/contact" className="hover:text-white">💬 Fale Conosco</Link></li>
                <li><Link href="/admin" className="hover:text-yellow-400 text-yellow-300">🔐 Admin</Link></li>
                <li className="text-xs text-gray-500 mt-4">
                  💪 Mudando o jogo do delivery<br/>
                  🎯 95% de precisão nos rankings<br/>
                  🤝 Feito por consumidor, para consumidor
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 mt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Top iFood Vila Velha. Todos os direitos reservados.</p>
            <p className="mt-2">🎯 Baseado em experiências reais • 📊 Sem fake review • ⭐ Rankings honestos</p>
          </div>
        </div>
      </footer>
    </div>
  );
}