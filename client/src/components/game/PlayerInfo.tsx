import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useGame } from '@/context/GameContext';

export function PlayerInfo() {
  const { gameState } = useGame();

  const pets = {
    dog: { name: 'Cachorrinho', emoji: '🐶', cost: 15 },
    cat: { name: 'Gatinho', emoji: '🐱', cost: 12 },
    hamster: { name: 'Hamster', emoji: '🐹', cost: 8 },
    fish: { name: 'Peixinho', emoji: '🐠', cost: 5 },
    bird: { name: 'Passarinho', emoji: '🐦', cost: 10 },
    turtle: { name: 'Tartaruga', emoji: '🐢', cost: 7 },
  };

  const selectedPet = pets[gameState.selectedPet as keyof typeof pets];
  const progressPercentage = (gameState.currentMonth / 12) * 100;

  return (
    <div className="space-y-3 md:space-y-4">
      {/* Dinheiro */}
      <Card className="bg-white border-2 border-gray-300 shadow-md">
        <CardHeader className="bg-gray-100 text-gray-800 p-3 md:p-4">
          <CardTitle className="text-base md:text-lg text-center flex items-center justify-center gap-2">
            <span className="text-lg md:text-2xl">{selectedPet?.emoji}</span>
            <span className="hidden md:inline">Meu Dinheiro</span>
            <span className="md:hidden">Dinheiro</span>
            <span className="text-lg md:text-2xl">{selectedPet?.emoji}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-4 p-3 md:p-4">
          <div className="text-center mb-3">
            <p className="text-xs md:text-sm text-gray-600">
              {gameState.playerName} cuidando do {selectedPet?.name}
            </p>
            <p className="text-xs text-gray-500">
              Custo mensal: R$ {selectedPet?.cost}
            </p>
          </div>

          <div className="bg-white p-3 md:p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-xs md:text-sm font-medium text-gray-600 mb-1">💰 Na Carteira</div>
            <div className="text-2xl md:text-3xl font-bold text-green-600">
              R$ {gameState.balance.toFixed(0)}
            </div>
          </div>
          
          <div className="bg-white p-3 md:p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-xs md:text-sm font-medium text-gray-600 mb-1">🌱 Guardado</div>
            <div className="text-2xl md:text-3xl font-bold text-blue-600">
              R$ {gameState.investmentBalance.toFixed(0)}
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg border border-gray-300 text-center">
            <div className="text-xs md:text-sm font-bold text-gray-700 mb-1">⭐ TOTAL</div>
            <div className="text-3xl md:text-4xl font-bold text-gray-800">
              R$ {(gameState.balance + gameState.investmentBalance).toFixed(0)}
            </div>
          </div>

          {/* Meta Pessoal */}
          {gameState.personalGoal && (
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-300 text-center">
              <div className="text-xs md:text-sm font-bold text-purple-700 mb-1">
                🎯 Meta: {gameState.personalGoal.name}
              </div>
              <div className="text-sm md:text-lg font-bold text-purple-600">
                R$ {gameState.personalGoal.currentAmount.toFixed(0)} / R$ {gameState.personalGoal.targetAmount}
              </div>
              <Progress 
                value={(gameState.personalGoal.currentAmount / gameState.personalGoal.targetAmount) * 100} 
                className="h-2 mt-2" 
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Status do Pet */}
      <Card className="bg-white border-2 border-pink-300 shadow-md">
        <CardHeader className="bg-pink-100 text-gray-800 p-3 md:p-4">
          <CardTitle className="text-base md:text-lg text-center">
            {selectedPet?.emoji} <span className="hidden md:inline">Status do Pet</span><span className="md:hidden">Pet</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 md:p-4">
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-2xl md:text-3xl mb-2">{selectedPet?.emoji}</div>
              <div className="text-sm md:text-lg font-bold text-gray-700">
                Nível {Math.floor(gameState.petLevel)}
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs md:text-sm font-medium text-gray-700">❤️ Saúde</span>
                <span className="text-xs md:text-sm font-bold text-red-600">
                  {gameState.petHealth.toFixed(0)}%
                </span>
              </div>
              <Progress value={Math.max(0, gameState.petHealth)} className="h-2 md:h-3" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs md:text-sm font-medium text-gray-700">😊 Felicidade</span>
                <span className="text-xs md:text-sm font-bold text-yellow-600">
                  {gameState.petHappiness.toFixed(0)}%
                </span>
              </div>
              <Progress value={gameState.petHappiness} className="h-2 md:h-3" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progresso da Aventura */}
      <Card className="bg-white border-2 border-blue-300 shadow-md">
        <CardHeader className="bg-blue-100 text-gray-800 p-3 md:p-4">
          <CardTitle className="text-base md:text-lg text-center">
            🗓️ <span className="hidden md:inline">Progresso da Aventura</span><span className="md:hidden">Progresso</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 md:p-4">
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-gray-800">
                Mês {gameState.currentMonth} de 12
              </div>
              <div className="text-xs md:text-sm text-gray-600">
                {progressPercentage.toFixed(0)}% da jornada completa
              </div>
            </div>
            
            <Progress value={progressPercentage} className="h-2 md:h-3" />
            
            <div className="text-center">
              <div className="text-xs md:text-sm text-blue-600 font-bold">
                {12 - gameState.currentMonth + 1} meses restantes!
              </div>
            </div>

            {/* Conquistas */}
            {gameState.achievements.length > 0 && (
              <div className="bg-yellow-50 p-2 md:p-3 rounded-lg border border-yellow-300">
                <div className="text-center">
                  <div className="text-xs md:text-sm font-bold text-yellow-800 mb-1">
                    🏅 Conquistas Desbloqueadas
                  </div>
                  <div className="text-lg md:text-xl font-bold text-yellow-600">
                    {gameState.achievements.length}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}