'use client';

import { useState, useEffect } from 'react';
import { Home, Search, Heart, Trophy, User, Menu, Star, MapPin, Clock, DollarSign } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import RankingVisual from './RankingVisual';

export default function MobileApp({ children }) {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile) {
    return children;
  }

  return (
    <div className="mobile-app-container min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="bg-red-500 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1 rounded-lg">
              <Trophy className="h-6 w-6 text-red-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Top iFood VV</h1>
              <p className="text-xs text-red-100">Vila Velha, ES</p>
            </div>
          </div>
          <button className="p-2">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-5 h-16">
          <Link 
            href="/"
            className={`flex flex-col items-center justify-center ${activeTab === 'home' ? 'text-red-500 bg-red-50' : 'text-gray-500'}`}
            onClick={() => setActiveTab('home')}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs mt-1">Início</span>
          </Link>
          
          <Link 
            href="/restaurants"
            className={`flex flex-col items-center justify-center ${activeTab === 'search' ? 'text-red-500 bg-red-50' : 'text-gray-500'}`}
            onClick={() => setActiveTab('search')}
          >
            <Search className="h-5 w-5" />
            <span className="text-xs mt-1">Buscar</span>
          </Link>
          
          <Link 
            href="/ranking"
            className={`flex flex-col items-center justify-center ${activeTab === 'ranking' ? 'text-red-500 bg-red-50' : 'text-gray-500'}`}
            onClick={() => setActiveTab('ranking')}
          >
            <Trophy className="h-5 w-5" />
            <span className="text-xs mt-1">Top 10</span>
          </Link>
          
          <Link 
            href="/fotos-reais"
            className={`flex flex-col items-center justify-center ${activeTab === 'photos' ? 'text-red-500 bg-red-50' : 'text-gray-500'}`}
            onClick={() => setActiveTab('photos')}
          >
            <Heart className="h-5 w-5" />
            <span className="text-xs mt-1">Fotos</span>
          </Link>
          
          <Link 
            href="/minha-jornada"
            className={`flex flex-col items-center justify-center ${activeTab === 'profile' ? 'text-red-500 bg-red-50' : 'text-gray-500'}`}
            onClick={() => setActiveTab('profile')}
          >
            <User className="h-5 w-5" />
            <span className="text-xs mt-1">Sobre</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export function MobileRestaurantCard({ restaurant, rank }) {
  return (
    <div className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">
      <div className="relative h-32">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 left-2">
          <RankingVisual position={rank} size="badge" />
        </div>
        <div className="absolute top-2 right-2 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center gap-1">
          <Star className="h-3 w-3 text-yellow-400 fill-current" />
          <span className="text-xs font-semibold">{restaurant.rating}</span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-sm text-gray-800 flex-1 pr-2">{restaurant.name}</h3>
          <div className="text-right">
            <div className="text-lg font-bold text-green-600">R$ {restaurant.averagePrice?.toFixed(2)}</div>
            <div className="text-xs text-gray-500">preço médio</div>
          </div>
        </div>
        
        <p className="text-gray-600 text-xs mb-3 line-clamp-2">{restaurant.description}</p>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            <span>R$ {restaurant.deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{restaurant.neighborhood}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
            {restaurant.category}
          </span>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-semibold">
            🛒 Pedir
          </button>
        </div>
      </div>
    </div>
  );
}

export function MobileActionButtons() {
  return (
    <div className="fixed bottom-20 right-4 z-40">
      <div className="flex flex-col gap-3">
        <Link 
          href="/quiz"
          className="bg-purple-500 text-white p-3 rounded-full shadow-lg"
        >
          <span className="text-lg">🎯</span>
        </Link>
        <Link 
          href="/fotos-reais"
          className="bg-green-500 text-white p-3 rounded-full shadow-lg"
        >
          <span className="text-lg">📷</span>
        </Link>
        <Link 
          href="/especiais"
          className="bg-yellow-500 text-white p-3 rounded-full shadow-lg animate-bounce"
        >
          <span className="text-lg">🔥</span>
        </Link>
      </div>
    </div>
  );
}