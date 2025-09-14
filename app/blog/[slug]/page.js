'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, User, Clock, Star, Share2, Heart, ThumbsUp, MessageCircle, Tag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function BlogPostPage({ params }) {
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const allPosts = [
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
    }
  ];

  useEffect(() => {
    const foundPost = allPosts.find(p => p.id === params.slug);
    if (foundPost) {
      setPost(foundPost);
      // Get related posts (same category, different post)
      const related = allPosts.filter(p => p.id !== params.slug && p.category === foundPost.category).slice(0, 3);
      setRelatedPosts(related);
    }
    setLoading(false);
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-gray-200 rounded-xl h-64 animate-pulse mb-6"></div>
          <div className="bg-gray-200 h-8 w-1/3 animate-pulse mb-4"></div>
          <div className="space-y-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="bg-gray-200 h-4 animate-pulse rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Artigo não encontrado</h2>
          <Link href="/blog" className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg">
            Voltar ao Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href="/blog" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="h-5 w-5" />
            <span>Voltar ao Blog</span>
          </Link>
        </div>
      </header>

      {/* Hero Image */}
      <section className="relative h-80">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute bottom-8 left-8 text-white max-w-4xl">
          <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <p className="text-xl text-gray-200">{post.excerpt}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <article className="lg:col-span-3">
            {/* Article Meta */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="font-medium">{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime} de leitura</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>👁️</span>
                  <span>{post.views} visualizações</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
                <button className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">Curtir (89)</span>
                </button>
                <button className="flex items-center gap-2 text-blue-500 hover:text-blue-700 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span className="text-sm">Compartilhar</span>
                </button>
                <button className="flex items-center gap-2 text-green-500 hover:text-green-700 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm">Comentar (12)</span>
                </button>
              </div>
            </div>

            {/* Article Content */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <div className="prose prose-lg max-w-none">
                {post.content.split('\n').map((paragraph, index) => {
                  if (paragraph.startsWith('##')) {
                    return (
                      <h2 key={index} className="text-2xl font-bold text-gray-800 mt-8 mb-4 flex items-center gap-2">
                        {paragraph.replace('## ', '')}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith('###')) {
                    return (
                      <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">
                        {paragraph.replace('### ', '')}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <p key={index} className="font-bold text-gray-800 mb-3">
                        {paragraph.replace(/\*\*/g, '')}
                      </p>
                    );
                  }
                  if (paragraph.trim()) {
                    return (
                      <p key={index} className="text-gray-700 leading-relaxed mb-4">
                        {paragraph}
                      </p>
                    );
                  }
                  return null;
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h3 className="font-bold text-gray-800 mb-4">🏷️ Tags do Artigo</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-purple-200 cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-gray-800 mb-6">📚 Artigos Relacionados</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`}>
                      <div className="group hover:shadow-md transition-shadow rounded-lg overflow-hidden">
                        <div className="relative h-32">
                          <Image
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold text-sm text-gray-800 group-hover:text-purple-600 line-clamp-2 mb-2">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-gray-600">{relatedPost.readTime} • {relatedPost.views} views</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Author Info */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h3 className="font-bold text-gray-800 mb-4">✍️ Sobre o Autor</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                  {post.author.split(' ')[0][0]}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{post.author}</h4>
                  <p className="text-xs text-gray-600">Especialista em Delivery</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                {post.author.includes('Fundador') 
                  ? "Criador do Top iFood Vila Velha. Ex-vítima de deliveries ruins, hoje defensor dos consumidores."
                  : "Colaborador especialista em análises gastronômicas e rankings de qualidade."
                }
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-gray-800 mb-4">🚀 Ações Rápidas</h3>
              <div className="space-y-3">
                <Link 
                  href="/ranking"
                  className="block bg-white hover:bg-gray-50 p-3 rounded-lg text-center transition-colors border border-red-100"
                >
                  <span className="text-lg">🏆</span>
                  <div className="font-semibold text-sm">Ver Top 10</div>
                </Link>
                
                <Link 
                  href="/fotos-reais"
                  className="block bg-white hover:bg-gray-50 p-3 rounded-lg text-center transition-colors border border-red-100"
                >
                  <span className="text-lg">📷</span>
                  <div className="font-semibold text-sm">Fotos Reais</div>
                </Link>
                
                <Link 
                  href="/quiz"
                  className="block bg-white hover:bg-gray-50 p-3 rounded-lg text-center transition-colors border border-red-100"
                >
                  <span className="text-lg">🎮</span>
                  <div className="font-semibold text-sm">Quiz Paladar</div>
                </Link>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-purple-500 text-white rounded-xl p-6">
              <h3 className="font-bold mb-4">📮 Não Perca Nenhum Artigo</h3>
              <p className="text-purple-100 text-sm mb-4">
                Receba análises honestas e dicas para não cair em ciladas
              </p>
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="w-full px-3 py-2 rounded text-gray-800 text-sm"
                />
                <button className="w-full bg-white text-purple-500 hover:bg-gray-100 py-2 rounded font-semibold text-sm transition-colors">
                  Inscrever-se
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}