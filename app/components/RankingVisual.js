'use client';

import { Trophy, Award, Medal, Star, Crown } from 'lucide-react';

export default function RankingVisual({ position, size = 'normal' }) {
  const getRankingElement = () => {
    switch (position) {
      case 1:
        return {
          icon: <Crown className={`${size === 'large' ? 'h-8 w-8' : 'h-6 w-6'} text-yellow-500`} />,
          badge: '👑',
          color: 'from-yellow-400 to-yellow-600',
          textColor: 'text-yellow-900',
          bgColor: 'bg-yellow-100',
          title: '1º LUGAR',
          emoji: '🏆',
          animation: 'animate-bounce'
        };
      case 2:
        return {
          icon: <Medal className={`${size === 'large' ? 'h-8 w-8' : 'h-6 w-6'} text-gray-500`} />,
          badge: '🥈',
          color: 'from-gray-300 to-gray-500',
          textColor: 'text-gray-900',
          bgColor: 'bg-gray-100',
          title: '2º LUGAR',
          emoji: '🥈',
          animation: 'animate-pulse'
        };
      case 3:
        return {
          icon: <Award className={`${size === 'large' ? 'h-8 w-8' : 'h-6 w-6'} text-amber-600`} />,
          badge: '🥉',
          color: 'from-amber-600 to-amber-800',
          textColor: 'text-amber-900',
          bgColor: 'bg-amber-100',
          title: '3º LUGAR',
          emoji: '🥉',
          animation: 'animate-pulse'
        };
      case 4:
      case 5:
        return {
          icon: <Trophy className={`${size === 'large' ? 'h-7 w-7' : 'h-5 w-5'} text-blue-500`} />,
          badge: '🏅',
          color: 'from-blue-500 to-blue-700',
          textColor: 'text-blue-900',
          bgColor: 'bg-blue-100',
          title: `${position}º LUGAR`,
          emoji: '🏅',
          animation: ''
        };
      default:
        return {
          icon: <Star className={`${size === 'large' ? 'h-6 w-6' : 'h-4 w-4'} text-green-500`} />,
          badge: '⭐',
          color: 'from-green-500 to-green-700',
          textColor: 'text-green-900',
          bgColor: 'bg-green-100',
          title: `${position}º LUGAR`,
          emoji: '⭐',
          animation: ''
        };
    }
  };

  const rankData = getRankingElement();

  if (size === 'badge') {
    return (
      <div className={`${rankData.bgColor} ${rankData.textColor} px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold ${rankData.animation}`}>
        <span className="text-lg">{rankData.badge}</span>
        #{position}
      </div>
    );
  }

  if (size === 'large') {
    return (
      <div className={`bg-gradient-to-br ${rankData.color} text-white p-6 rounded-xl text-center ${rankData.animation}`}>
        <div className="text-5xl mb-3">{rankData.emoji}</div>
        <div className="text-2xl font-bold mb-2">{rankData.title}</div>
        <div className="text-white/90 text-sm">Parabéns!</div>
      </div>
    );
  }

  return (
    <div className={`${rankData.bgColor} ${rankData.textColor} px-4 py-2 rounded-lg flex items-center gap-2 font-bold ${rankData.animation}`}>
      {rankData.icon}
      <span>{rankData.title}</span>
    </div>
  );
}

export function PodiumDisplay({ restaurants }) {
  if (!restaurants || restaurants.length < 3) return null;

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 mb-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        🏆 Pódio dos Campeões
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        {/* 2º Lugar */}
        <div className="text-center order-2 md:order-1">
          <div className="bg-gradient-to-br from-gray-300 to-gray-500 text-white p-6 rounded-xl mb-4 h-32 flex flex-col justify-center">
            <div className="text-4xl mb-2">🥈</div>
            <div className="text-xl font-bold">2º</div>
          </div>
          <h3 className="font-bold text-lg text-gray-800">{restaurants[1].name}</h3>
          <div className="flex items-center justify-center gap-1 mt-2">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="font-bold text-lg">{restaurants[1].rating}</span>
          </div>
        </div>

        {/* 1º Lugar - Mais alto */}
        <div className="text-center order-1 md:order-2">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white p-8 rounded-xl mb-4 h-40 flex flex-col justify-center animate-bounce">
            <div className="text-6xl mb-3">👑</div>
            <div className="text-3xl font-bold">1º</div>
          </div>
          <h3 className="font-bold text-2xl text-gray-800">{restaurants[0].name}</h3>
          <div className="flex items-center justify-center gap-1 mt-2 mb-2">
            <Star className="h-6 w-6 text-yellow-400 fill-current" />
            <span className="font-bold text-2xl text-yellow-600">{restaurants[0].rating}</span>
          </div>
          <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
            CAMPEÃO! 🎉
          </div>
        </div>

        {/* 3º Lugar */}
        <div className="text-center order-3 md:order-3">
          <div className="bg-gradient-to-br from-amber-600 to-amber-800 text-white p-6 rounded-xl mb-4 h-28 flex flex-col justify-center">
            <div className="text-4xl mb-2">🥉</div>
            <div className="text-xl font-bold">3º</div>
          </div>
          <h3 className="font-bold text-lg text-gray-800">{restaurants[2].name}</h3>
          <div className="flex items-center justify-center gap-1 mt-2">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="font-bold text-lg">{restaurants[2].rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}