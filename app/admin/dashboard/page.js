'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  BarChart3, 
  Users, 
  MessageCircle, 
  Star, 
  TrendingUp, 
  Eye,
  FileText,
  Camera,
  Crown,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalRestaurants: 15,
    totalReviews: 245,
    totalPhotos: 89,
    activeUsers: 1248,
    pendingReviews: 12,
    pendingPhotos: 8
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    const userData = localStorage.getItem('cms_user');
    
    if (!token || !userData) {
      router.push('/admin');
      return;
    }

    setUser(JSON.parse(userData));
    fetchRecentActivity();
  }, [router]);

  const fetchRecentActivity = async () => {
    // Simulando atividades recentes
    setRecentActivity([
      {
        id: 1,
        type: 'review',
        user: 'Carlos M.',
        action: 'Nova avaliação',
        target: 'Preferito Restaurante',
        status: 'pending',
        time: '5 min atrás'
      },
      {
        id: 2,
        type: 'photo',
        user: 'Ana Silva',
        action: 'Foto enviada',
        target: 'Pizza da Vila Rusticana',
        status: 'approved',
        time: '12 min atrás'
      },
      {
        id: 3,
        type: 'report',
        user: 'Sistema',
        action: 'Relatório de ranking',
        target: 'Melhor Pizza - Dezembro',
        status: 'completed',
        time: '1 hora atrás'
      }
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem('cms_token');
    localStorage.removeItem('cms_user');
    router.push('/admin');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4 mx-auto"></div>
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 p-2 rounded-xl">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">CMS Dashboard</h1>
                <p className="text-gray-600">Top iFood Vila Velha</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium text-gray-800">{user.username}</p>
                <p className="text-sm text-gray-600 capitalize">{user.userType}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-6">
            <div className="space-y-2">
              <Link href="/admin/dashboard" className="flex items-center gap-3 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
                <BarChart3 className="h-5 w-5" />
                Dashboard
              </Link>
              
              <Link href="/admin/reviews" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <MessageCircle className="h-5 w-5" />
                Avaliações
                {stats.pendingReviews > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {stats.pendingReviews}
                  </span>
                )}
              </Link>
              
              <Link href="/admin/photos" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <Camera className="h-5 w-5" />
                Fotos
                {stats.pendingPhotos > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {stats.pendingPhotos}
                  </span>
                )}
              </Link>
              
              <Link href="/admin/rankings" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <Crown className="h-5 w-5" />
                Rankings
              </Link>
              
              <Link href="/admin/restaurants" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <FileText className="h-5 w-5" />
                Restaurantes
              </Link>
              
              <Link href="/admin/users" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <Users className="h-5 w-5" />
                Usuários
              </Link>
              
              <Link href="/admin/reports" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                <TrendingUp className="h-5 w-5" />
                Relatórios
              </Link>
              
              {user.userType === 'admin' && (
                <Link href="/admin/settings" className="flex items-center gap-3 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors">
                  <Settings className="h-5 w-5" />
                  Configurações
                </Link>
              )}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Restaurantes</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalRestaurants}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Avaliações</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalReviews}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Fotos Enviadas</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalPhotos}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Camera className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Usuários Ativos</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stats.activeUsers}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Pending Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Ações Pendentes
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <Link href="/admin/reviews" className="flex items-center justify-between p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-medium text-gray-800">Avaliações Pendentes</p>
                      <p className="text-sm text-gray-600">Aguardando aprovação</p>
                    </div>
                  </div>
                  <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
                    {stats.pendingReviews}
                  </span>
                </Link>

                <Link href="/admin/photos" className="flex items-center justify-between p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <Camera className="h-5 w-5 text-orange-600" />
                    <div>
                      <p className="font-medium text-gray-800">Fotos Pendentes</p>
                      <p className="text-sm text-gray-600">Aguardando moderação</p>
                    </div>
                  </div>
                  <span className="bg-orange-500 text-white text-sm px-3 py-1 rounded-full">
                    {stats.pendingPhotos}
                  </span>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <Eye className="h-5 w-5 text-blue-500" />
                  Atividade Recente
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.status === 'pending' ? 'bg-orange-500' :
                        activity.status === 'approved' ? 'bg-green-500' :
                        'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">
                          <span className="text-blue-600">{activity.user}</span> - {activity.action}
                        </p>
                        <p className="text-xs text-gray-600">{activity.target}</p>
                      </div>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Ações Rápidas</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/admin/restaurants/new" className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-red-400 hover:bg-red-50 transition-colors">
                  <Plus className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Adicionar Restaurante</span>
                </Link>

                <Link href="/admin/rankings/update" className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-yellow-400 hover:bg-yellow-50 transition-colors">
                  <Crown className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Atualizar Rankings</span>
                </Link>

                <Link href="/admin/reports/generate" className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors">
                  <BarChart3 className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-700">Gerar Relatório</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}