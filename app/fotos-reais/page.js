'use client';

import { useState, useEffect } from 'react';
import { Camera, Eye, AlertTriangle, CheckCircle, Star, Clock, DollarSign } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function FotosReaisPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState('all');
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch('/api/restaurants');
      const data = await response.json();
      setRestaurants(data.restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  // Comparações expectativa vs realidade
  const comparisons = [
    {
      id: 1,
      restaurantName: "Preferito Restaurante e Pizzaria",
      dishName: "Pizza Margherita Especial",
      officialPhoto: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      realPhoto: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f",
      rating: "✅ APROVADO",
      ratingColor: "text-green-600",
      bgColor: "bg-green-50",
      price: "R$ 45,00",
      description: "A pizza chegou exatamente como prometido. Ingredientes frescos, queijo derretido na medida certa, borda bem feita.",
      pros: ["Ingredientes frescos", "Temperatura perfeita", "Apresentação caprichada"],
      cons: ["Demorou 5 min além do prometido"],
      overallScore: 4.8
    },
    {
      id: 2,
      restaurantName: "Atlântica Praia da Costa",
      dishName: "Moqueca de Robalo",
      officialPhoto: "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
      realPhoto: "https://images.unsplash.com/photo-1611143669185-af224c5e3252",
      rating: "✅ APROVADO",
      ratingColor: "text-green-600",
      bgColor: "bg-green-50",
      price: "R$ 68,00",
      description: "Moqueca autêntica capixaba. Peixe fresco, tempero no ponto, acompanha pirão e arroz. Vale cada centavo.",
      pros: ["Peixe muito fresco", "Tempero autêntico", "Porção generosa", "Embalagem térmica"],
      cons: ["Preço um pouco salgado"],
      overallScore: 4.9
    },
    {
      id: 3,
      restaurantName: "Chicohamburger",
      dishName: "Chico Burger",
      officialPhoto: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      realPhoto: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      rating: "⚠️ ATENÇÃO",
      ratingColor: "text-yellow-600",
      bgColor: "bg-yellow-50",
      price: "R$ 32,00",
      description: "Hambúrguer tradicional honesto. Não é gourmet, mas entrega o que promete pelo preço justo.",
      pros: ["Preço justo", "Sabor caseiro", "Entrega rápida"],
      cons: ["Apresentação simples", "Pão comum", "Sem originalidade"],
      overallScore: 4.3
    },
    {
      id: 4,
      restaurantName: "Burgueto",
      dishName: "Burgueto Supreme",
      officialPhoto: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      realPhoto: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      rating: "✅ APROVADO",
      ratingColor: "text-green-600",
      bgColor: "bg-green-50",
      price: "R$ 38,00",
      description: "Hambúrguer gourmet que realmente vale a diferença de preço. Carne suculenta, pão brioche, molhos especiais.",
      pros: ["Carne premium", "Pão brioche real", "Molhos caseiros", "Apresentação bonita"],
      cons: ["Demora um pouco mais"],
      overallScore: 4.5
    },
    {
      id: 5,
      restaurantName: "Coxinha da Vovó",
      dishName: "Coxinha de Frango",
      officialPhoto: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      realPhoto: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      rating: "✅ APROVADO+",
      ratingColor: "text-green-600",
      bgColor: "bg-green-50",
      price: "R$ 8,50",
      description: "A melhor coxinha de Vila Velha! Massa sequinha, recheio generoso, tempero da vovó mesmo. Supera as expectativas.",
      pros: ["Massa perfeita", "Recheio abundante", "Tempero especial", "Preço imbatível"],
      cons: [],
      overallScore: 4.8
    },
    {
      id: 6,
      restaurantName: "Exemplo Negativo",
      dishName: "Pizza 'Premium' Decepcionante",
      officialPhoto: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      realPhoto: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      rating: "❌ REPROVADO",
      ratingColor: "text-red-600",
      bgColor: "bg-red-50",
      price: "R$ 55,00",
      description: "CUIDADO: Propaganda enganosa! Pizza com ingredientes baratos, queijo borrachudo, chegou fria. Não recomendo.",
      pros: ["Entregou rápido"],
      cons: ["Ingredientes ruins", "Chegou fria", "Queijo de má qualidade", "Preço abusivo", "Propaganda enganosa"],
      overallScore: 2.1
    }
  ];

  const filteredComparisons = selectedRestaurant === 'all' 
    ? comparisons 
    : comparisons.filter(comp => comp.restaurantName === selectedRestaurant);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <Camera className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Fotos Reais</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/como-funciona" className="text-gray-600 hover:text-gray-800">🔍 Como Funciona</Link>
              <Link href="/minha-jornada" className="text-gray-600 hover:text-gray-800">❤️ Minha Jornada</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">📊 Top 10</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">ℹ️ Sobre</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">📷</div>
          <h1 className="text-5xl font-bold mb-6">Fotos Reais vs Expectativa</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Veja como os pratos realmente chegam na sua casa. Sem filtro, sem maquiagem, só a verdade.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-4">
            <Camera className="h-5 w-5 text-gray-500" />
            <span className="text-gray-700 font-medium">Filtrar por restaurante:</span>
            <select
              value={selectedRestaurant}
              onChange={(e) => setSelectedRestaurant(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">Todos os restaurantes</option>
              {restaurants.map((restaurant) => (
                <option key={restaurant.id} value={restaurant.name}>
                  {restaurant.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparisons Grid */}
        <div className="space-y-12">
          {filteredComparisons.map((comparison) => (
            <div key={comparison.id} className={`${comparison.bgColor} rounded-xl p-8 border-2 ${
              comparison.rating.includes('APROVADO') 
                ? 'border-green-200' 
                : comparison.rating.includes('ATENÇÃO')
                ? 'border-yellow-200'
                : 'border-red-200'
            }`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{comparison.restaurantName}</h2>
                  <p className="text-gray-600">{comparison.dishName}</p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${comparison.ratingColor} mb-1`}>
                    {comparison.rating}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="font-bold">{comparison.overallScore}</span>
                  </div>
                </div>
              </div>

              {/* Photo Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Foto Oficial (iFood)
                  </h3>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src={comparison.officialPhoto}
                      alt={`${comparison.dishName} - Foto oficial`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      OFICIAL
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    Como Realmente Chegou
                  </h3>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src={comparison.realPhoto}
                      alt={`${comparison.dishName} - Foto real`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      REAL
                    </div>
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">📝 Análise Detalhada</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{comparison.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {comparison.pros.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          Pontos Positivos
                        </h4>
                        <ul className="space-y-1">
                          {comparison.pros.map((pro, index) => (
                            <li key={index} className="text-sm text-green-600 flex items-center gap-2">
                              <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {comparison.cons.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-1">
                          <AlertTriangle className="h-4 w-4" />
                          Pontos Negativos
                        </h4>
                        <ul className="space-y-1">
                          {comparison.cons.map((con, index) => (
                            <li key={index} className="text-sm text-red-600 flex items-center gap-2">
                              <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">💰 Informações</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600">Preço: </span>
                      <span className="font-semibold">{comparison.price}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-gray-600">Nossa nota: </span>
                      <span className="font-semibold">{comparison.overallScore}/5.0</span>
                    </div>
                    <div className="mt-4">
                      <Link
                        href={`/restaurants`}
                        className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors text-center block"
                      >
                        Ver Restaurante
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Metodologia */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">📋 Nossa Metodologia de Fotos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Camera className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Foto Imediata</h3>
              <p className="text-sm text-gray-600">Fotografamos assim que o pedido chega, sem arrumação</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Eye className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Comparação Direta</h3>
              <p className="text-sm text-gray-600">Lado a lado com a foto oficial do restaurante</p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Análise Honesta</h3>
              <p className="text-sm text-gray-600">Pontos positivos e negativos sem filtro</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Nota Final</h3>
              <p className="text-sm text-gray-600">Baseada na experiência real completa</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            📸 Quer Ver Mais Comparações?
          </h3>
          <p className="text-gray-600 mb-6">
            Sugerir um restaurante ou prato específico para testarmos e documentarmos
          </p>
          <Link
            href="/contact"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Fazer Sugestão
          </Link>
        </div>
      </div>
    </div>
  );
}