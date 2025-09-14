'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Eye,
  Flag,
  Search,
  Filter,
  Calendar,
  User,
  ImageIcon,
  ZoomIn
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PhotosManagement() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchPhotos();
  }, [router, selectedFilter]);

  const fetchPhotos = async () => {
    setLoading(true);
    // Simulando dados de fotos
    const mockPhotos = [
      {
        id: '1',
        userId: 'user123',
        userName: 'Carlos Silva',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest1',
        restaurantName: 'Preferito Restaurante e Pizzaria',
        dishName: 'Pizza Margherita',
        photoUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=400&fit=crop',
        description: 'Pizza chegou exatamente como na foto do app! Muito boa!',
        category: 'expectativa_realidade',
        date: '2024-12-15T10:30:00Z',
        status: 'pending',
        reported: false,
        likes: 12,
        tags: ['pizza', 'margherita', 'qualidade']
      },
      {
        id: '2',
        userId: 'user456',
        userName: 'Ana Costa',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b0e95b1d?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest2',
        restaurantName: 'Rick\'s Burger',
        dishName: 'X-Bacon Especial',
        photoUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop',
        description: 'Olha só como chegou... Nada a ver com a foto do cardápio.',
        category: 'decepcionante',
        date: '2024-12-14T19:45:00Z',
        status: 'pending',
        reported: true,
        likes: 5,
        tags: ['burger', 'bacon', 'decepção']
      },
      {
        id: '3',
        userId: 'user789',
        userName: 'Pedro Santos',
        userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        restaurantId: 'rest3',
        restaurantName: 'Terra À Vista',
        dishName: 'Moqueca Capixaba',
        photoUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=400&fit=crop',
        description: 'Moqueca linda e deliciosa! Recomendo demais!',
        category: 'aprovado',
        date: '2024-12-14T12:15:00Z',
        status: 'approved',
        reported: false,
        likes: 28,
        tags: ['moqueca', 'capixaba', 'frutos-mar']
      }
    ];

    const filteredPhotos = mockPhotos.filter(photo => {
      if (selectedFilter === 'all') return true;
      return photo.status === selectedFilter;
    });

    setPhotos(filteredPhotos);
    setLoading(false);
  };

  const handleApprove = async (photoId) => {
    try {
      setPhotos(prev => prev.map(photo => 
        photo.id === photoId 
          ? { ...photo, status: 'approved' }
          : photo
      ));
    } catch (error) {
      console.error('Erro ao aprovar foto:', error);
    }
  };

  const handleReject = async (photoId) => {
    try {
      setPhotos(prev => prev.map(photo => 
        photo.id === photoId 
          ? { ...photo, status: 'rejected' }
          : photo
      ));
    } catch (error) {
      console.error('Erro ao rejeitar foto:', error);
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

  const getCategoryBadge = (category) => {
    const badges = {
      'expectativa_realidade': 'bg-blue-100 text-blue-800',
      'decepcionante': 'bg-red-100 text-red-800',
      'aprovado': 'bg-green-100 text-green-800'
    };

    const labels = {
      'expectativa_realidade': 'Expectativa vs Realidade',
      'decepcionante': 'Decepcionante',
      'aprovado': 'Aprovado'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[category]}`}>
        {labels[category]}
      </span>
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
              <h1 className="text-2xl font-bold text-gray-800">Gerenciar Fotos</h1>
              <p className="text-gray-600">Modere fotos enviadas pelos usuários</p>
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
                  { key: 'all', label: 'Todas', count: 25 },
                  { key: 'pending', label: 'Pendentes', count: 8 },
                  { key: 'approved', label: 'Aprovadas', count: 15 },
                  { key: 'rejected', label: 'Rejeitadas', count: 2 }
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
                placeholder="Buscar fotos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            [...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                </div>
              </div>
            ))
          ) : photos.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl">
              <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Nenhuma foto encontrada.</p>
            </div>
          ) : (
            photos.map((photo) => (
              <div key={photo.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="relative h-48 group cursor-pointer" onClick={() => setSelectedPhoto(photo)}>
                  <Image
                    src={photo.photoUrl}
                    alt={photo.dishName}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                    <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute top-3 left-3">
                    {getStatusBadge(photo.status, photo.reported)}
                  </div>
                  <div className="absolute top-3 right-3">
                    {getCategoryBadge(photo.category)}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <img
                      src={photo.userAvatar}
                      alt={photo.userName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{photo.userName}</p>
                      <p className="text-gray-500 text-xs">{photo.restaurantName}</p>
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-800 mb-2">{photo.dishName}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{photo.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {photo.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(photo.date).toLocaleDateString('pt-BR')}
                    </span>
                    <span>{photo.likes} curtidas</span>
                  </div>

                  {photo.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(photo.id)}
                        className="flex-1 flex items-center justify-center gap-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors text-sm"
                      >
                        <CheckCircle className="h-4 w-4" />
                        Aprovar
                      </button>
                      
                      <button
                        onClick={() => handleReject(photo.id)}
                        className="flex-1 flex items-center justify-center gap-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
                      >
                        <XCircle className="h-4 w-4" />
                        Rejeitar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-full overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{selectedPhoto.dishName}</h2>
                  <p className="text-gray-600">{selectedPhoto.restaurantName}</p>
                </div>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
              
              <div className="relative h-96 mb-4">
                <Image
                  src={selectedPhoto.photoUrl}
                  alt={selectedPhoto.dishName}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="flex items-center gap-3 mb-4">
                <img
                  src={selectedPhoto.userAvatar}
                  alt={selectedPhoto.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-800">{selectedPhoto.userName}</p>
                  <p className="text-gray-500 text-sm">
                    {new Date(selectedPhoto.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{selectedPhoto.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {selectedPhoto.tags.map((tag, index) => (
                  <span key={index} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>

              {selectedPhoto.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      handleApprove(selectedPhoto.id);
                      setSelectedPhoto(null);
                    }}
                    className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Aprovar
                  </button>
                  
                  <button
                    onClick={() => {
                      handleReject(selectedPhoto.id);
                      setSelectedPhoto(null);
                    }}
                    className="flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <XCircle className="h-5 w-5" />
                    Rejeitar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}