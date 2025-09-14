'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  Star,
  CheckCircle,
  XCircle,
  Eye,
  Flag,
  Search,
  Filter,
  Calendar,
  User
} from 'lucide-react';
import Link from 'next/link';

export default function ReviewsManagement() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchReviews();
  }, [router, selectedFilter]);

  const fetchReviews = async () => {
    setLoading(true);
    // Simulando dados de avaliações
    const mockReviews = [
      {
        id: '1',
        userId: 'user123',
        userName: 'Carlos Silva',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest1',
        restaurantName: 'Preferito Restaurante e Pizzaria',
        rating: 4,
        comment: 'Pizza muito boa, chegou quentinha e no tempo esperado. Recomendo!',
        photos: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop'],
        date: '2024-12-15T10:30:00Z',
        status: 'pending',
        reported: false,
        helpful: 5
      },
      {
        id: '2',
        userId: 'user456',
        userName: 'Ana Costa',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b0e95b1d?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest2',
        restaurantName: 'Rick\'s Burger',
        rating: 2,
        comment: 'Hambúrguer chegou frio e a batata estava murcha. Muito decepcionante.',
        photos: [],
        date: '2024-12-14T19:45:00Z',
        status: 'pending',
        reported: true,
        helpful: 12
      },
      {
        id: '3',
        userId: 'user789',
        userName: 'Pedro Santos',
        userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest3',
        restaurantName: 'Terra À Vista',
        rating: 5,
        comment: 'Moqueca excepcional! Melhor de Vila Velha sem dúvida. Voltarei sempre!',
        photos: ['https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=200&fit=crop'],
        date: '2024-12-14T12:15:00Z',
        status: 'approved',
        reported: false,
        helpful: 8
      }
    ];

    const filteredReviews = mockReviews.filter(review => {
      if (selectedFilter === 'all') return true;
      return review.status === selectedFilter;
    });

    setReviews(filteredReviews);
    setLoading(false);
  };

  const handleApprove = async (reviewId) => {
    try {
      // Aqui seria a chamada para API
      setReviews(prev => prev.map(review => 
        review.id === reviewId 
          ? { ...review, status: 'approved' }
          : review
      ));
    } catch (error) {
      console.error('Erro ao aprovar avaliação:', error);
    }
  };

  const handleReject = async (reviewId) => {
    try {
      // Aqui seria a chamada para API
      setReviews(prev => prev.map(review => 
        review.id === reviewId 
          ? { ...review, status: 'rejected' }
          : review
      ));
    } catch (error) {
      console.error('Erro ao rejeitar avaliação:', error);
    }
  };

  const getStatusBadge = (status, reported = false) => {
    const badges = {
      pending: 'bg-orange-100 text-orange-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };

    return (
      <div className="flex items-center gap-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status]}`}>
          {status === 'pending' ? 'Pendente' : 
           status === 'approved' ? 'Aprovada' : 'Rejeitada'}
        </span>
        {reported && (
          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Flag className="h-3 w-3" />
            Reportada
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-800">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Gerenciar Avaliações</h1>
              <p className="text-gray-600">Modere e aprove avaliações dos usuários</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-700">Filtros:</span>
              </div>
              <div className="flex gap-2">
                {[
                  { key: 'all', label: 'Todas', count: 15 },
                  { key: 'pending', label: 'Pendentes', count: 8 },
                  { key: 'approved', label: 'Aprovadas', count: 6 },
                  { key: 'rejected', label: 'Rejeitadas', count: 1 }
                ].map(filter => (
                  <button
                    key={filter.key}
                    onClick={() => setSelectedFilter(filter.key)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedFilter === filter.key
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar avaliações..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4 mx-auto"></div>
              <p className="text-gray-600">Carregando avaliações...</p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-600">Nenhuma avaliação encontrada.</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                          {review.userName}
                          <span className="text-gray-500 text-sm">•</span>
                          <span className="text-gray-600 text-sm">{review.restaurantName}</span>
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          {new Date(review.date).toLocaleDateString('pt-BR')}
                          <span>•</span>
                          <span>{review.helpful} acharam útil</span>
                        </div>
                      </div>
                      {getStatusBadge(review.status, review.reported)}
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${
                            i < review.rating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">
                        {review.rating}/5
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4">{review.comment}</p>

                    {review.photos && review.photos.length > 0 && (
                      <div className="flex gap-2 mb-4">
                        {review.photos.map((photo, index) => (
                          <img
                            key={index}
                            src={photo}
                            alt={`Foto ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    )}

                    {review.status === 'pending' && (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleApprove(review.id)}
                          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Aprovar
                        </button>
                        
                        <button
                          onClick={() => handleReject(review.id)}
                          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                          Rejeitar
                        </button>
                        
                        <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <Eye className="h-4 w-4" />
                          Ver Detalhes
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}