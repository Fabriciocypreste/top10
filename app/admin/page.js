'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, Users, Star, TrendingUp, Eye, ThumbsUp, MessageSquare, Camera, PieChart, Settings } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRestaurants: 156,
    totalReviews: 2847,
    totalPhotos: 1523,
    totalUsers: 4982,
    pendingReviews: 23,
    pendingPhotos: 17,
    weeklyEngagement: 8643,
    monthlyGrowth: 15.3
  });

  const [notifications, setNotifications] = useState([
    { id: 1, type: 'review', message: 'Nova avaliação para Preferito Restaurante', time: '2 min atrás', urgent: true },
    { id: 2, type: 'photo', message: '5 novas fotos pendentes de aprovação', time: '15 min atrás', urgent: false },
    { id: 3, type: 'user', message: 'Novo usuário cadastrado: Maria Silva', time: '1h atrás', urgent: false },
    { id: 4, type: 'quiz', message: 'Quiz "Qual seu prato ideal?" com 247 respostas', time: '2h atrás', urgent: false }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'Avaliação aprovada', item: 'Chicohamburger - X-Bacon Especial', user: 'João Santos', rating: 4.5 },
    { id: 2, action: 'Foto aprovada', item: 'Atlântica - Moqueca de Robalo', user: 'Ana Costa', rating: null },
    { id: 3, action: 'Ranking atualizado', item: 'Top 10 Pizzas', user: 'Sistema', rating: null },
    { id: 4, action: 'Nova categoria criada', item: 'Melhor Sobremesa', user: 'Admin', rating: null }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrativo</h1>
            <p className="text-gray-600 mt-1">Gestão completa do Top iFood Ranking</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-2" />
              {notifications.filter(n => n.urgent).length} Urgentes
            </Button>
            <Button>
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Restaurantes</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRestaurants}</div>
            <p className="text-xs text-muted-foreground">+12 este mês</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliações</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReviews}</div>
            <p className="text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-orange-600">{stats.pendingReviews} pendentes</Badge>
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fotos Reais</CardTitle>
            <Camera className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPhotos}</div>
            <p className="text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-blue-600">{stats.pendingPhotos} pendentes</Badge>
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engajamento</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.weeklyEngagement}</div>
            <p className="text-xs text-muted-foreground">+{stats.monthlyGrowth}% este mês</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
          <TabsTrigger value="activity">Atividade Recente</TabsTrigger>
          <TabsTrigger value="quick-actions">Ações Rápidas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2 text-orange-600" />
                  Categorias Mais Avaliadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Pizza</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-orange-100 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <span className="text-xs text-gray-600">847</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Hambúrguer</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-orange-100 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                      </div>
                      <span className="text-xs text-gray-600">695</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Frutos do Mar</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-orange-100 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                      <span className="text-xs text-gray-600">445</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Salgaderia</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-orange-100 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                      <span className="text-xs text-gray-600">342</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Performance Semanal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Novas Avaliações</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-green-600">+23%</Badge>
                      <span className="text-sm font-bold">156</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Fotos Enviadas</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-blue-600">+18%</Badge>
                      <span className="text-sm font-bold">89</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Quiz Completos</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-purple-600">+45%</Badge>
                      <span className="text-sm font-bold">267</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Votações</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-orange-600">+12%</Badge>
                      <span className="text-sm font-bold">423</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Notificações Recentes</CardTitle>
              <CardDescription>Mantenha-se atualizado com as últimas atividades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`flex items-start space-x-4 p-4 rounded-lg ${notification.urgent ? 'bg-red-50 border border-red-200' : 'bg-gray-50'}`}>
                    <div className={`p-2 rounded-full ${notification.urgent ? 'bg-red-100' : 'bg-blue-100'}`}>
                      {notification.type === 'review' && <Star className="w-4 h-4 text-yellow-600" />}
                      {notification.type === 'photo' && <Camera className="w-4 h-4 text-blue-600" />}
                      {notification.type === 'user' && <Users className="w-4 h-4 text-green-600" />}
                      {notification.type === 'quiz' && <MessageSquare className="w-4 h-4 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.time}</p>
                    </div>
                    {notification.urgent && (
                      <Badge variant="destructive">Urgente</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
              <CardDescription>Últimas ações realizadas no sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{activity.action}</Badge>
                        <span className="text-sm font-medium">{activity.item}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Por: {activity.user}</p>
                    </div>
                    {activity.rating && (
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{activity.rating}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quick-actions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Users className="w-5 h-5 mr-2 text-orange-600" />
                  Restaurantes
                </CardTitle>
                <CardDescription>Gerenciar restaurantes cadastrados</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Acessar Gestão</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Star className="w-5 h-5 mr-2 text-yellow-600" />
                  Avaliações
                </CardTitle>
                <CardDescription>Moderar avaliações pendentes</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Moderar ({stats.pendingReviews})</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Camera className="w-5 h-5 mr-2 text-blue-600" />
                  Fotos Reais
                </CardTitle>
                <CardDescription>Aprovar fotos enviadas</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Aprovar ({stats.pendingPhotos})</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Rankings
                </CardTitle>
                <CardDescription>Atualizar rankings mensais</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Gerenciar Rankings</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <MessageSquare className="w-5 h-5 mr-2 text-purple-600" />
                  Quiz & Votações
                </CardTitle>
                <CardDescription>Criar e gerenciar interações</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Criar Conteúdo</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <PieChart className="w-5 h-5 mr-2 text-indigo-600" />
                  Relatórios
                </CardTitle>
                <CardDescription>Análises e insights detalhados</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Ver Relatórios</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}