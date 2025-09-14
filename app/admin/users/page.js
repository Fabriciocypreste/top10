'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  Users,
  UserPlus,
  Search,
  Filter,
  Edit,
  Ban,
  Eye,
  Crown,
  Building2,
  Star,
  Camera,
  MessageCircle,
  Calendar
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchUsers();
  }, [router]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Simulando dados de usuários
      const mockUsers = [
        {
          id: '1',
          username: 'admin',
          name: 'Administrador',
          email: 'admin@topifoodvilavelha.com',
          userType: 'admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          joinDate: '2024-01-15T10:00:00Z',
          lastActive: '2024-12-15T14:30:00Z',
          status: 'active',
          stats: {
            reviews: 45,
            photos: 23,
            helpful: 156
          }
        },
        {
          id: '2',
          username: 'colaborador',
          name: 'Colaborador',
          email: 'colaborador@topifoodvilavelha.com',
          userType: 'collaborator',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          joinDate: '2024-02-01T09:00:00Z',
          lastActive: '2024-12-15T12:15:00Z',
          status: 'active',
          stats: {
            reviews: 28,
            photos: 15,
            helpful: 89
          }
        },
        {
          id: '3',
          username: 'carlos_silva',
          name: 'Carlos Silva',
          email: 'carlos@email.com',
          userType: 'user',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
          joinDate: '2024-03-10T16:20:00Z',
          lastActive: '2024-12-14T18:45:00Z',
          status: 'active',
          stats: {
            reviews: 12,
            photos: 8,
            helpful: 34
          }
        },
        {
          id: '4',
          username: 'ana_costa',
          name: 'Ana Costa',
          email: 'ana@email.com',
          userType: 'user',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b0e95b1d?w=150&h=150&fit=crop&crop=face',
          joinDate: '2024-04-05T11:30:00Z',
          lastActive: '2024-12-13T20:10:00Z',
          status: 'active',
          stats: {
            reviews: 8,
            photos: 12,
            helpful: 28
          }
        },
        {
          id: '5',
          username: 'pedro_santos',
          name: 'Pedro Santos',
          email: 'pedro@email.com',
          userType: 'user',
          avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
          joinDate: '2024-05-20T14:45:00Z',
          lastActive: '2024-12-10T16:20:00Z',
          status: 'suspended',
          stats: {
            reviews: 3,
            photos: 2,
            helpful: 5
          }
        }
      ];
      
      setUsers(mockUsers);
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    try {
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { ...user, status: newStatus }
          : user
      ));
    } catch (error) {
      console.error('Erro ao alterar status do usuário:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-green-100 text-green-800',
      suspended: 'bg-red-100 text-red-800',
      inactive: 'bg-gray-100 text-gray-800'
    };

    const labels = {
      active: 'Ativo',
      suspended: 'Suspenso',
      inactive: 'Inativo'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getUserTypeIcon = (userType) => {
    switch (userType) {
      case 'admin':
        return <Crown className="h-4 w-4 text-yellow-600" />;
      case 'collaborator':
        return <Building2 className="h-4 w-4 text-blue-600" />;
      default:
        return <Users className="h-4 w-4 text-gray-600" />;
    }
  };

  const getUserTypeLabel = (userType) => {
    const labels = {
      admin: 'Administrador',
      collaborator: 'Colaborador',
      user: 'Usuário'
    };
    return labels[userType] || 'Usuário';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || user.userType === selectedFilter || user.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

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
                <h1 className="text-2xl font-bold text-gray-800">Gerenciar Usuários</h1>
                <p className="text-gray-600">Administre usuários, permissões e status</p>
              </div>
            </div>
            
            <Link
              href="/admin/users/new"
              className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              Novo Usuário
            </Link>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-800">{users.length}</p>
              <p className="text-gray-600 text-sm">Total de Usuários</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {users.filter(u => u.status === 'active').length}
              </p>
              <p className="text-gray-600 text-sm">Usuários Ativos</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">
                {users.filter(u => u.userType === 'admin').length + users.filter(u => u.userType === 'collaborator').length}
              </p>
              <p className="text-gray-600 text-sm">Staff</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">
                {users.filter(u => u.status === 'suspended').length}
              </p>
              <p className="text-gray-600 text-sm">Suspensos</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-700">Filtros:</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {[
                  { key: 'all', label: 'Todos' },
                  { key: 'admin', label: 'Admins' },
                  { key: 'collaborator', label: 'Colaboradores' },
                  { key: 'user', label: 'Usuários' },
                  { key: 'active', label: 'Ativos' },
                  { key: 'suspended', label: 'Suspensos' }
                ].map(filter => (
                  <button
                    key={filter.key}
                    onClick={() => setSelectedFilter(filter.key)}
                    className={`px-3 py-1 rounded-lg font-medium transition-colors text-sm ${
                      selectedFilter === filter.key
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-auto">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none w-full md:w-80"
              />
            </div>
          </div>
        </div>

        {/* Users List */}
        <div className="space-y-4">
          {loading ? (
            [...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-8 bg-gray-200 rounded w-20"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
              </div>
            ))
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Nenhum usuário encontrado.</p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={64}
                      height={64}
                      className="rounded-full object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
                      {getUserTypeIcon(user.userType)}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-800 text-lg">{user.name}</h3>
                      {getStatusBadge(user.status)}
                      <span className="text-sm text-gray-500 capitalize">
                        {getUserTypeLabel(user.userType)}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-1">@{user.username}</p>
                    <p className="text-gray-600 text-sm mb-3">{user.email}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Desde {new Date(user.joinDate).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>Ativo {new Date(user.lastActive).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center gap-4">
                    {/* User Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-yellow-600">
                          <MessageCircle className="h-4 w-4" />
                          <span className="font-semibold">{user.stats.reviews}</span>
                        </div>
                        <p className="text-xs text-gray-500">Reviews</p>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-center gap-1 text-blue-600">
                          <Camera className="h-4 w-4" />
                          <span className="font-semibold">{user.stats.photos}</span>
                        </div>
                        <p className="text-xs text-gray-500">Fotos</p>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-center gap-1 text-green-600">
                          <Star className="h-4 w-4" />
                          <span className="font-semibold">{user.stats.helpful}</span>
                        </div>
                        <p className="text-xs text-gray-500">Úteis</p>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Visualizar"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      
                      <Link
                        href={`/admin/users/${user.id}/edit`}
                        className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      
                      {user.status === 'active' ? (
                        <button
                          onClick={() => handleStatusChange(user.id, 'suspended')}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Suspender"
                        >
                          <Ban className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleStatusChange(user.id, 'active')}
                          className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Reativar"
                        >
                          <Users className="h-4 w-4" />
                        </button>
                      )}
                    </div>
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