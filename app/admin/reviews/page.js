'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, User, Calendar, MessageCircle, ThumbsUp, ThumbsDown, 
  Flag, Check, X, Eye, Filter, AlertTriangle, Clock
} from 'lucide-react';

export default function ReviewsManagement() {
  const [reviews, setReviews] = useState([]);
  const [pendingReviews, setPendingReviews] = useState([]);
  const [flaggedReviews, setFlaggedReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRating, setFilterRating] = useState('all');
  const [selectedReview, setSelectedReview] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // Mock data - Em produção seria da API
  const mockReviews = [
    {
      id: 1,
      restaurantName: 'Preferito Restaurante',
      userName: 'Maria Silva',
      userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b886',
      rating: 4.5,
      title: 'Pizza excelente!',
      content: 'A pizza margherita estava perfeita. Massa fininha, molho saboroso e ingredientes frescos. Recomendo!',
      date: '2024-01-15',
      status: 'approved',
      likes: 23,
      dislikes: 2,
      flagged: false,
      helpful: 15,
      photos: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38']
    },
    {
      id: 2,
      restaurantName: 'Chicohamburger',
      userName: 'João Santos',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      rating: 2.0,
      title: 'Decepcionante',
      content: 'Hambúrguer veio frio, batata murcha e demorou mais de 1 hora para chegar. Não recomendo.',
      date: '2024-01-14',
      status: 'pending',
      likes: 8,
      dislikes: 1,
      flagged: true,
      helpful: 4,
      photos: []
    },
    {
      id: 3,
      restaurantName: 'Atlântica Praia da Costa',
      userName: 'Ana Costa',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      rating: 5.0,
      title: 'Moqueca sensacional!',
      content: 'A melhor moqueca que já comi em Vila Velha. Peixe fresquinho, temperos na medida certa e apresentação impecável.',
      date: '2024-01-13',
      status: 'approved',
      likes: 45,
      dislikes: 0,
      flagged: false,
      helpful: 32,
      photos: ['https://images.unsplash.com/photo-1696071506684-98cc784a89df']
    },
    {
      id: 4,
      restaurantName: 'Coxinha da Vovó',
      userName: 'Pedro Lima',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      rating: 4.8,
      title: 'Coxinha tradicional',
      content: 'Realmente lembra a coxinha da vovó. Massa sequinha, recheio generoso e preço justo.',
      date: '2024-01-12',
      status: 'pending',
      likes: 12,
      dislikes: 0,
      flagged: false,
      helpful: 8,
      photos: ['https://images.unsplash.com/photo-1709114107937-6dec855d9ab5']
    },
    {
      id: 5,
      restaurantName: 'Pizza Decepção Total',
      userName: 'Fernanda Oliveira',
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
      rating: 1.0,
      title: 'PÉSSIMO! Não peçam!',
      content: 'Pizza horrível, parecia papelão. Dinheiro jogado fora. Esse lugar deveria fechar!',
      date: '2024-01-11',
      status: 'flagged',
      likes: 67,
      dislikes: 3,
      flagged: true,
      helpful: 45,
      photos: []
    }
  ];

  useEffect(() => {
    // Simular carregamento
    setTimeout(() => {
      setReviews(mockReviews);
      setPendingReviews(mockReviews.filter(r => r.status === 'pending'));
      setFlaggedReviews(mockReviews.filter(r => r.flagged));
      setLoading(false);
    }, 1000);
  }, []);

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.restaurantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus;
    const matchesRating = filterRating === 'all' || 
                         (filterRating === 'high' && review.rating >= 4) ||
                         (filterRating === 'medium' && review.rating >= 3 && review.rating < 4) ||
                         (filterRating === 'low' && review.rating < 3);
    
    return matchesSearch && matchesStatus && matchesRating;
  });

  const handleApproveReview = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId 
        ? { ...review, status: 'approved' }
        : review
    ));
    setPendingReviews(pendingReviews.filter(r => r.id !== reviewId));
  };

  const handleRejectReview = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId 
        ? { ...review, status: 'rejected' }
        : review
    ));
    setPendingReviews(pendingReviews.filter(r => r.id !== reviewId));
  };

  const handleFlagReview = (reviewId) => {
    setReviews(reviews.map(review => 
      review.id === reviewId 
        ? { ...review, flagged: !review.flagged, status: 'flagged' }
        : review
    ));
  };

  const handleViewReview = (review) => {
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Aprovada</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pendente</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rejeitada</Badge>;
      case 'flagged':
        return <Badge className="bg-orange-100 text-orange-800">Sinalizada</Badge>;
      default:
        return <Badge variant="secondary">Desconhecido</Badge>;
    }
  };

  const getRatingStars = (rating) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating 
                ? 'text-yellow-500 fill-current' 
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando avaliações...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestão de Avaliações</h1>
            <p className="text-gray-600 mt-1">Modere e gerencie todas as avaliações da plataforma</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-yellow-600">
              {pendingReviews.length} Pendentes
            </Badge>
            <Badge variant="outline" className="text-red-600">
              {flaggedReviews.length} Sinalizadas
            </Badge>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Avaliações</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reviews.length}</div>
            <p className="text-xs text-muted-foreground">na plataforma</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingReviews.length}</div>
            <p className="text-xs text-muted-foreground">aguardando moderação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sinalizadas</CardTitle>
            <Flag className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{flaggedReviews.length}</div>
            <p className="text-xs text-muted-foreground">precisam de atenção</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {reviews.length > 0 
                ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
                : '0.0'
              }
            </div>
            <p className="text-xs text-muted-foreground">rating geral</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">Todas ({reviews.length})</TabsTrigger>
          <TabsTrigger value="pending">Pendentes ({pendingReviews.length})</TabsTrigger>
          <TabsTrigger value="flagged">Sinalizadas ({flaggedReviews.length})</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filtros e Busca
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="search">Buscar</Label>
                  <Input
                    id="search"
                    placeholder="Restaurante, usuário ou conteúdo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="status-filter">Status</Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Status</SelectItem>
                      <SelectItem value="approved">Aprovadas</SelectItem>
                      <SelectItem value="pending">Pendentes</SelectItem>
                      <SelectItem value="rejected">Rejeitadas</SelectItem>
                      <SelectItem value="flagged">Sinalizadas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rating-filter">Avaliação</Label>
                  <Select value={filterRating} onValueChange={setFilterRating}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as Avaliações</SelectItem>
                      <SelectItem value="high">Alta (4+ estrelas)</SelectItem>
                      <SelectItem value="medium">Média (3-4 estrelas)</SelectItem>
                      <SelectItem value="low">Baixa (Menos de 3)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews Table */}
          <Card>
            <CardHeader>
              <CardTitle>Lista de Avaliações ({filteredReviews.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Restaurante</TableHead>
                    <TableHead>Avaliação</TableHead>
                    <TableHead>Conteúdo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Engajamento</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReviews.map((review) => (
                    <TableRow key={review.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <img 
                            src={review.userAvatar} 
                            alt={review.userName}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium text-sm">{review.userName}</div>
                            <div className="text-xs text-gray-500">{review.date}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-sm">{review.restaurantName}</div>
                      </TableCell>
                      <TableCell>
                        {getRatingStars(review.rating)}
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium text-sm mb-1">{review.title}</div>
                          <div className="text-xs text-gray-600 truncate">
                            {review.content.length > 100 
                              ? `${review.content.substring(0, 100)}...`
                              : review.content
                            }
                          </div>
                          {review.photos.length > 0 && (
                            <Badge variant="outline" className="mt-1 text-xs">
                              {review.photos.length} foto(s)
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getStatusBadge(review.status)}
                          {review.flagged && (
                            <Badge variant="destructive" className="text-xs">
                              <Flag className="w-3 h-3 mr-1" />
                              Sinalizada
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center text-xs">
                            <ThumbsUp className="w-3 h-3 mr-1 text-green-600" />
                            {review.likes}
                            <ThumbsDown className="w-3 h-3 ml-2 mr-1 text-red-600" />
                            {review.dislikes}
                          </div>
                          <div className="text-xs text-gray-500">
                            {review.helpful} acharam útil
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleViewReview(review)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {review.status === 'pending' && (
                            <>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleApproveReview(review.id)}
                                className="text-green-600"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleRejectReview(review.id)}
                                className="text-red-600"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleFlagReview(review.id)}
                            className={review.flagged ? "text-orange-600" : "text-gray-600"}
                          >
                            <Flag className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-yellow-600" />
                Avaliações Pendentes de Moderação
              </CardTitle>
              <CardDescription>
                Estas avaliações precisam ser aprovadas ou rejeitadas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingReviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <img 
                            src={review.userAvatar} 
                            alt={review.userName}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium">{review.userName}</div>
                            <div className="text-sm text-gray-500">{review.restaurantName}</div>
                          </div>
                          <div className="ml-auto">
                            {getRatingStars(review.rating)}
                          </div>
                        </div>
                        <h4 className="font-medium mb-2">{review.title}</h4>
                        <p className="text-gray-700 mb-3">{review.content}</p>
                        {review.photos.length > 0 && (
                          <div className="flex space-x-2 mb-3">
                            {review.photos.map((photo, index) => (
                              <img 
                                key={index}
                                src={photo} 
                                alt="Foto da avaliação"
                                className="w-20 h-20 rounded object-cover"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm text-gray-500">
                        Enviada em {review.date}
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm"
                          onClick={() => handleApproveReview(review.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Aprovar
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectReview(review.id)}
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <X className="w-4 h-4 mr-1" />
                          Rejeitar
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {pendingReviews.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Nenhuma avaliação pendente no momento
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flagged" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
                Avaliações Sinalizadas
              </CardTitle>
              <CardDescription>
                Estas avaliações foram reportadas pelos usuários e precisam de análise
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {flaggedReviews.map((review) => (
                  <div key={review.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <img 
                            src={review.userAvatar} 
                            alt={review.userName}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium">{review.userName}</div>
                            <div className="text-sm text-gray-500">{review.restaurantName}</div>
                          </div>
                          <Badge variant="destructive" className="ml-auto">
                            <Flag className="w-3 h-3 mr-1" />
                            Sinalizada
                          </Badge>
                        </div>
                        <h4 className="font-medium mb-2">{review.title}</h4>
                        <p className="text-gray-700 mb-3">{review.content}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Avaliação: {getRatingStars(review.rating)}</span>
                          <span>Data: {review.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-red-200">
                      <div className="text-sm text-red-600">
                        <AlertTriangle className="w-4 h-4 inline mr-1" />
                        Conteúdo reportado pelos usuários
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => handleFlagReview(review.id)}
                        >
                          Remover Sinalização
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectReview(review.id)}
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          Remover Avaliação
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {flaggedReviews.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Nenhuma avaliação sinalizada no momento
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição de Avaliações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = reviews.filter(r => Math.floor(r.rating) === stars).length;
                    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    
                    return (
                      <div key={stars} className="flex items-center space-x-3">
                        <div className="flex items-center min-w-[60px]">
                          <span className="text-sm mr-1">{stars}</span>
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-600 h-2 rounded-full" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 min-w-[40px]">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas de Engajamento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total de Likes</span>
                    <span className="text-lg font-bold text-green-600">
                      {reviews.reduce((acc, r) => acc + r.likes, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total de Dislikes</span>
                    <span className="text-lg font-bold text-red-600">
                      {reviews.reduce((acc, r) => acc + r.dislikes, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Avaliações com Fotos</span>
                    <span className="text-lg font-bold text-blue-600">
                      {reviews.filter(r => r.photos.length > 0).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Avaliações Úteis</span>
                    <span className="text-lg font-bold text-purple-600">
                      {reviews.reduce((acc, r) => acc + r.helpful, 0)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* View Review Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedReview && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-3">
                  <img 
                    src={selectedReview.userAvatar} 
                    alt={selectedReview.userName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div>{selectedReview.title}</div>
                    <div className="text-sm text-gray-500 font-normal">
                      Por {selectedReview.userName} • {selectedReview.date}
                    </div>
                  </div>
                </DialogTitle>
                <DialogDescription>
                  Avaliação para {selectedReview.restaurantName}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    {getRatingStars(selectedReview.rating)}
                    {getStatusBadge(selectedReview.status)}
                  </div>
                  <p className="text-gray-700">{selectedReview.content}</p>
                </div>
                
                {selectedReview.photos.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Fotos:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedReview.photos.map((photo, index) => (
                        <img 
                          key={index}
                          src={photo} 
                          alt="Foto da avaliação"
                          className="w-full h-40 rounded object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <ThumbsUp className="w-4 h-4 mr-1 text-green-600" />
                      {selectedReview.likes} likes
                    </div>
                    <div className="flex items-center">
                      <ThumbsDown className="w-4 h-4 mr-1 text-red-600" />
                      {selectedReview.dislikes} dislikes
                    </div>
                    <div>{selectedReview.helpful} acharam útil</div>
                  </div>
                  
                  {selectedReview.status === 'pending' && (
                    <div className="flex space-x-2">
                      <Button 
                        size="sm"
                        onClick={() => {
                          handleApproveReview(selectedReview.id);
                          setIsViewModalOpen(false);
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Aprovar
                      </Button>
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          handleRejectReview(selectedReview.id);
                          setIsViewModalOpen(false);
                        }}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Rejeitar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}