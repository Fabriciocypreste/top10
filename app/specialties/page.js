'use client';

import { useState, useEffect } from 'react';
import { Trophy, Award, Star, Clock, DollarSign, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function SpecialtiesPage() {
  const [specialties, setSpecialties] = useState([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [specialtyRanking, setSpecialtyRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSpecialties();
  }, []);

  useEffect(() => {
    if (selectedSpecialty) {
      fetchSpecialtyRanking(selectedSpecialty);
    }
  }, [selectedSpecialty]);

  const fetchSpecialties = async () => {
    try {
      const response = await fetch('/api/specialties');
      const data = await response.json();
      setSpecialties(data.specialties);
      if (data.specialties.length > 0) {
        setSelectedSpecialty(data.specialties[0]);
      }
    } catch (error) {
      console.error('Error fetching specialties:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecialtyRanking = async (specialty) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/specialty-rankings?specialty=${encodeURIComponent(specialty)}`);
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
          <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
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
          
          <div className="flex justify-between items-center">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {restaurant.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin className="h-3 w-3" />
              <span>{restaurant.address.split(',')[1]?.trim()}</span>
            </div>
          </div>
          
          {restaurant.popularDishes && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">Especialidade:</p>
              <p className="text-sm font-medium text-gray-700">{restaurant.popularDishes[0]}</p>
            </div>
          )}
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
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Rankings por Especialidade</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">Quem Somos</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${selectedSpecialty ? getSpecialtyColor(selectedSpecialty) : 'from-red-600 to-orange-500'} text-white py-16`}>
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">
            {selectedSpecialty ? getSpecialtyIcon(selectedSpecialty) : '🏆'}
          </div>
          <h1 className="text-4xl font-bold mb-4">
            {selectedSpecialty || 'Rankings por Especialidade'}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            {selectedSpecialty 
              ? `Os melhores estabelecimentos de Vila Velha na categoria ${selectedSpecialty.toLowerCase()}`
              : 'Descubra os melhores de cada categoria gastronômica de Vila Velha'
            }
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar com especialidades */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Especialidades</h2>
              <div className="space-y-2">
                {specialties.map((specialty) => (
                  <button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                      selectedSpecialty === specialty
                        ? 'bg-red-500 text-white shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span className="text-xl">{getSpecialtyIcon(specialty)}</span>
                    <span className="font-medium">{specialty}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {selectedSpecialty && (
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`bg-gradient-to-r ${getSpecialtyColor(selectedSpecialty)} p-4 rounded-xl text-white`}>
                    <Award className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">{selectedSpecialty} em Vila Velha</h2>
                    <p className="text-gray-600">
                      {specialtyRanking.length} estabelecimento{specialtyRanking.length !== 1 ? 's' : ''} encontrado{specialtyRanking.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse"></div>
                    ))}
                  </div>
                ) : specialtyRanking.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="text-6xl mb-4">😔</div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">
                      Nenhum restaurante encontrado
                    </h3>
                    <p className="text-gray-500">
                      Ainda não temos restaurantes cadastrados nesta especialidade.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-4 inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      Sugerir Restaurante
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {specialtyRanking.map((restaurant, index) => (
                        <RestaurantCard
                          key={restaurant.id}
                          restaurant={restaurant}
                          rank={index + 1}
                        />
                      ))}
                    </div>

                    {/* Podium for top 3 */}
                    {specialtyRanking.length >= 3 && (
                      <div className="mt-12 bg-white rounded-xl shadow-sm p-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                          🏆 Pódio - {selectedSpecialty}
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                          {/* 2nd Place */}
                          <div className="text-center order-1 md:order-1">
                            <div className="bg-gray-300 text-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                              2°
                            </div>
                            <div className="bg-gray-100 rounded-lg p-4">
                              <h4 className="font-bold text-lg text-gray-800">{specialtyRanking[1].name}</h4>
                              <div className="flex items-center justify-center gap-1 mt-2">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="font-semibold">{specialtyRanking[1].rating}</span>
                              </div>
                            </div>
                          </div>

                          {/* 1st Place */}
                          <div className="text-center order-2 md:order-2">
                            <div className="bg-yellow-400 text-yellow-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
                              1°
                            </div>
                            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
                              <h4 className="font-bold text-xl text-gray-800">{specialtyRanking[0].name}</h4>
                              <div className="flex items-center justify-center gap-1 mt-2 mb-3">
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <span className="font-bold text-lg">{specialtyRanking[0].rating}</span>
                              </div>
                              <p className="text-sm text-gray-600">{specialtyRanking[0].popularDishes?.[0]}</p>
                            </div>
                          </div>

                          {/* 3rd Place */}
                          <div className="text-center order-3 md:order-3">
                            <div className="bg-amber-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                              3°
                            </div>
                            <div className="bg-amber-50 rounded-lg p-4">
                              <h4 className="font-bold text-lg text-gray-800">{specialtyRanking[2].name}</h4>
                              <div className="flex items-center justify-center gap-1 mt-2">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="font-semibold">{specialtyRanking[2].rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {!selectedSpecialty && !loading && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Escolha uma Especialidade
                </h3>
                <p className="text-gray-600">
                  Selecione uma categoria no menu lateral para ver o ranking completo
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <section className="bg-red-500 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Não encontrou sua especialidade favorita?</h2>
          <p className="text-red-100 mb-6">
            Sugira uma nova categoria ou restaurante para incluirmos em nossos rankings
          </p>
          <Link 
            href="/contact"
            className="bg-white text-red-500 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Fazer Sugestão
          </Link>
        </div>
      </section>
    </div>
  );
}