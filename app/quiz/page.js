'use client';

import { useState } from 'react';
import { ChevronRight, Star, Trophy, Target, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [quizResults, setQuizResults] = useState(null);

  const questions = [
    {
      id: 1,
      question: "Você está com fome. Qual sua primeira opção?",
      emoji: "🤔",
      options: [
        { id: 'pizza', text: "🍕 Uma pizza quentinha", points: { pizza: 3, comfort: 2 } },
        { id: 'burger', text: "🍔 Hambúrguer suculento", points: { burger: 3, indulgent: 2 } },
        { id: 'sushi', text: "🍣 Sushi fresco", points: { healthy: 3, sophisticated: 2 } },
        { id: 'moqueca', text: "🍤 Moqueca capixaba", points: { local: 3, traditional: 2 } }
      ]
    },
    {
      id: 2,
      question: "Qual é seu critério mais importante?",
      emoji: "⚖️",
      options: [
        { id: 'sabor', text: "😋 Sabor acima de tudo", points: { quality: 3, foodie: 2 } },
        { id: 'preco', text: "💰 Melhor preço", points: { budget: 3, practical: 2 } },
        { id: 'rapidez', text: "⚡ Entrega rápida", points: { speed: 3, busy: 2 } },
        { id: 'saude', text: "🥗 Opção saudável", points: { healthy: 3, conscious: 2 } }
      ]
    },
    {
      id: 3,
      question: "Como você escolhe um restaurante no iFood?",
      emoji: "📱",
      options: [
        { id: 'nota', text: "⭐ Pela nota mais alta", points: { trustful: 2, simple: 1 } },
        { id: 'fotos', text: "📸 Pelas fotos bonitas", points: { visual: 3, influenced: 1 } },
        { id: 'reviews', text: "💬 Leio todos os comentários", points: { analytical: 3, careful: 2 } },
        { id: 'recomendacao', text: "👥 Por recomendação", points: { social: 3, cautious: 2 } }
      ]
    },
    {
      id: 4,
      question: "Qual sua maior frustração no delivery?",
      emoji: "😤",
      options: [
        { id: 'demora', text: "⏰ Demora excessiva", points: { impatient: 2, busy: 3 } },
        { id: 'qualidade', text: "🤮 Qualidade ruim", points: { quality: 3, disappointed: 2 } },
        { id: 'preco', text: "💸 Preço abusivo", points: { budget: 3, practical: 3 } },
        { id: 'propaganda', text: "🎭 Propaganda enganosa", points: { skeptical: 3, analytical: 2 } }
      ]
    },
    {
      id: 5,
      question: "Seu prato ideal de fim de semana:",
      emoji: "🎉",
      options: [
        { id: 'pizza_familia', text: "🍕 Pizza grande para família", points: { pizza: 3, social: 2, comfort: 1 } },
        { id: 'burger_premium', text: "🍔 Hambúrguer gourmet", points: { burger: 3, indulgent: 2, sophisticated: 1 } },
        { id: 'moqueca_tradicional', text: "🍤 Moqueca com os amigos", points: { local: 3, social: 2, traditional: 1 } },
        { id: 'acai_saudavel', text: "🍇 Açaí bowl nutritivo", points: { healthy: 3, conscious: 2, modern: 1 } }
      ]
    }
  ];

  const profiles = {
    pizza_lover: {
      title: "#TeamPizza 🍕",
      description: "Você é apaixonado por pizza! Valoriza conforto, tradição e momentos especiais.",
      recommendations: [
        { name: "Preferito Restaurante e Pizzaria", reason: "Pizza artesanal com ingredientes premium", rating: 4.8 },
        { name: "Pizzaria Delira", reason: "Tradição familiar há 15 anos", rating: 4.6 }
      ],
      personality: "Pessoa sociável que ama reunir família e amigos em torno de uma boa pizza.",
      tips: "Procure pizzarias que usam forno a lenha e ingredientes frescos. Evite lugares com muitas promoções - qualidade custa."
    },
    burger_enthusiast: {
      title: "#TeamHambúrguer 🍔",
      description: "Hambúrguer é sua paixão! Você aprecia inovação e sabores marcantes.",
      recommendations: [
        { name: "Burgueto", reason: "Carnes premium e combinações exclusivas", rating: 4.5 },
        { name: "Chicohamburger", reason: "Tradição e autenticidade capixaba", rating: 4.3 }
      ],
      personality: "Pessoa aventureira que gosta de experimentar novos sabores e combinações.",
      tips: "Prefira hamburgurias que fazem o próprio blend de carnes. Pão brioche real faz toda diferença!"
    },
    health_conscious: {
      title: "#TeamSaúde 🥗",
      description: "Você equilibra sabor e saúde. Busca opções nutritivas sem abrir mão do prazer.",
      recommendations: [
        { name: "Oakberry Açaí", reason: "Açaí orgânico com ingredientes naturais", rating: 4.4 },
        { name: "Fishbowl Poke", reason: "Culinária havaiana fresca e saudável", rating: 4.7 }
      ],
      personality: "Pessoa consciente que se preocupa com qualidade de vida e bem-estar.",
      tips: "Procure estabelecimentos que destacam origem dos ingredientes e opções veganas/vegetarianas."
    },
    local_foodie: {
      title: "#TeamCapixaba 🍤", 
      description: "Você valoriza a cultura local! Ama a gastronomia tradicional capixaba.",
      recommendations: [
        { name: "Atlântica Praia da Costa", reason: "Moqueca autêntica com vista para o mar", rating: 4.8 },
        { name: "Terra À Vista", reason: "Frutos do mar e tradição capixaba", rating: 4.7 }
      ],
      personality: "Pessoa que valoriza tradições e tem orgulho da cultura local.",
      tips: "Busque restaurantes com receitas tradicionais familiares. A verdadeira moqueca capixaba não leva leite de coco!"
    },
    budget_conscious: {
      title: "#TeamEconomia 💰",
      description: "Você é esperto com o dinheiro! Procura o melhor custo-benefício sem sacrificar qualidade.",
      recommendations: [
        { name: "Coxinha da Vovó", reason: "Qualidade caseira com preço justo", rating: 4.6 },
        { name: "Lanchonete do Zé", reason: "Tradição e preços acessíveis", rating: 4.3 }
      ],
      personality: "Pessoa prática que sabe valorizar o dinheiro e encontrar boas oportunidades.",
      tips: "Foque na avaliação custo-benefício. Às vezes um 4.3 com preço justo vale mais que um 4.8 caro."
    }
  };

  const handleAnswer = (option) => {
    const newAnswers = { ...answers };
    
    // Add points for this answer
    Object.keys(option.points).forEach(category => {
      if (!newAnswers[category]) newAnswers[category] = 0;
      newAnswers[category] += option.points[category];
    });
    
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (finalAnswers) => {
    // Determine profile based on highest scoring categories
    let topCategory = '';
    let maxPoints = 0;

    Object.keys(finalAnswers).forEach(category => {
      if (finalAnswers[category] > maxPoints) {
        maxPoints = finalAnswers[category];
        topCategory = category;
      }
    });

    // Map categories to profiles
    const categoryToProfile = {
      pizza: 'pizza_lover',
      burger: 'burger_enthusiast', 
      healthy: 'health_conscious',
      local: 'local_foodie',
      budget: 'budget_conscious',
      quality: 'pizza_lover', // fallback
      analytical: 'health_conscious' // fallback
    };

    const profileKey = categoryToProfile[topCategory] || 'pizza_lover';
    setQuizResults(profiles[profileKey]);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setQuizResults(null);
  };

  if (showResults && quizResults) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="bg-purple-500 p-2 rounded-xl">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">Quiz do Paladar</h1>
                  <p className="text-gray-600 text-sm">Seu Resultado</p>
                </div>
              </Link>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            {/* Results */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Seu Perfil: {quizResults.title}
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                {quizResults.description}
              </p>
              
              <div className="bg-purple-50 p-6 rounded-lg mb-6">
                <h3 className="font-bold text-gray-800 mb-3">👤 Sua Personalidade Gastronômica:</h3>
                <p className="text-gray-700 text-sm">
                  {quizResults.personality}
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <h3 className="font-bold text-gray-800 mb-4">🎯 Dica Personalizada:</h3>
                <p className="text-gray-700 text-sm">
                  {quizResults.tips}
                </p>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                🏆 Suas Recomendações Personalizadas
              </h3>
              
              <div className="space-y-4">
                {quizResults.recommendations.map((rec, index) => (
                  <div key={index} className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border border-red-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{rec.name}</h4>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-bold">{rec.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{rec.reason}</p>
                    <Link 
                      href="/restaurants"
                      className="inline-flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Ver Restaurante
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="text-center space-y-4">
              <button 
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Fazer Quiz Novamente
              </button>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/ranking"
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  🏆 Ver Top 10 Geral
                </Link>
                <Link 
                  href="/fotos-reais"
                  className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  📷 Ver Fotos Reais
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-purple-500 p-2 rounded-xl">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Quiz do Paladar</h1>
                <p className="text-gray-600 text-sm">Descubra seu perfil gastronômico</p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="text-4xl font-bold mb-4">Você é #TimePizza ou #TimeHambúrguer?</h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            Descubra seu perfil gastronômico e receba recomendações personalizadas dos melhores restaurantes de Vila Velha
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Pergunta {currentQuestion + 1} de {questions.length}</span>
              <span className="text-sm text-gray-500">{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{questions[currentQuestion].emoji}</div>
              <h2 className="text-2xl font-bold text-gray-800">
                {questions[currentQuestion].question}
              </h2>
            </div>

            <div className="space-y-4">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(option)}
                  className="w-full p-4 text-left bg-gradient-to-r from-gray-50 to-gray-100 hover:from-purple-50 hover:to-pink-50 rounded-lg border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{option.text.split(' ')[0]}</div>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800 group-hover:text-purple-700">
                        {option.text.substring(option.text.indexOf(' ') + 1)}
                      </span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Fun Facts */}
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 text-center">
            <h3 className="font-bold text-gray-800 mb-2">🤓 Você Sabia?</h3>
            <p className="text-gray-600 text-sm">
              {currentQuestion === 0 && "Vila Velha tem mais de 200 restaurantes no iFood!"}
              {currentQuestion === 1 && "70% das decepções no delivery são por expectativas erradas!"}
              {currentQuestion === 2 && "Apenas 20% dos usuários leem comentários negativos!"}
              {currentQuestion === 3 && "O tempo médio de entrega real é 30% maior que o prometido!"}
              {currentQuestion === 4 && "Pizza é o prato mais pedido em Vila Velha nos fins de semana!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}