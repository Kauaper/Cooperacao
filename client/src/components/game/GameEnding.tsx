import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

export function GameEnding() {
  const { gameState } = useGame();
  
  const totalEarned = gameState.monthlyIncome * 12;
  const finalBalance = gameState.balance + gameState.investmentBalance;
  const totalInvested = gameState.monthlyExpenses.reduce((sum, month) => sum + month.investments, 0);
  
  const getPerformanceLevel = () => {
    if (finalBalance >= totalEarned * 1.2) return 'expert';
    if (finalBalance >= totalEarned * 1.1) return 'great';
    if (finalBalance >= totalEarned * 0.9) return 'good';
    return 'learning';
  };

  const performanceData = {
    expert: {
      emoji: '🏆',
      title: 'MESTRE FINANCEIRO',
      color: 'bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-400',
      message: 'Você é um verdadeiro gênio do dinheiro!',
      achievement: 'Conquistou o Troféu de Ouro'
    },
    great: {
      emoji: '⭐',
      title: 'SUPER INTELIGENTE',
      color: 'bg-gradient-to-r from-blue-100 to-purple-100 border-blue-400',
      message: 'Parabéns! Você fez escolhas muito inteligentes!',
      achievement: 'Conquistou a Medalha de Prata'
    },
    good: {
      emoji: '👍',
      title: 'MUITO BOM',
      color: 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-400',
      message: 'Você aprendeu muito sobre dinheiro!',
      achievement: 'Conquistou a Medalha de Bronze'
    },
    learning: {
      emoji: '📚',
      title: 'CONTINUE APRENDENDO',
      color: 'bg-gradient-to-r from-purple-100 to-pink-100 border-purple-400',
      message: 'Cada erro é um aprendizado incrível!',
      achievement: 'Conquistou o Certificado de Coragem'
    }
  };

  const performance = performanceData[getPerformanceLevel()];

  const restartGame = () => {
    window.location.href = '/';
  };

  return (
    <div className="space-y-6">
      <Card className={`${performance.color} border-4 shadow-2xl`}>
        <CardHeader className="text-center">
          <div className="text-8xl mb-4">{performance.emoji}</div>
          <CardTitle className="text-4xl font-bold text-gray-800">
            {performance.title}
          </CardTitle>
          <p className="text-2xl text-gray-700 font-semibold">
            {performance.message}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-white p-6 rounded-lg border-2 border-gray-300">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
              {performance.achievement}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 text-gray-800 p-4 rounded-lg text-center border-2 border-green-300">
                <div className="text-sm">💰 Dinheiro Final</div>
                <div className="text-3xl font-bold">R$ {finalBalance.toFixed(0)}</div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 text-gray-800 p-4 rounded-lg text-center border-2 border-purple-300">
                <div className="text-sm">💎 Investido</div>
                <div className="text-3xl font-bold">R$ {totalInvested.toFixed(0)}</div>
              </div>
            </div>
          </div>

          {/* Lista de conquistas */}
          {gameState.achievements.length > 0 && (
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-gray-800 flex items-center justify-center gap-2">
                  <span>🏅</span>
                  Suas Conquistas
                  <span>🏅</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {gameState.achievements.map((achievementId) => {
                    const achievementNames = {
                      first_investment: '🌱 Primeiro Investimento',
                      pet_master: '🏆 Mestre dos Pets',
                      goal_setter: '🎯 Sonhador',
                      saver: '💎 Poupador Expert',
                      helper: '😇 Anjinho Bondoso',
                      resist_temptation: '🛡️ Resistente',
                      goal_achiever: '🏅 Realizador',
                      pet_lover: '💝 Amor de Pet',
                      smart_spender: '🧠 Gastador Inteligente',
                      social_butterfly: '🦋 Borboleta Social',
                      emergency_prepared: '🚨 Sempre Preparado',
                      growth_expert: '📈 Expert em Crescimento',
                      balanced_life: '⚖️ Vida Equilibrada',
                      wise_chooser: '🦉 Escolhedor Sábio',
                      generous_heart: '❤️ Coração Generoso',
                      future_planner: '🔮 Planejador do Futuro',
                    };
                    return (
                      <div key={achievementId} className="bg-white p-2 rounded border border-yellow-200 text-center text-sm font-bold text-gray-700">
                        {achievementNames[achievementId as keyof typeof achievementNames]}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="bg-gradient-to-r from-pink-100 to-blue-100 border-2 border-gray-300">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-gray-800 flex items-center justify-center gap-2">
                <span>🎓</span>
                Você Virou um Expert
                <span>🎓</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🐾</span>
                    <span>Como cuidar de um bichinho</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🤔</span>
                    <span>Diferença entre querer e precisar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📅</span>
                    <span>Planejar os gastos</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌱</span>
                    <span>Fazer o dinheiro crescer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👫</span>
                    <span>Equilibrar diversão com amigos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🛡️</span>
                    <span>Se preparar para emergências</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-100 to-yellow-100 border-4 border-green-400">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                🎉 Sua Aventura Financeira Terminou! 🎉
              </h3>
              <p className="text-lg text-center text-gray-700 mb-6">
                {gameState.playerName}, você se tornou uma pessoa muito mais inteligente com dinheiro! 
                Continue praticando essas lições na vida real.
              </p>
              
              <div className="flex justify-center space-x-4">
                <Button 
                  onClick={restartGame}
                  className="py-6 px-8 text-2xl font-bold bg-green-600 hover:bg-green-700 text-white"
                >
                  Jogar Novamente 🎮
                </Button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}