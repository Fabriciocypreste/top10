'use client';

import { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Star, Ticket, Filter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function EventosPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const eventos = [
    {
      id: 1,
      title: "Festival da Moqueca Capixaba 2024",
      description: "O maior evento gastronômico de Vila Velha com os melhores restaurantes especializados em moqueca.",
      date: "28 de Dezembro, 2024",
      time: "18:00 - 23:00",
      location: "Praia da Costa - Vila Velha",
      category: "Festival",
      price: "R$ 45,00",
      participants: "500+",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
      restaurants: ["Atlântica Praia da Costa", "Terra À Vista", "Boteco do Caranguejo"],
      highlights: ["Moqueca ao vivo", "Música capixaba", "Vista para o mar"]
    },
    {
      id: 2,
      title: "Noite da Pizza Artesanal",
      description: "Degustação das melhores pizzas de Vila Velha com massas fermentadas naturalmente.",
      date: "15 de Janeiro, 2025",
      time: "19:00 - 22:00", 
      location: "Centro de Vila Velha",
      category: "Degustação",
      price: "R$ 35,00",
      participants: "200+",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      restaurants: ["Preferito Restaurante", "Pizza do Bairro", "La Bella Pizza"],
      highlights: ["Forno a lenha", "Ingredientes premium", "Chef ao vivo"]
    },
    {
      id: 3,
      title: "Batalha dos Hambúrgueres",
      description: "Competição épica entre as melhores hamburgerias artesanais da cidade.",
      date: "22 de Janeiro, 2025",
      time: "17:00 - 21:00",
      location: "Glória - Vila Velha",
      category: "Competição",
      price: "R$ 40,00",
      participants: "300+",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      restaurants: ["Chicohamburger", "Burgueto", "Rick's Burger"],
      highlights: ["Votação popular", "Prêmios", "Food trucks"]
    },
    {
      id: 4,
      title: "Brunch Italiano Especial",
      description: "Manhã especial com o melhor da culinária italiana em ambiente aconchegante.",
      date: "5 de Fevereiro, 2025",
      time: "09:00 - 13:00",
      location: "Centro - Vila Velha",
      category: "Brunch",
      price: "R$ 55,00",
      participants: "100+",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      restaurants: ["Vila Rusticana", "Pecorino Bar & Trattoria"],
      highlights: ["Massas frescas", "Vinhos especiais", "Música italiana"]
    },
    {
      id: 5,
      title: "Açaí Bowl Workshop",
      description: "Aprenda a fazer os bowls de açaí mais saudáveis e saborosos da cidade.",
      date: "12 de Fevereiro, 2025",
      time: "15:00 - 17:00",
      location: "Shopping Vila Velha",
      category: "Workshop",
      price: "R$ 25,00",
      participants: "50+",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      restaurants: ["Oakberry Açaí"],
      highlights: ["Receitas exclusivas", "Degustação", "Certificado"]
    },
    {
      id: 6,
      title: "Sushi Experience Premium",
      description: "Experiência única com sushi premium e técnicas japonesas tradicionais.",
      date: "19 de Fevereiro, 2025",
      time: "20:00 - 22:30",
      location: "Praia da Costa - Vila Velha",
      category: "Experiência",
      price: "R$ 85,00",
      participants: "80+",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252",
      restaurants: ["Fishbowl Poke", "Sushi Zen"],
      highlights: ["Chef japonês", "Peixes frescos", "Sake premium"]
    }
  ];

  const categories = ['Todos', 'Festival', 'Degustação', 'Competição', 'Brunch', 'Workshop', 'Experiência'];

  const filteredEventos = eventos.filter(evento => {
    return selectedCategory === 'all' || selectedCategory === 'Todos' || evento.category === selectedCategory;
  });

  const getCategoryIcon = (category) => {
    const icons = {
      'Festival': '🎉',
      'Degustação': '🍷',
      'Competição': '🏆',
      'Brunch': '🥐',
      'Workshop': '👨‍🏫',
      'Experiência': '✨'
    };
    return icons[category] || '🎯';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Festival': 'bg-purple-500',
      'Degustação': 'bg-green-500',
      'Competição': 'bg-yellow-500',
      'Brunch': 'bg-pink-500',
      'Workshop': 'bg-blue-500',
      'Experiência': 'bg-indigo-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Eventos Gastronômicos</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">Especialidades</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">Top 10</Link>
              <Link href="/blog" className="text-gray-600 hover:text-gray-800">Blog</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">Quem Somos</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold mb-4">Eventos Gastronômicos</h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Participe das melhores experiências culinárias de Vila Velha
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="text-gray-700 font-medium whitespace-nowrap">Categoria:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'Todos' ? 'all' : category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-colors ${
                  (selectedCategory === 'all' && category === 'Todos') || 
                  selectedCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {category !== 'Todos' && getCategoryIcon(category)} {category}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEventos.map((evento) => (
            <div key={evento.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative h-48">
                <Image
                  src={evento.image}
                  alt={evento.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute top-3 left-3 ${getCategoryColor(evento.category)} text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                  <span>{getCategoryIcon(evento.category)}</span>
                  {evento.category}
                </div>
                <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold">{evento.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {evento.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {evento.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    <span>{evento.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span>{evento.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    <span>{evento.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-orange-500" />
                    <span>{evento.participants} interessados</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Restaurantes participantes:</p>
                  <div className="flex flex-wrap gap-1">
                    {evento.restaurants.slice(0, 2).map((restaurant, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                        {restaurant}
                      </span>
                    ))}
                    {evento.restaurants.length > 2 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                        +{evento.restaurants.length - 2} mais
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-orange-600">
                    {evento.price}
                  </div>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                    <Ticket className="h-4 w-4" />
                    Participar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 text-center">
          <div className="text-4xl mb-4">🎪</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Organize seu Evento Gastronômico
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Tem um restaurante e quer organizar um evento? Entre em contato conosco 
            e divulgue para toda Vila Velha!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Fale Conosco
            <Calendar className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}