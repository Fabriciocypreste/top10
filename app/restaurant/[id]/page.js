'use client';

import { useState, useEffect } from 'react';
import { Star, Clock, DollarSign, MapPin, Phone, ArrowLeft, Heart, Share2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function RestaurantDetailPage({ params }) {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: '',
    userName: ''
  });

  useEffect(() => {
    fetchRestaurant();
  }, [params.id]);

  const fetchRestaurant = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/restaurants/${params.id}`);
      const data = await response.json();
      setRestaurant(data.restaurant);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          restaurantId: params.id,
          ...newReview
        }),
      });
      
      if (response.ok) {
        setShowReviewForm(false);
        setNewReview({ rating: 5, comment: '', userName: '' });
        // In a real app, you'd refresh the reviews here
        alert('Avaliação enviada com sucesso!');
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-gray-200 rounded-xl h-64 animate-pulse mb-6"></div>
          <div className="bg-gray-200 h-8 w-1/3 animate-pulse mb-4"></div>
          <div className="bg-gray-200 h-4 w-2/3 animate-pulse mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-200 h-32 animate-pulse rounded-lg"></div>
              ))}
            </div>
            <div className="bg-gray-200 h-96 animate-pulse rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Restaurante não encontrado</h2>
          <Link href="/restaurants" className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg">
            Voltar aos Restaurantes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href="/restaurants" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="h-5 w-5" />
            <span>Voltar aos restaurantes</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-80">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-lg text-gray-200">{restaurant.description}</p>
        </div>
        <div className="absolute top-6 right-6 flex gap-2">
          <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-white transition-colors">
            <Heart className="h-5 w-5 text-gray-600" />
          </button>
          <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-white transition-colors">
            <Share2 className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-2xl font-bold text-gray-800">{restaurant.rating}</span>
                  </div>
                  <p className="text-sm text-gray-600">{restaurant.reviewCount} avaliações</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="text-lg font-bold text-gray-800">{restaurant.deliveryTime}</span>
                  </div>
                  <p className="text-sm text-gray-600">Tempo de entrega</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <DollarSign className="h-5 w-5 text-green-500" />
                    <span className="text-lg font-bold text-gray-800">R$ {restaurant.deliveryFee.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-gray-600">Taxa de entrega</p>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800 mb-2">{restaurant.totalOrders.toLocaleString()}</div>
                  <p className="text-sm text-gray-600">Pedidos realizados</p>
                </div>
              </div>
            </div>

            {/* Popular Dishes */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Pratos Populares</h3>
              <div className="grid gap-4">
                {restaurant.popularDishes.map((dish, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🍽️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{dish}</h4>
                      <p className="text-sm text-gray-600">Um dos pratos mais pedidos</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-800">⭐ {restaurant.rating}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Categorias</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                  {restaurant.category}
                </span>
                {restaurant.subcategories.map((sub, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Avaliações</h3>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Avaliar Restaurante
                </button>
              </div>

              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Seu nome
                      </label>
                      <input
                        type="text"
                        value={newReview.userName}
                        onChange={(e) => setNewReview({...newReview, userName: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Avaliação
                      </label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value)})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      >
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} estrela{rating !== 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Comentário
                      </label>
                      <textarea
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Conte sua experiência com este restaurante..."
                        required
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Enviar Avaliação
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="font-semibold">João Silva</span>
                    <span className="text-sm text-gray-500">há 2 dias</span>
                  </div>
                  <p className="text-gray-700">
                    Excelente! A comida chegou quente e no tempo prometido. 
                    Recomendo especialmente a {restaurant.popularDishes[0]}.
                  </p>
                </div>
                
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                      <Star className="h-4 w-4 text-gray-300" />
                    </div>
                    <span className="font-semibold">Maria Santos</span>
                    <span className="text-sm text-gray-500">há 1 semana</span>
                  </div>
                  <p className="text-gray-700">
                    Muito bom! Só demorou um pouco mais que o esperado, 
                    mas a qualidade compensa.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Informações</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Endereço</p>
                    <p className="text-sm text-gray-600">{restaurant.address}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Telefone</p>
                    <p className="text-sm text-gray-600">{restaurant.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">Status</p>
                    <p className={`text-sm font-medium ${restaurant.isOpen ? 'text-green-600' : 'text-red-600'}`}>
                      {restaurant.isOpen ? 'Aberto' : 'Fechado'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Faixa de Preço</h3>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{restaurant.priceRange}</span>
                <div className="text-sm text-gray-600">
                  {restaurant.priceRange === '$' && 'Econômico (até R$ 30)'}
                  {restaurant.priceRange === '$$' && 'Moderado (R$ 30-60)'}
                  {restaurant.priceRange === '$$$' && 'Premium (R$ 60+)'}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <a
                href={restaurant.ifoodUrl || `https://www.ifood.com.br/delivery/vila-velha-es/restaurante/${restaurant.name.toLowerCase().replace(/\s+/g, '-')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold text-center block transition-colors mb-3"
              >
                🛒 Pedir no iFood
              </a>
              <p className="text-xs text-gray-500 text-center">
                Link direto para o restaurante no iFood
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}