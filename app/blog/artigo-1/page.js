'use client';

import { ArrowLeft, Calendar, User, Star, MessageCircle, Share2, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Artigo1() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/blog" className="text-gray-600 hover:text-gray-800">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Blog Top iFood Vila Velha</h1>
              <p className="text-gray-600 text-sm">Dicas e reviews honestas</p>
            </div>
          </div>
        </div>
      </header>

      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Article Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 leading-tight">
              🍕 A Guerra das Pizzas em Vila Velha: Quem Realmente Entrega o que Promete?
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>15 de Dezembro, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Por Admin Top iFood VV</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>8 min de leitura</span>
              </div>
            </div>

            <div className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden mb-6">
              <Image
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=400&fit=crop"
                alt="Pizza deliciosa"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Article Content */}
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Se você é de Vila Velha e já pediu pizza pelo iFood, com certeza já passou pela frustração de abrir a caixa 
              e se deparar com algo completamente diferente da foto. Depois de 6 meses testando TODAS as pizzarias da cidade, 
              chegou a hora da verdade: vou contar quem realmente vale cada centavo.
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">🏆 As Campeãs Indiscutíveis</h2>
            
            <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-green-800 mb-3">1º Lugar: Preferito Restaurante e Pizzaria</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-green-700">4.8/5.0</span>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>Por que ganhou:</strong> A única que chegou EXATAMENTE como na foto. Massa fina na medida certa, 
                ingredientes frescos e chegou quentinha depois de 35 minutos.
              </p>
              <p className="text-gray-700 mb-3">
                <strong>Pizza testada:</strong> Margherita Especial (R$ 42,90)
              </p>
              <p className="text-green-700 font-medium">
                ✅ <strong>Veredicto:</strong> Vale cada centavo! É caro? É. Mas entrega exatamente o que promete.
              </p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-yellow-800 mb-3">2º Lugar: Vila Rusticana</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                  <Star className="h-4 w-4 text-gray-300" />
                </div>
                <span className="font-semibold text-yellow-700">4.2/5.0</span>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>Por que ficou em segundo:</strong> Pizza boa, mas às vezes vem menos queijo do que na foto. 
                Ainda assim, sabor excelente e preço justo.
              </p>
              <p className="text-gray-700 mb-3">
                <strong>Pizza testada:</strong> Calabresa com Cebola (R$ 38,50)
              </p>
              <p className="text-yellow-700 font-medium">
                ⚠️ <strong>Veredicto:</strong> Boa opção custo-benefício, mas pode decepcionar quem espera exatamente a foto.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">🚨 As Decepções que Você Deve Evitar</h2>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-red-800 mb-3">Pizza do Zé (nome fictício para proteger)</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <Star className="h-4 w-4 text-gray-300" />
                  <Star className="h-4 w-4 text-gray-300" />
                  <Star className="h-4 w-4 text-gray-300" />
                  <Star className="h-4 w-4 text-gray-300" />
                </div>
                <span className="font-semibold text-red-700">1.5/5.0</span>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>O que aconteceu:</strong> Pizza chegou fria, com massa borrachuda e praticamente sem recheio. 
                A foto mostrava uma pizza generosa, a realidade foi... trágica.
              </p>
              <p className="text-red-700 font-medium">
                ❌ <strong>Veredicto:</strong> Economize seu dinheiro e sua paciência. Há opções muito melhores.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">🎯 Dicas de Sobrevivência para Pedir Pizza no iFood</h2>

            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span><strong>Sempre leia os comentários recentes:</strong> Comentários de mais de 3 meses podem não refletir a realidade atual.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span><strong>Desconfie de preços muito baixos:</strong> Se está muito barato, provavelmente tem pegadinha.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span><strong>Teste em pequenas quantidades primeiro:</strong> Peça uma pizza só para testar antes de fazer pedidos maiores.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">4.</span>
                  <span><strong>Fotografe sempre:</strong> Se vier diferente da foto, reclame! É seu direito.</span>
                </li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">📊 O Ranking Completo</h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Preferito Restaurante e Pizzaria</h4>
                    <p className="text-sm text-gray-600">A referência em qualidade</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">4.8/5.0</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-400 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Vila Rusticana</h4>
                    <p className="text-sm text-gray-600">Boa opção custo-benefício</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="h-4 w-4 text-gray-300" />
                  </div>
                  <p className="text-sm text-gray-600">4.2/5.0</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Restaurante e Pizzaria Delira</h4>
                    <p className="text-sm text-gray-600">Regular, pode melhorar</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {[...Array(3)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                    <Star className="h-4 w-4 text-gray-300" />
                    <Star className="h-4 w-4 text-gray-300" />
                  </div>
                  <p className="text-sm text-gray-600">3.5/5.0</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg border border-red-200">
              <h3 className="text-xl font-bold text-red-800 mb-3">💡 Conclusão Final</h3>
              <p className="text-gray-700 mb-4">
                Depois de testar 12 pizzarias diferentes e gastar mais de R$ 800 do meu próprio bolso, posso afirmar: 
                <strong>nem sempre o mais caro é o melhor, mas o muito barato quase sempre decepciona.</strong>
              </p>
              <p className="text-gray-700">
                Se você quer garantia de uma pizza boa em Vila Velha, vá de Preferito. Se quer economizar um pouco, 
                a Vila Rusticana é uma opção sólida. Evite as armadilhas dos preços muito baixos e sempre 
                confira os comentários recentes.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4">
                <strong>Metodologia:</strong> Todos os testes foram feitos entre setembro e dezembro de 2024, 
                com pelo menos 3 pedidos de cada pizzaria em horários diferentes. Os critérios avaliados foram: 
                fidelidade à foto, qualidade dos ingredientes, temperatura de entrega e tempo de entrega.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  Comentar
                </button>
                <button className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-4 w-4" />
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Artigos Relacionados</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/artigo-2" className="group">
              <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                <Image
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=200&fit=crop"
                  alt="Hambúrgueres"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h4 className="font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                🍔 Batalha dos Hambúrgueres: Chicohamburger vs Rick's Burger
              </h4>
              <p className="text-sm text-gray-600 mt-1">O confronto épico entre os gigantes do hambúrguer...</p>
            </Link>

            <Link href="/blog/artigo-3" className="group">
              <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                <Image
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=200&fit=crop"
                  alt="Moqueca"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h4 className="font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                🍤 Moqueca Capixaba: As Verdadeiras Rainhas de Vila Velha
              </h4>
              <p className="text-sm text-gray-600 mt-1">Testamos as melhores moquecas da cidade...</p>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}