'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  TrendingUp,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Users,
  Star,
  Camera,
  MessageCircle,
  Eye,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30days');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('cms_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchReports();
    fetchAnalytics();
  }, [router, dateRange]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      // Simulando dados de relatórios
      const mockReports = [
        {
          id: '1',
          name: 'Relatório de Rankings - Dezembro 2024',
          type: 'rankings',
          status: 'completed',
          createdAt: '2024-12-15T10:00:00Z',
          downloadUrl: '/reports/rankings-dezembro-2024.pdf'
        },
        {
          id: '2',
          name: 'Análise de Satisfação dos Usuários',
          type: 'satisfaction',
          status: 'completed',
          createdAt: '2024-12-14T15:30:00Z',
          downloadUrl: '/reports/satisfacao-usuarios.pdf'
        },
        {
          id: '3',
          name: 'Relatório de Fotos Moderadas',
          type: 'moderation',
          status: 'processing',
          createdAt: '2024-12-15T14:00:00Z',
          downloadUrl: null
        }
      ];
      
      setReports(mockReports);
    } catch (error) {
      console.error('Erro ao buscar relatórios:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      // Simulando dados analíticos
      const mockAnalytics = {
        totalUsers: 1248,
        totalReviews: 445,
        totalPhotos: 189,
        totalRestaurants: 15,
        averageRating: 4.2,
        conversionRate: 78,
        userGrowth: 12.5,
        reviewGrowth: 8.3,
        photoGrowth: 15.7,
        topCategories: [
          { name: 'Pizza', count: 156, percentage: 35 },
          { name: 'Hambúrguer', count: 98, percentage: 22 },
          { name: 'Açaí', count: 67, percentage: 15 },
          { name: 'Moqueca', count: 45, percentage: 10 },
          { name: 'Outros', count: 79, percentage: 18 }
        ],
        satisfactionDistribution: [
          { rating: 5, count: 189, percentage: 42 },
          { rating: 4, count: 156, percentage: 35 },
          { rating: 3, count: 67, percentage: 15 },
          { rating: 2, count: 22, percentage: 5 },
          { rating: 1, count: 11, percentage: 3 }
        ]
      };
      
      setAnalytics(mockAnalytics);
    } catch (error) {
      console.error('Erro ao buscar analytics:', error);
    }
  };

  const generateReport = async (type) => {
    try {
      // Aqui seria a lógica para gerar um novo relatório
      console.log(`Gerando relatório: ${type}`);
    } catch (error) {
      console.error('Erro ao gerar relatório:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800'
    };

    const labels = {
      completed: 'Concluído',
      processing: 'Processando',
      failed: 'Falha'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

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
                <h1 className="text-2xl font-bold text-gray-800">Relatórios e Analytics</h1>
                <p className="text-gray-600">Análises detalhadas e insights da plataforma</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              >
                <option value="7days">Últimos 7 dias</option>
                <option value="30days">Últimos 30 dias</option>
                <option value="90days">Últimos 90 dias</option>
                <option value="year">Este ano</option>
              </select>
              
              <button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Atualizar
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Usuários Ativos</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{analytics.totalUsers?.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 text-sm font-medium">+{analytics.userGrowth}%</span>
                </div>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avaliações</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{analytics.totalReviews}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 text-sm font-medium">+{analytics.reviewGrowth}%</span>
                </div>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <MessageCircle className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Fotos Enviadas</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{analytics.totalPhotos}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 text-sm font-medium">+{analytics.photoGrowth}%</span>
                </div>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Camera className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avaliação Média</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{analytics.averageRating}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-gray-600 text-sm">{analytics.conversionRate}% satisfação</span>
                </div>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Categories Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Categorias Mais Populares</h3>
              <PieChart className="h-5 w-5 text-gray-500" />
            </div>
            
            <div className="space-y-4">
              {analytics.topCategories?.map((category, index) => (
                <div key={category.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${
                      index === 0 ? 'bg-red-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-green-500' :
                      index === 3 ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="font-medium text-gray-800">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{category.count}</p>
                    <p className="text-sm text-gray-500">{category.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Satisfaction Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Distribuição de Satisfação</h3>
              <BarChart3 className="h-5 w-5 text-gray-500" />
            </div>
            
            <div className="space-y-3">
              {analytics.satisfactionDistribution?.map((item) => (
                <div key={item.rating} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="font-medium text-gray-800">{item.rating}</span>
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-800">Relatórios Gerados</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => generateReport('rankings')}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Gerar Ranking
                </button>
                <button
                  onClick={() => generateReport('satisfaction')}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                >
                  Análise Satisfação
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mb-4 mx-auto"></div>
                <p className="text-gray-600">Carregando relatórios...</p>
              </div>
            ) : reports.length === 0 ? (
              <div className="text-center py-8">
                <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Nenhum relatório gerado ainda.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-4">
                      <div className="bg-gray-100 p-3 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{report.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(report.createdAt).toLocaleDateString('pt-BR')}</span>
                          <span>•</span>
                          {getStatusBadge(report.status)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {report.downloadUrl && (
                        <a
                          href={report.downloadUrl}
                          download
                          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </a>
                      )}
                      <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                        <Eye className="h-4 w-4" />
                        Visualizar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}