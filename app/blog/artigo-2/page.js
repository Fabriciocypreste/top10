'use client';

import { ArrowLeft, Calendar, User, Star, MessageCircle, Share2, Clock, DollarSign } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Artigo2() {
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
              🍔 Batalha dos Hambúrgueres: Chicohamburger vs Rick's Burger - O Duelo Final!
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>10 de Dezembro, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Por Admin Top iFood VV</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>6 min de leitura</span>
              </div>
            </div>

            <div className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden mb-6">
              <Image
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=400&fit=crop"
                alt="Hambúrguer artesanal"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Article Content */}
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Se você é viciado em hambúrguer como eu, com certeza já se perguntou: "Qual é o melhor hambúrguer de Vila Velha no iFood?" 
              Depois de 3 meses testando os dois gigantes da cidade - Chicohamburger e Rick's Burger - chegou a hora do veredicto final. 
              Prepare-se para uma análise sem papas na língua!
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mb-8 border border-blue-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🥊 As Regras da Batalha</h2>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Hambúrguer testado:</strong> X-Bacon tradicional de cada casa</li>
                <li><strong>Critérios:</strong> Sabor, tamanho, fidelidade à foto, tempo de entrega e preço</li>
                <li><strong>Metodologia:</strong> 5 pedidos de cada, em dias e horários diferentes</li>
                <li><strong>Investimento:</strong> R$ 340 do meu próprio bolso!</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-8">🏆 Round 1: Primeiro Impacto Visual</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50 border-2 border-green-200 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 mb-3">👑 CHICOHAMBURGER</h3>
                <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&h=300&fit=crop"
                    alt="Hambúrguer Chicohamburger"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Fidelidade à foto:</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tamanho:</span>
                    <span className="font-semibold text-green-600">GENEROSO</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Apresentação:</span>
                    <span className="text-green-600">Impecável</span>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border-2 border-red-200 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-red-800 mb-3">🥈 RICK'S BURGER</h3>
                <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
                    alt="Hambúrguer Rick's Burger"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Fidelidade à foto:</span>
                    <div className="flex items-center gap-1">
                      {[...Array(3)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                      <Star className="h-4 w-4 text-gray-300" />
                      <Star className="h-4 w-4 text-gray-300" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tamanho:</span>
                    <span className="font-semibold text-orange-600">MÉDIO</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Apresentação:</span>
                    <span className="text-orange-600">OK</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6 rounded-r-lg">
              <p className="text-gray-700">
                <strong>Vencedor do Round 1: CHICOHAMBURGER</strong> - Chegou exatamente como na foto, 
                com tamanho generoso e embalagem caprichada. O Rick's veio menor do que esperado.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-8">🍽️ Round 2: Sabor e Qualidade</h2>

            <div className="space-y-6 mb-8">
              <div className="bg-white border-2 border-green-500 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 mb-4">👑 CHICOHAMBURGER - Análise Detalhada</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🥩 Carne</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Hambúrguer de 150g bem temperado, suculento e no ponto certo. 
                      Você sente que é carne de qualidade, não aqueles industrializados sem graça.
                    </p>
                    
                    <h4 className="font-semibold text-gray-800 mb-2">🥓 Bacon</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Bacon crocante na medida certa, não queimado nem borrachudo. 
                      Quantidade generosa que realmente faz diferença no sabor.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🍞 Pão</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Pão brioche fresquinho, levemente tostado. Aguenta o molho sem desfazer.
                    </p>
                    
                    <h4 className="font-semibold text-gray-800 mb-2">🧀 Extras</h4>
                    <p className="text-gray-700 text-sm">
                      Queijo derretido por igual, alface crocante, tomate fresco. 
                      Molho especial da casa que não é enjoativo.
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-green-100 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    ⭐ Nota final: 9.2/10 - "Hambúrguer que te faz esquecer do McDonald's"
                  </p>
                </div>
              </div>

              <div className="bg-white border-2 border-red-400 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-red-800 mb-4">🥈 RICK'S BURGER - Análise Detalhada</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🥩 Carne</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Hambúrguer de 120g, sabor OK mas nada excepcional. 
                      Às vezes vem um pouco seco, às vezes no ponto. Inconsistente.
                    </p>
                    
                    <h4 className="font-semibold text-gray-800 mb-2">🥓 Bacon</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Bacon meio borrachudo na maioria das vezes. 
                      Quantidade menor que o esperado.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🍞 Pão</h4>
                    <p className="text-gray-700 text-sm mb-4">
                      Pão comum, nada demais. Às vezes meio ressecado.
                    </p>
                    
                    <h4 className="font-semibold text-gray-800 mb-2">🧀 Extras</h4>
                    <p className="text-gray-700 text-sm">
                      Queijo OK, alface às vezes murcha. 
                      Molho muito doce para meu gosto.
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-red-100 rounded-lg">
                  <p className="text-red-800 font-semibold">
                    ⭐ Nota final: 6.8/10 - "É um hambúrguer... mas só isso"
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-8">⚡ Round 3: Entrega e Preço</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="text-lg font-bold text-blue-800 mb-4">📦 Tempo de Entrega</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Chicohamburger:</span>
                    <span className="font-semibold text-green-600">25-35 min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Rick's Burger:</span>
                    <span className="font-semibold text-orange-600">30-45 min</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h3 className="text-lg font-bold text-green-800 mb-4">💰 Preço (X-Bacon)</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Chicohamburger:</span>
                    <span className="font-semibold text-red-600">R$ 32,90</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Rick's Burger:</span>
                    <span className="font-semibold text-green-600">R$ 28,50</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg mb-8 border border-orange-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 O VEREDICTO FINAL</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-6xl mb-4">👑</div>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">CAMPEÃO</h3>
                  <h4 className="text-xl font-semibold text-gray-800">CHICOHAMBURGER</h4>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-green-700 font-medium mt-2">9.2/10</p>
                </div>
                
                <div className="text-center">
                  <div className="text-6xl mb-4">🥈</div>
                  <h3 className="text-2xl font-bold text-gray-600 mb-2">VICE-CAMPEÃO</h3>
                  <h4 className="text-xl font-semibold text-gray-800">RICK'S BURGER</h4>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[...Array(3)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                    <Star className="h-5 w-5 text-gray-300" />
                    <Star className="h-5 w-5 text-gray-300" />
                  </div>
                  <p className="text-gray-600 font-medium mt-2">6.8/10</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">Por que o Chicohamburger ganhou?</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✅ <strong>Qualidade consistente:</strong> Todos os 5 pedidos vieram no mesmo padrão</li>
                  <li>✅ <strong>Sabor superior:</strong> Ingredientes de melhor qualidade</li>
                  <li>✅ <strong>Fidelidade à foto:</strong> O que você vê é o que você recebe</li>
                  <li>✅ <strong>Entrega mais rápida:</strong> Média de 30 minutos</li>
                  <li>⚠️ <strong>Preço um pouco maior:</strong> Mas vale cada centavo</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">💡 Recomendações Finais</h2>

            <div className="space-y-4 mb-8">
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                <h4 className="font-bold text-green-800 mb-2">Se você quer QUALIDADE:</h4>
                <p className="text-gray-700">
                  Vá de <strong>Chicohamburger</strong>. É um pouco mais caro, mas a diferença de qualidade 
                  justifica cada centavo. Ideal para quem não quer arriscar.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <h4 className="font-bold text-blue-800 mb-2">Se você quer ECONOMIA:</h4>
                <p className="text-gray-700">
                  <strong>Rick's Burger</strong> ainda é uma opção válida se você está apertado no orçamento. 
                  Não é excepcional, mas mata a fome sem quebrar o porquinho.
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h4 className="font-bold text-red-800 mb-2">DICA DE OURO:</h4>
                <p className="text-gray-700">
                  Se for pedir do Rick's, evite horários de pico (sexta à noite, finais de semana). 
                  A qualidade cai ainda mais quando eles estão correndo.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-3">📊 Placar Final</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">Sabor e Qualidade:</span>
                  <span className="text-green-600 font-bold">Chicohamburger</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">Fidelidade à Foto:</span>
                  <span className="text-green-600 font-bold">Chicohamburger</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">Tempo de Entrega:</span>
                  <span className="text-green-600 font-bold">Chicohamburger</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">Melhor Preço:</span>
                  <span className="text-blue-600 font-bold">Rick's Burger</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-100 rounded border-2 border-green-500">
                  <span className="font-bold text-green-800">CAMPEÃO GERAL:</span>
                  <span className="text-green-800 font-bold">CHICOHAMBURGER 🏆</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-4">
                <strong>Transparência total:</strong> Este teste foi feito com meu próprio dinheiro, 
                sem patrocínio de nenhuma das hamburgerias. Todas as opiniões são baseadas 
                puramente na experiência como consumidor.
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
          <h3 className="text-xl font-bold text-gray-800 mb-4">Você também pode gostar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog/artigo-1" className="group">
              <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                <Image
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop"
                  alt="Pizza"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h4 className="font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                🍕 A Guerra das Pizzas: Quem Realmente Entrega?
              </h4>
              <p className="text-sm text-gray-600 mt-1">O ranking definitivo das pizzarias de Vila Velha...</p>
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
                🍤 Moqueca Capixaba: As Verdadeiras Rainhas
              </h4>
              <p className="text-sm text-gray-600 mt-1">Testamos as melhores moquecas da cidade...</p>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}