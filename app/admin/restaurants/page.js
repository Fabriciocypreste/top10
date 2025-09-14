'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, Edit, Trash2, Star, MapPin, Phone, Clock, DollarSign, 
  Users, Camera, TrendingUp, AlertTriangle, Eye, Filter 
} from 'lucide-react';

export default function RestaurantsManagement() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newRestaurant, setNewRestaurant] = useState({
    name: '',
    description: '',
    category: '',
    address: '',
    phone: '',
    imageUrl: '',
    logoUrl: '',
    priceRange: '',
    neighborhood: '',
    specialties: []
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch('/api/restaurants');
      const data = await response.json();
      setRestaurants(data.restaurants || []);
    } catch (error) {
      console.error('Erro ao carregar restaurantes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || restaurant.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && restaurant.isOpen) ||
                         (filterStatus === 'inactive' && !restaurant.isOpen);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleCreateRestaurant = async () => {
    try {
      // Aqui seria feita a requisição para criar o restaurante
      console.log('Criando restaurante:', newRestaurant);
      setIsCreateModalOpen(false);
      setNewRestaurant({
        name: '',
        description: '',
        category: '',
        address: '',
        phone: '',
        imageUrl: '',
        logoUrl: '',
        priceRange: '',
        neighborhood: '',
        specialties: []
      });
      fetchRestaurants();
    } catch (error) {
      console.error('Erro ao criar restaurante:', error);
    }
  };

  const handleEditRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setIsEditModalOpen(true);
  };

  const handleDeleteRestaurant = async (restaurantId) => {
    if (window.confirm('Tem certeza que deseja excluir este restaurante?')) {
      try {
        // Aqui seria feita a requisição para deletar o restaurante
        console.log('Deletando restaurante:', restaurantId);
        fetchRestaurants();
      } catch (error) {
        console.error('Erro ao deletar restaurante:', error);
      }
    }
  };

  const getStatusBadge = (restaurant) => {
    if (restaurant.isOpen) {
      return <Badge className="bg-green-100 text-green-800">Ativo</Badge>;
    }
    return <Badge variant="secondary">Inativo</Badge>;
  };

  const getRatingBadge = (rating) => {
    if (rating >= 4.5) return <Badge className="bg-green-100 text-green-800">Excelente</Badge>;
    if (rating >= 4.0) return <Badge className="bg-blue-100 text-blue-800">Muito Bom</Badge>;
    if (rating >= 3.5) return <Badge className="bg-yellow-100 text-yellow-800">Bom</Badge>;
    if (rating >= 3.0) return <Badge className="bg-orange-100 text-orange-800">Regular</Badge>;
    return <Badge className="bg-red-100 text-red-800">Ruim</Badge>;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando restaurantes...</p>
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
            <h1 className="text-3xl font-bold text-gray-900">Gestão de Restaurantes</h1>
            <p className="text-gray-600 mt-1">Gerencie todos os restaurantes cadastrados na plataforma</p>
          </div>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Novo Restaurante
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Cadastrar Novo Restaurante</DialogTitle>
                <DialogDescription>
                  Preencha as informações do novo restaurante
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nome do Restaurante</Label>
                    <Input
                      id="name"
                      value={newRestaurant.name}
                      onChange={(e) => setNewRestaurant({...newRestaurant, name: e.target.value})}
                      placeholder="Ex: Preferito Restaurante"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Categoria</Label>
                    <Select onValueChange={(value) => setNewRestaurant({...newRestaurant, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Italiana">Italiana</SelectItem>
                        <SelectItem value="Hamburgueria">Hamburgueria</SelectItem>
                        <SelectItem value="Frutos do Mar">Frutos do Mar</SelectItem>
                        <SelectItem value="Salgaderia">Salgaderia</SelectItem>
                        <SelectItem value="Pizza">Pizza</SelectItem>
                        <SelectItem value="Brasileira">Brasileira</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={newRestaurant.description}
                    onChange={(e) => setNewRestaurant({...newRestaurant, description: e.target.value})}
                    placeholder="Descreva o restaurante..."
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="address">Endereço</Label>
                    <Input
                      id="address"
                      value={newRestaurant.address}
                      onChange={(e) => setNewRestaurant({...newRestaurant, address: e.target.value})}
                      placeholder="Rua, número, bairro"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={newRestaurant.phone}
                      onChange={(e) => setNewRestaurant({...newRestaurant, phone: e.target.value})}
                      placeholder="(27) 3333-4444"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="neighborhood">Bairro</Label>
                    <Select onValueChange={(value) => setNewRestaurant({...newRestaurant, neighborhood: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o bairro" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Praia da Costa">Praia da Costa</SelectItem>
                        <SelectItem value="Centro">Centro</SelectItem>
                        <SelectItem value="Glória">Glória</SelectItem>
                        <SelectItem value="Paul">Paul</SelectItem>
                        <SelectItem value="Itapoã">Itapoã</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priceRange">Faixa de Preço</Label>
                    <Select onValueChange={(value) => setNewRestaurant({...newRestaurant, priceRange: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a faixa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="$">$ - Econômico</SelectItem>
                        <SelectItem value="$$">$$ - Moderado</SelectItem>
                        <SelectItem value="$$$">$$$ - Caro</SelectItem>
                        <SelectItem value="$$$$">$$$$ - Muito Caro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="imageUrl">URL da Imagem Principal</Label>
                    <Input
                      id="imageUrl"
                      value={newRestaurant.imageUrl}
                      onChange={(e) => setNewRestaurant({...newRestaurant, imageUrl: e.target.value})}
                      placeholder="https://exemplo.com/imagem.jpg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="logoUrl">URL do Logo</Label>
                    <Input
                      id="logoUrl"
                      value={newRestaurant.logoUrl}
                      onChange={(e) => setNewRestaurant({...newRestaurant, logoUrl: e.target.value})}
                      placeholder="https://exemplo.com/logo.jpg"
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleCreateRestaurant}>
                  Cadastrar Restaurante
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Restaurantes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{restaurants.length}</div>
            <p className="text-xs text-muted-foreground">cadastrados na plataforma</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ativos</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {restaurants.filter(r => r.isOpen).length}
            </div>
            <p className="text-xs text-muted-foreground">funcionando normalmente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {restaurants.length > 0 
                ? (restaurants.reduce((acc, r) => acc + r.rating, 0) / restaurants.length).toFixed(1)
                : '0.0'
              }
            </div>
            <p className="text-xs text-muted-foreground">rating geral</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Com Problemas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {restaurants.filter(r => r.rageReports > 5).length}
            </div>
            <p className="text-xs text-muted-foreground">com múltiplas reclamações</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filtros e Busca
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="search">Buscar Restaurante</Label>
              <Input
                id="search"
                placeholder="Nome ou categoria..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="category-filter">Categoria</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Categorias</SelectItem>
                  <SelectItem value="Italiana">Italiana</SelectItem>
                  <SelectItem value="Hamburgueria">Hamburgueria</SelectItem>
                  <SelectItem value="Frutos do Mar">Frutos do Mar</SelectItem>
                  <SelectItem value="Salgaderia">Salgaderia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status-filter">Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Status</SelectItem>
                  <SelectItem value="active">Ativos</SelectItem>
                  <SelectItem value="inactive">Inativos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Restaurants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Restaurantes ({filteredRestaurants.length})</CardTitle>
          <CardDescription>
            Gerencie todos os restaurantes cadastrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Restaurante</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Avaliação</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Problemas</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRestaurants.map((restaurant) => (
                <TableRow key={restaurant.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <img 
                        src={restaurant.logoUrl} 
                        alt={restaurant.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium">{restaurant.name}</div>
                        <div className="text-sm text-gray-500">{restaurant.priceRange}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{restaurant.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                      {restaurant.neighborhood}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="ml-1 font-medium">{restaurant.rating}</span>
                      </div>
                      {getRatingBadge(restaurant.rating)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(restaurant)}
                  </TableCell>
                  <TableCell>
                    {restaurant.rageReports > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {restaurant.rageReports} reclamações
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEditRestaurant(restaurant)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteRestaurant(restaurant.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}