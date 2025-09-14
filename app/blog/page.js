'use client';

import { useState } from 'react';
import { Calendar, User, Clock, ArrowRight, Tag, Search, Star, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 'pizza-mais-pedida-vila-velha',
      title: "A Pizza Mais Pedida de Vila Velha – Vale a Pena? 🍕",
      excerpt: "Todo mundo adora pizza, mas nem sempre o que parece ser o melhor delivery realmente entrega qualidade. Fizemos uma análise das pizzas mais pedidas de Vila Velha e testamos cada uma para trazer a verdade.",
      content: `Todo mundo adora pizza, mas nem sempre o que parece ser o melhor delivery realmente entrega qualidade. Fizemos uma análise das pizzas mais pedidas de Vila Velha e testamos cada uma para trazer a verdade.

## Nossa Análise Completa:

### 🥇 Pizza Margherita do Preferito – Nota Real: 9/10
**O que prometem:** Pizza artesanal com molho especial e mozzarella de búfala
**O que chega:** Sabor equilibrado, massa crocante, queijo de qualidade real. A foto não mente!
**Preço:** R$ 42,90
**Vale a pena?** ✅ SIM - Uma das melhores da cidade

### 🥈 Pizza Calabresa da Pizzaria Delira – Nota Real: 6/10  
**O que prometem:** Pizza tradicional com calabresa artesanal
**O que chega:** Fotos lindas no app, mas entrega pequena e às vezes chega fria
**Preço:** R$ 38,50
**Vale a pena?** ⚠️ ATENÇÃO - Depende do horário

### 🥉 Pizza Pepperoni da La Bella – Nota Real: 10/10
**O que prometem:** Pizza com pepperoni importado
**O que chega:** SURPRESA! Porção generosa, crocante e muito bem temperada
**Preço:** R$ 45,00
**Vale a pena?** ✅ SIM - Melhor custo-benefício

## 💡 Dica de Ouro:
Confira sempre fotos reais e avaliações recentes para não cair em ciladas. Nossa metodologia testa cada pizza 3 vezes em horários diferentes para garantir consistência.

## Conclusão:
Se você quer pizza de verdade em Vila Velha, nossa recomendação vai além das estrelas do iFood. Use nosso ranking e escolha com segurança!`,
      author: "Redação Top iFood VV",
      category: "Análises Completas",
      date: "15 de Dezembro, 2024",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      tags: ["pizza", "ranking", "vila-velha", "análise"],
      featured: true,
      views: 2847
    },
    {
      id: 'top-5-coxinhas-vila-velha',
      title: "Top 5 Coxinhas que Valem Cada Mordida 🥟",
      excerpt: "Coxinha é paixão nacional e todo delivery tem sua promessa de 'coxinha perfeita'. Mas nem sempre o que chega é digno de nota 10. Testamos as cinco melhores de Vila Velha para você.",
      content: `Coxinha é paixão nacional e todo delivery tem sua promessa de "coxinha perfeita". Mas nem sempre o que chega é digno de nota 10. Testamos as cinco melhores de Vila Velha para você.

## 🏆 Lista Top 5 Coxinhas de Vila Velha:

### 1º 🥇 Coxinha da Vovó - Paul
**Por que é a melhor:** Crocante, recheio generoso, perfeita pra matar a fome
**Massa:** Sequinha e douradinha na medida certa  
**Recheio:** Frango desfiado com tempero especial da casa
**Preço:** R$ 8,50 (cada)
**Tempo entrega:** 20-30 min
**Nossa nota:** 🤤 EXCELENTE (4.8/5)

### 2º 🥈 Coxinha da Padaria Doce Mel - Centro  
**Por que ficou em 2º:** Boa qualidade, mas massa um pouco pesada
**Massa:** Bem feita, mas poderia ser mais leve
**Recheio:** Sabor tradicional, quantidade boa
**Preço:** R$ 7,90 (cada)
**Tempo entrega:** 25-35 min  
**Nossa nota:** 😋 BOM (4.2/5)

### 3º 🥉 Coxinha Express - Glória
**Por que ficou em 3º:** Salgadinho bom, mas entrega lenta
**Massa:** Crocante e saborosa
**Recheio:** Bem temperado, porção justa
**Preço:** R$ 6,50 (cada)
**Tempo entrega:** 35-45 min (⚠️ DEMORA)
**Nossa nota:** 😐 REGULAR (3.8/5)

### 4º Coxinha Gourmet da Vila - Centro
**Destaque:** Sabor único, atenção especial ao recheio  
**Diferencial:** Usa frango orgânico e temperos especiais
**Massa:** Artesanal, mais clara que o tradicional
**Preço:** R$ 12,00 (cada) - PREMIUM
**Nossa nota:** 😋 BOM (4.1/5)

### 5º Coxinha do Zé - Itapoã  
**Surpresa do mês:** Custo-benefício incrível!
**Por que surpreendeu:** Preço baixo mas qualidade alta
**Massa:** Simples mas bem feita
**Recheio:** Tradicional, sem frescura
**Preço:** R$ 5,50 (cada) - BARATO
**Nossa nota:** 😊 SURPREENDENTE (4.0/5)

## 🎯 Nossa Metodologia:
Testamos cada coxinha 3 vezes, em horários diferentes, documentamos com fotos e avaliamos: crocância, recheio, sabor, temperatura e custo-benefício.

## Conclusão:
Com essas indicações, você nunca mais vai pedir uma coxinha "ok" achando que era perfeita. Confie no ranking real e economize tempo e dinheiro!`,
      author: "Especialista em Salgados",
      category: "Rankings Temáticos", 
      date: "12 de Dezembro, 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      tags: ["coxinha", "salgados", "ranking", "vila-velha"],
      featured: true,
      views: 1956
    },
    {
      id: 'expectativa-vs-realidade-ifood',
      title: "Expectativa x Realidade no iFood – Como Evitar Frustrações 😅",
      excerpt: "Quem nunca se decepcionou com um pedido no iFood? Fotos lindas, comentários positivos… e chega a comida que não lembra nada da imagem. Aqui está como não cair nessa armadilha.",
      content: `Quem nunca se decepcionou com um pedido no iFood? Fotos lindas, comentários positivos… e chega a comida que não lembra nada da imagem. Aqui está como não cair nessa armadilha.

## 🎯 Dicas Práticas Para Não Se Decepcionar:

### 1. 📷 Compare Fotos Oficiais x Fotos Reais de Clientes
**A cilada:** Restaurantes usam fotos profissionais que não representam a realidade
**A solução:** Procure avaliações com fotos de clientes reais
**Nossa ferramenta:** Seção "Fotos Reais" com comparações lado a lado

### 2. 🔍 Leia os Comentários Negativos
**Por quê:** Comentários positivos podem ser falsos, negativos geralmente são verdadeiros
**O que procurar:** Problemas recorrentes (demora, qualidade, quantidade)
**Dica:** Se 3+ pessoas reclamam da mesma coisa, é sinal de alerta

### 3. ⏰ Verifique Tempo de Entrega e Custo-Benefício
**Não só a nota:** Uma nota 4.5 pode ter entrega de 90 minutos
**Analise:** Tempo real vs prometido, taxa de entrega vs qualidade
**Nossa análise:** Consideramos todos esses fatores no ranking

### 4. 🏆 Procure Guias de Confiança  
**Por que nosso ranking?** Testamos com nosso próprio dinheiro, sem conflito de interesses
**Transparência:** Mostramos método, fotos reais e critérios objetivos
**Resultado:** Rankings honestos baseados em experiência real

## 💔 História Real - Por Que Criei Este Projeto:

Era 2019, sábado à noite. Tinha visto uma pizzaria com 4.9 estrelas e 500+ avaliações. As fotos eram incríveis: pizza com borda recheada, queijo derretendo, ingredientes frescos que faziam qualquer um babar.

Paguei R$ 65 numa pizza grande, meio ansioso pela experiência gastronômica que me aguardava.

45 minutos depois, chegou algo que parecia ter sido feito há horas: massa dura, queijo borrachudo, calabresa de qualidade questionável. Me senti completamente enganado.

**Foi aí que tudo começou.** Percebi que não era só comigo - muita gente estava sendo enganada por avaliações falsas e fotos mentirosas.

## 🎯 Como Não Cair na Mesma:

✅ **Use nosso sistema de verificação**  
✅ **Confira fotos reais antes de pedir**  
✅ **Leia análises detalhadas de custo-benefício**  
✅ **Considere todos os fatores, não só a nota**  

## Conclusão:
Seguindo essas dicas, você vai pedir comida com segurança, sem frustração e com muito mais prazer. Nosso ranking em Vila Velha é a forma mais prática de garantir isso!

**Lembre-se:** Se eu não recomendaria para um amigo, não vou recomendar para você.`,
      author: "Fundador Top iFood VV",
      category: "Dicas e Experiências",
      date: "10 de Dezembro, 2024",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      tags: ["dicas", "ifood", "experiencia", "decepção"],
      featured: true,
      views: 3421
    },
    {
      id: 'hamburguer-artesanal-tendencia',
      title: "Hambúrguer Artesanal: A Nova Tendência que Chegou em Vila Velha 🍔",
      excerpt: "O movimento dos hambúrgueres artesanais explodiu em Vila Velha. Mas será que todos realmente merecem o preço premium? Testamos os principais para descobrir.",
      content: `O movimento dos hambúrgueres artesanais explodiu em Vila Velha. Mas será que todos realmente merecem o preço premium? Testamos os principais para descobrir.

## 🔥 Os Destaques Testados:

### Burgueto - Glória (Nota: 🤤 9/10)
- **Carne:** Blend próprio, suculenta e no ponto  
- **Pão:** Brioche real, não aqueles pães comuns pintados de dourado
- **Preço:** R$ 38,90 - Vale cada centavo
- **Diferencial:** Molhos caseiros e batata rústica de verdade

### Chicohamburger - Centro (Nota: 😋 7/10)  
- **Tradição:** Mais de 20 anos fazendo hambúrguer honesto
- **Estilo:** Artesanal raiz, sem frescura  
- **Preço:** R$ 28,90 - Custo-benefício imbatível
- **Para quem:** Quem quer sabor caseiro sem pagar fortunas

## 💡 Como Identificar um Artesanal de Verdade:
1. Pão brioche real (não pão comum dourado)
2. Carne com blend específico (não hambúrguer congelado)
3. Molhos caseiros (não sachês industriais)
4. Preço justo pela qualidade oferecida

## Conclusão:
Nem todo "artesanal" é artesanal de verdade. Use nossos rankings para não cair em marketing enganoso!`,
      author: "Especialista em Burgers",
      category: "Tendências Gastronômicas",
      date: "8 de Dezembro, 2024",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      tags: ["hamburguer", "artesanal", "tendencia", "gourmet"],
      featured: false,
      views: 1834
    },
    {
      id: 'moqueca-capixaba-tradicao',
      title: "Moqueca Capixaba: Tradição que Conquista Turistas e Locais 🍤",
      excerpt: "A moqueca capixaba é muito mais que um prato típico - é um patrimônio cultural. Conheça os lugares que preservam a receita autêntica em Vila Velha.",
      content: `A moqueca capixaba é muito mais que um prato típico - é um patrimônio cultural que se reinventa nos melhores restaurantes de Vila Velha.

## 🏆 Os Guardiões da Tradição:

### Atlântica Praia da Costa (Nota: 🤤 9.5/10)
- **Receita:** Tradicional da família, mais de 30 anos
- **Peixe:** Robalo fresco da região  
- **Tempero:** Segredo de família com urucum e coentro
- **Panela:** Barro tradicional que realça o sabor
- **Preço:** R$ 68,90 - Premium mas justificado

### Terra À Vista - Itapoã (Nota: 🤤 8.5/10)
- **Diferencial:** Vista panorâmica + sabor autêntico
- **Versões:** Robalo, badejo e camarão
- **Acompanhamentos:** Pirão capixaba e farofa de dendê
- **Preço:** R$ 72,00 - Experiência completa

## 🧐 Como Reconhecer uma Moqueca Autêntica:
1. **Cor alaranjada** do dendê e urucum (não colorau)
2. **Panela de barro** (essencial para o sabor)
3. **Peixe em postas** (não em pedacinhos)
4. **Pirão capixaba** como acompanhamento obrigatório
5. **Coentro fresco** (não desidratado)

## 📍 Curiosidade Local:
A moqueca capixaba se diferencia da baiana por não usar leite de coco e usar mais urucum. É uma receita que nasceu da influência indígena com a colonização portuguesa.

## Conclusão:
A verdadeira moqueca capixaba é patrimônio cultural. Os restaurantes que listamos preservam essa tradição com respeito e qualidade.`,
      author: "Especialista em Culinária Capixaba",
      category: "Cultura Local",
      date: "5 de Dezembro, 2024",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1696071506684-98cc784a89df",
      tags: ["moqueca", "capixaba", "tradicao", "cultura"],
      featured: false,
      views: 2156
    },
    {
      id: 'acai-superfood-vila-velha',
      title: "Açaí: O Superfood que Virou Obsessão em Vila Velha 🍇",
      excerpt: "Do Norte ao Espírito Santo, o açaí conquistou os capixabas. Saiba onde encontrar os melhores bowls da cidade e como identificar açaí puro.",
      content: `Do Norte ao Espírito Santo, o açaí conquistou os capixabas. Saiba onde encontrar os melhores bowls da cidade e como identificar açaí puro.

## 🍇 Os Melhores Açaís de Vila Velha:

### Oakberry - Praia da Costa (Nota: 🤤 8.5/10)
- **Diferencial:** Açaí orgânico e zero açúcar
- **Consistência:** Cremoso na medida certa
- **Toppings:** Premium e frescos
- **Preço:** R$ 18,90 (500ml)
- **Para quem:** Busca qualidade e saúde

### Açaí da Praia - Itapoã (Nota: 😋 7.8/10)
- **Tradição:** Receita artesanal local
- **Sabor:** Açaí puro, sem adoçantes artificiais  
- **Porção:** Generosa
- **Preço:** R$ 15,50 (500ml)
- **Para quem:** Quer autenticidade e preço justo

## 🧐 Como Identificar Açaí Puro de Qualidade:
1. **Cor roxa escura** (não violeta artificial)
2. **Consistência cremosa** mas não pastosa
3. **Sabor levemente amargo** (açaí puro tem esse perfil)
4. **Sem cristais de gelo** (indica diluição)
5. **Não derrete muito rápido** (qualidade da polpa)

## ⚠️ Sinais de Alerta:
- Cor muito artificial
- Muito doce (pode ter açúcar demais)
- Consistência aguada
- Preço muito baixo (geralmente indica qualidade inferior)

## Conclusão:
O açaí virou febre, mas nem todos são iguais. Nossa análise te ajuda a escolher os que realmente valem a pena para sua saúde e seu paladar.`,
      author: "Nutricionista Colaboradora",
      category: "Saúde e Bem-estar",
      date: "3 de Dezembro, 2024",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1709114107937-6dec855d9ab5",
      tags: ["acai", "saude", "superfood", "qualidade"],
      featured: false,
      views: 1654
    }
  ];

  const categories = ['Todas', 'Análises Completas', 'Rankings Temáticos', 'Dicas e Experiências', 'Tendências Gastronômicas', 'Cultura Local', 'Saúde e Bem-estar'];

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
                <p className="text-gray-600 text-sm">Blog - A Real da Comida</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/restaurants" className="text-gray-600 hover:text-gray-800">🍽️ Restaurantes</Link>
              <Link href="/fotos-reais" className="text-gray-600 hover:text-gray-800">📷 Fotos Reais</Link>
              <Link href="/ranking" className="text-gray-600 hover:text-gray-800">📊 Top 10</Link>
              <Link href="/quiz" className="text-gray-600 hover:text-gray-800">🎮 Quiz</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">📰</div>
          <h1 className="text-4xl font-bold mb-4">Blog - A Real da Comida</h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            Artigos honestos sobre gastronomia, dicas práticas e análises detalhadas dos melhores de Vila Velha
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Posts */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-red-500" />
            Artigos em Destaque
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => post.featured).map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    DESTAQUE
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                    👁️ {post.views} visualizações
                  </div>
                </div>
                
                <div className="p-6">
                  <h2 className="font-bold text-xl text-gray-800 mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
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
                    className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                  >
                    Ler Artigo Completo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar artigos, tags ou temas..."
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

        {/* All Blog Posts */}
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
                <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                  👁️ {post.views}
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
              📨 Receba a Real Direto no Seu Email
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Novos artigos, análises honestas e dicas para não cair em ciladas gastronômicas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Quero Receber!
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              📮 Prometemos: só conteúdo de qualidade, sem spam, pode cancelar quando quiser
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}