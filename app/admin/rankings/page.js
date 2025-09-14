'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  Crown,
  TrendingUp,
  Edit,
  Save,
  RefreshCw,
  Star,
  Clock,
  DollarSign,
  Users,
  Zap,
  Award
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function RankingsManagement() {
  const [rankings, setRankings] = useState([]);
  const [specialtyRankings, setSpecialtyRankings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [updating, setUpdating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchRankings();
  }, [router]);

  const fetchRankings = async () => {
    setLoading(true);
    try {
      // Buscar rankings principais
      const rankingsResponse = await fetch('/api/rankings');
      const rankingsData = await rankingsResponse.json();
      
      // Buscar specialty rankings
      const specialtyResponse = await fetch('/api/specialty-rankings');
      const specialtyData = await specialtyResponse.json();
      
      setRankings(rankingsData);
      setSpecialtyRankings(specialtyData);
    } catch (error) {
      console.error('Erro ao buscar rankings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRankings = async () => {
    setUpdating(true);
    try {
      // Aqui seria a lógica para recalcular os rankings
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulando processamento
      await fetchRankings();
    } catch (error) {
      console.error('Erro ao atualizar rankings:', error);
    } finally {
      setUpdating(false);
    }
  };

  const RankingCard = ({ restaurant, position, category, icon, color }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
      <div className="flex items-start gap-4">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          <div className={`absolute -top-2 -left-2 w-8 h-8 ${color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
            {position}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{restaurant.name}</h3>
          <p className="text-gray-600 text-sm truncate">{restaurant.category}</p>
          
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span>{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span>R$ {restaurant.deliveryFee.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <button className="text-gray-400 hover:text-gray-600">
          <Edit className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const RankingSection = ({ title, restaurants, icon, color }) => (
    <div className="bg-gray-50 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
          <div className={`${color} p-2 rounded-lg text-white`}>
            {icon}
          </div>
          {title}
        </h3>
        <span className="text-sm text-gray-500">{restaurants.length} restaurantes</span>
      </div>
      
      <div className="space-y-3">
        {restaurants.slice(0, 5).map((restaurant, index) => (
          <RankingCard
            key={restaurant.id}
            restaurant={restaurant}
            position={index + 1}
            color={color}
          />
        ))}
      </div>
      
      {restaurants.length > 5 && (
        <div className="text-center mt-4">
          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
            Ver todos os {restaurants.length} restaurantes
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Gerenciar Rankings</h1>
                <p className="text-gray-600">Configure e atualize os rankings dos restaurantes</p>
              </div>
            </div>
            
            <button
              onClick={handleUpdateRankings}
              disabled={updating}
              className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${updating ? 'animate-spin' : ''}`} />
              {updating ? 'Atualizando...' : 'Atualizar Rankings'}
            </button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Ranking Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Crown className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Top Avaliados</p>
                <p className="text-2xl font-bold text-gray-800">{rankings.topRated?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Mais Rápidos</p>
                <p className="text-2xl font-bold text-gray-800">{rankings.fastestDelivery?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Melhor Preço</p>
                <p className="text-2xl font-bold text-gray-800">{rankings.bestValue?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Mais Populares</p>
                <p className="text-2xl font-bold text-gray-800">{rankings.mostPopular?.length || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4 mx-auto"></div>
            <p className="text-gray-600">Carregando rankings...</p>
          </div>
        ) : (
          <>
            {/* Main Rankings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <RankingSection
                title="🏆 Mais Bem Avaliados"
                restaurants={rankings.topRated || []}
                icon={<Trophy className="h-5 w-5" />}
                color="bg-yellow-500"
              />

              <RankingSection
                title="⚡ Entrega Mais Rápida"
                restaurants={rankings.fastestDelivery || []}
                icon={<Zap className="h-5 w-5" />}
                color="bg-green-500"
              />

              <RankingSection
                title="💰 Melhor Custo-Benefício"
                restaurants={rankings.bestValue || []}
                icon={<DollarSign className="h-5 w-5" />}
                color="bg-blue-500"
              />

              <RankingSection
                title="🔥 Mais Populares"
                restaurants={rankings.mostPopular || []}
                icon={<Users className="h-5 w-5" />}
                color="bg-purple-500"
              />
            </div>

            {/* Specialty Rankings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                  <Award className="h-6 w-6 text-red-500" />
                  Rankings por Especialidade
                </h3>
                <p className="text-gray-600 mt-1">Rankings específicos por categoria de comida</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(specialtyRankings).map(([specialty, restaurants]) => {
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
                      <div key={specialty} className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
                          <span className="text-2xl">{icons[specialty] || '🏆'}</span>
                          {specialty}
                        </h4>
                        
                        <div className="space-y-2">
                          {restaurants.slice(0, 3).map((restaurant, index) => (
                            <div key={restaurant.id} className="flex items-center gap-3 p-2 bg-white rounded">
                              <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {index + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-800 text-sm truncate">{restaurant.name}</p>
                                <div className="flex items-center gap-1">
                                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                  <span className="text-xs text-gray-600">{restaurant.rating}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="text-center mt-3">
                          <Link
                            href={`/admin/rankings/specialty/${encodeURIComponent(specialty)}`}
                            className="text-red-600 hover:text-red-700 text-xs font-medium"
                          >
                            Ver ranking completo
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}