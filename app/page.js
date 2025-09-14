'use client';

import { useState, useEffect } from 'react';
import { Star, Clock, DollarSign, Trophy, TrendingUp, Zap, Heart, Award, MapPin, Phone, ChevronLeft, ChevronRight, Quote, Users, BarChart3, ThumbsUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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

  // Banners para o slide
  const banners = [
    {
      id: 1,
      title: "🏆 Top 10 Melhores Restaurantes",
      subtitle: "Rankings oficiais de Vila Velha, ES",
      description: "Baseado em mais de 50.000 avaliações reais",
      buttonText: "Ver Ranking",
      buttonLink: "/ranking",
      gradient: "from-red-600 to-orange-500",
      icon: "🏆"
    },
    {
      id: 2,
      title: "🍕 Melhor Pizza da Cidade",
      subtitle: "Preferito lidera o ranking com 4.8⭐",
      description: "Massas artesanais e ingredientes premium",
      buttonText: "Ver Pizzarias",
      buttonLink: "/specialty/Melhor Pizza",
      gradient: "from-yellow-500 to-red-500",
      icon: "🍕"
    },
    {
      id: 3,
      title: "🍔 Hambúrgueres Artesanais",
      subtitle: "Chicohamburger e Burgueto no topo",
      description: "Carnes premium e pães artesanais",
      buttonText: "Ver Hamburgerias",
      buttonLink: "/specialty/Melhor Hambúrguer", 
      gradient: "from-orange-500 to-yellow-500",
      icon: "🍔"
    },
    {
      id: 4,
      title: "🍤 Moqueca Capixaba Autêntica",
      subtitle: "Atlântica e Terra à Vista destacam-se",
      description: "Tradição capixaba com frutos do mar frescos",
      buttonText: "Ver Moqueca",
      buttonLink: "/specialty/Melhor Moqueca",
      gradient: "from-blue-500 to-teal-500",
      icon: "🍤"
    },
    {
      id: 5,
      title: "🍇 Açaí Premium",
      subtitle: "Oakberry lidera com açaí orgânico",
      description: "Bowls saudáveis e ingredientes naturais",
      buttonText: "Ver Açaí",
      buttonLink: "/specialty/Melhor Açaí",
      gradient: "from-purple-500 to-pink-500",
      icon: "🍇"
    }
  ];

  // Depoimentos de usuários
  const testimonials = [
    {
      id: 1,
      name: "Maria Silva",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b0e95b1d?w=150&h=150&fit=crop&crop=face",
      location: "Praia da Costa",
      rating: 5,
      text: "Descobri o Preferito através deste site e virou meu restaurante favorito! A pizza realmente merece o 1º lugar. Ingredientes frescos e massa perfeita. Já pedi mais de 20 vezes!",
      restaurantMentioned: "Preferito Restaurante e Pizzaria",
      date: "15 de Dezembro, 2024"
    },
    {
      id: 2,
      name: "João Santos",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "Centro",
      rating: 5,
      text: "O ranking está certíssimo! A moqueca da Atlântica é realmente sensacional. Melhor moqueca que já comi na vida. O site me ajudou a encontrar esse tesouro!",
      restaurantMentioned: "Atlântica Praia da Costa",
      date: "12 de Dezembro, 2024"
    },
    {
      id: 3,
      name: "Ana Carolina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "Glória",
      rating: 5,
      text: "Uso este site toda semana para decidir onde pedir. O Burgueto que descobri aqui virou vício! Hambúrguer artesanal de verdade. Rankings super confiáveis!",
      restaurantMentioned: "Burgueto",
      date: "10 de Dezembro, 2024"
    },
    {
      id: 4,
      name: "Pedro Oliveira",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      location: "Paul",
      rating: 5,
      text: "A Coxinha da Vovó que encontrei aqui é perfeita! Realmente a melhor coxinha de Vila Velha. Site indispensável para quem quer comer bem!",
      restaurantMentioned: "Coxinha da Vovó",
      date: "8 de Dezembro, 2024"
    },
    {
      id: 5,
      name: "Fernanda Lima",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      location: "Itapoã",
      rating: 5,
      text: "O Terra à Vista que descobri pelo site superou todas as expectativas! Picanha no ponto e ambiente incrível. Rankings muito precisos!",
      restaurantMentioned: "Terra À Vista",
      date: "5 de Dezembro, 2024"
    }
  ];

  // Estatísticas interessantes
  const stats = [
    { icon: "🏪", number: "15+", label: "Restaurantes Avaliados" },
    { icon: "⭐", number: "50K+", label: "Avaliações Analisadas" },
    { icon: "📍", number: "10+", label: "Bairros Cobertos" },
    { icon: "🏆", number: "10", label: "Especialidades" },
    { icon: "👥", number: "1000+", label: "Usuários Mensais" },
    { icon: "📊", number: "95%", label: "Precisão dos Rankings" }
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
    }, 5000);
    
    return () => clearInterval(bannerInterval);
  }, [banners.length]);

  // Auto-slide para depoimentos
  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(testimonialInterval);
  }, [testimonials.length]);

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
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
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
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">🏆 Especialidades</Link>
              <Link href="/bairros" className="text-gray-600 hover:text-gray-800">🗺️ Bairros</Link>
              <Link href="/ranking" className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">📊 Top 10</Link>
              <Link href="/fotos-reais" className="text-gray-600 hover:text-gray-800">📷 Fotos Reais</Link>
              <Link href="/blog" className="text-gray-600 hover:text-gray-800">📰 Blog</Link>
              <Link href="/como-funciona" className="text-gray-600 hover:text-gray-800">🔍 Como Funciona</Link>
              <Link href="/minha-jornada" className="text-gray-600 hover:text-gray-800">❤️ Jornada</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">📞 Contato</Link>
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
                  <div className="text-8xl mb-6 animate-bounce">{banner.icon}</div>
                  <h2 className="text-5xl font-bold mb-4">{banner.title}</h2>
                  <h3 className="text-2xl mb-4 text-white/90">{banner.subtitle}</h3>
                  <p className="text-xl mb-8 text-white/80">{banner.description}</p>
                  <Link 
                    href={banner.buttonLink}
                    className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
                  >
                    {banner.buttonText}
                    <TrendingUp className="h-6 w-6" />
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

      {/* Authenticity Section */}
      <section className="bg-gradient-to-r from-indigo-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-5xl mb-4">🍴</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              O Guia Real do iFood Vila Velha
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Cansado de se decepcionar com avaliações falsas? <strong>Aqui você encontra a verdade sobre a comida.</strong> 
              Recomendações honestas, sem maquiagem, baseadas em experiências reais de quem já passou pela frustração 
              de pagar caro em algo que não vale a pena.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100">
                <div className="text-3xl mb-3">✔️</div>
                <h3 className="font-bold mb-2">Sem Ciladas</h3>
                <p className="text-gray-600 text-sm">Evite gastar dinheiro em pratos que não valem a pena</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100">
                <div className="text-3xl mb-3">👥</div>
                <h3 className="font-bold mb-2">Comunidade Real</h3>
                <p className="text-gray-600 text-sm">Avaliações de pessoas como você, que amam comer bem</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100">
                <div className="text-3xl mb-3">🏆</div>
                <h3 className="font-bold mb-2">Só o Que É Bom</h3>
                <p className="text-gray-600 text-sm">Valorizamos quem faz comida boa de verdade</p>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-white rounded-lg border-2 border-indigo-200">
              <p className="text-indigo-600 font-semibold">
                👉 Se você já se decepcionou no iFood, aqui é o lugar certo para não passar raiva de novo!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">📊 Nossos Números</h2>
            <p className="text-gray-600">Dados que comprovam nossa credibilidade</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-100">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-red-600 mb-2">{stat.number}</div>
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-gray-100 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <span className="text-gray-700 font-medium whitespace-nowrap">🍽️ Filtrar por:</span>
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

      {/* Specialty Rankings Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">🏆 Rankings por Especialidade</h2>
            <p className="text-gray-600">Encontre os melhores de cada categoria</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {specialtyRankings.slice(0, 10).map((specialty, index) => {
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
              
              return (
                <Link
                  key={specialty}
                  href={`/specialty/${encodeURIComponent(specialty)}`}
                  className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {icons[specialty] || '🏆'}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">{specialty}</h3>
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
          description="Os restaurantes com as melhores avaliações dos clientes"
        />

        <RankingSection
          title="⚡ Entrega Mais Rápida"
          restaurants={rankings.fastestDelivery}
          icon={<Zap className="h-6 w-6" />}
          badgeColor="bg-green-500"
          description="Para quando você tem pressa e quer qualidade"
        />

        <RankingSection
          title="💰 Melhor Custo-Benefício"
          restaurants={rankings.bestValue}
          icon={<DollarSign className="h-6 w-6" />}
          badgeColor="bg-blue-500"
          description="Deliciosos e com entregas mais baratas"
        />

        <RankingSection
          title="❤️ Mais Populares"
          restaurants={rankings.mostPopular}
          icon={<Heart className="h-6 w-6" />}
          badgeColor="bg-purple-500"
          description="Os favoritos de Vila Velha com mais pedidos"
        />
      </main>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">💬 O Que Nossos Usuários Dizem</h2>
            <p className="text-gray-600">Depoimentos reais de quem usa nossos rankings</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonialIndex * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="min-w-full flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-lg p-8 mx-4">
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
                          <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                          <p className="text-gray-600 text-sm flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {testimonial.location}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <Quote className="h-8 w-8 text-blue-200 absolute -top-2 -left-2" />
                        <p className="text-gray-700 leading-relaxed text-lg italic mb-4 pl-6">
                          "{testimonial.text}"
                        </p>
                      </div>
                      
                      <div className="border-t pt-4 mt-4">
                        <p className="text-sm text-blue-600 font-medium">
                          🏪 Sobre: {testimonial.restaurantMentioned}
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

            {/* Testimonial Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonialIndex ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-red-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🚀</div>
          <h2 className="text-3xl font-bold mb-4">Não encontrou o que procurava?</h2>
          <p className="text-xl mb-8 text-red-100">
            Explore nossa lista completa de restaurantes ou sugira um novo estabelecimento
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/ranking"
              className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              🏆 Ver Top 10 Completo
            </Link>
            <Link 
              href="/restaurants"
              className="inline-flex items-center gap-2 bg-white text-red-500 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              🍽️ Ver Todos os Restaurantes
            </Link>
            <Link 
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-red-500 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              💬 Sugerir Restaurante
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
                <li><Link href="/ranking" className="hover:text-white">Top 10 Oficial</Link></li>
                <li><Link href="/ranking" className="hover:text-white">Entrega Mais Rápida</Link></li>
                <li><Link href="/ranking" className="hover:text-white">Melhor Custo-Benefício</Link></li>
                <li><Link href="/ranking" className="hover:text-white">Mais Populares</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">🍽️ Especialidades</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/specialty/Melhor Pizza" className="hover:text-white">🍕 Melhor Pizza</Link></li>
                <li><Link href="/specialty/Melhor Hambúrguer" className="hover:text-white">🍔 Melhor Hambúrguer</Link></li>
                <li><Link href="/specialty/Melhor Moqueca" className="hover:text-white">🍤 Melhor Moqueca</Link></li>
                <li><Link href="/specialty/Melhor Açaí" className="hover:text-white">🍇 Melhor Açaí</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">📞 Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">Quem Somos</Link></li>
                <li><Link href="/contact" className="hover:text-white">Fale Conosco</Link></li>
                <li>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>(27) 3000-0000</span>
                  </div>
                </li>
                <li className="text-sm text-gray-500 mt-4">
                  📊 +1000 usuários mensais<br/>
                  ⭐ 95% de precisão nos rankings<br/>
                  🚀 Atualizado diariamente
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 mt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Top iFood Vila Velha. Todos os direitos reservados.</p>
            <p className="mt-2">📍 Baseado em dados reais do iFood • 📊 Atualizado diariamente • ⭐ Rankings imparciais</p>
          </div>
        </div>
      </footer>
    </div>
  );
}