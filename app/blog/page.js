'use client';

import { useState } from 'react';
import { Calendar, User, Clock, ArrowRight, Tag, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "Top 5 Melhores Pizzarias de Vila Velha em 2024",
      excerpt: "Descubra as pizzarias que estão conquistando o paladar dos capixabas com suas receitas únicas e ingredientes premium.",
      content: "A pizza capixaba tem características próprias que a diferenciam das demais regiões...",
      author: "Redação Top iFood VV",
      category: "Rankings",
      date: "15 de Dezembro, 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      tags: ["pizza", "ranking", "vila-velha", "italiana"]
    },
    {
      id: 2,
      title: "Moqueca Capixaba: Tradição que Conquista",
      excerpt: "A moqueca capixaba é muito mais que um prato típico - é um patrimônio cultural que se reinventa nos melhores restaurantes da cidade.",
      content: "A verdadeira moqueca capixaba possui características únicas que a tornam especial...",
      author: "Chef Maria Santos",
      category: "Culinária Local",
      date: "12 de Dezembro, 2024",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
      tags: ["moqueca", "capixaba", "tradicao", "frutos-do-mar"]
    },
    {
      id: 3,
      title: "Hambúrgueres Artesanais: A Nova Tendência",
      excerpt: "O movimento dos hambúrgueres artesanais chegou com força em Vila Velha. Conheça os estabelecimentos que lideram essa revolução.",
      content: "Os hambúrgueres artesanais representam uma nova forma de enxergar o fast food...",
      author: "João Oliveira",
      category: "Tendências",
      date: "10 de Dezembro, 2024",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      tags: ["hamburguer", "artesanal", "tendencia", "gourmet"]
    },
    {
      id: 4,
      title: "Açaí: O Superfood que Virou Paixão Capixaba",
      excerpt: "Do Norte ao Espírito Santo, o açaí conquistou o coração dos capixabas. Saiba onde encontrar os melhores bowls da cidade.",
      content: "O açaí transcendeu sua origem amazônica e se tornou uma paixão nacional...",
      author: "Ana Carolina",
      category: "Saúde e Bem-estar",
      date: "8 de Dezembro, 2024",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      tags: ["acai", "saude", "superfood", "bowl"]
    },
    {
      id: 5,
      title: "Como Escolher o Melhor Restaurante no iFood",
      excerpt: "Dicas práticas para não errar na escolha do seu restaurante favorito no iFood. Aprenda a interpretar avaliações e dados.",
      content: "Escolher um bom restaurante no iFood vai além de olhar apenas a nota...",
      author: "Equipe Top iFood VV",
      category: "Dicas",
      date: "5 de Dezembro, 2024",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      tags: ["dicas", "ifood", "avaliacao", "escolha"]
    },
    {
      id: 6,
      title: "Culinária Italiana em Vila Velha: Tradição e Inovação",
      excerpt: "A influência italiana na gastronomia capixaba é forte. Conheça os restaurantes que preservam e inovam essa tradição.",
      content: "A imigração italiana deixou marcas profundas na culinária do Espírito Santo...",
      author: "Giuseppe Romano",
      category: "História Gastronômica",
      date: "3 de Dezembro, 2024",
      readTime: "9 min",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      tags: ["italiana", "historia", "tradicao", "imigracao"]
    }
  ];

  const categories = ['Todas', 'Rankings', 'Culinária Local', 'Tendências', 'Saúde e Bem-estar', 'Dicas', 'História Gastronômica'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || selectedCategory === 'Todas' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-red-500 p-2 rounded-xl">
                <span className="text-white text-xl">📰</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Top iFood Vila Velha</h1>
                <p className="text-gray-600 text-sm">Blog Gastronômico</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">Restaurantes</Link>
              <Link href="/specialties" className="text-gray-600 hover:text-gray-800">Especialidades</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">Top 10</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-800">Quem Somos</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contato</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">📰</div>
          <h1 className="text-4xl font-bold mb-4">Blog Gastronômico</h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            Novidades, dicas e histórias sobre a melhor gastronomia de Vila Velha
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar artigos, tags ou categorias..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category === 'Todas' ? 'all' : category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="font-bold text-xl text-gray-800 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold text-sm transition-colors"
                >
                  Ler mais
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Nenhum artigo encontrado</h3>
            <p className="text-gray-500">
              Tente ajustar os filtros ou buscar por outros termos
            </p>
          </div>
        )}

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
          <div className="text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Receba nossas novidades
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Seja o primeiro a saber sobre novos rankings, restaurantes e dicas gastronômicas de Vila Velha
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Inscrever-se
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}