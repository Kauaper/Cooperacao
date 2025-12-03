import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MonthlyActions } from '@/components/game/MonthlyActions';
import { GameNarrator } from '@/components/game/GameNarrator';
import { AchievementSystem } from '@/components/game/AchievementSystem';
import { useGame } from '@/context/GameContext';

export function GamePage() {
  const { gameState } = useGame();
  const [showNarrator, setShowNarrator] = React.useState(true);

  const pets = {
    dog: { name: 'Cachorrinho', emoji: '🐶', cost: 15 },
    cat: { name: 'Gatinho', emoji: '🐱', cost: 12 },
    hamster: { name: 'Hamster', emoji: '🐹', cost: 8 },
    fish: { name: 'Peixinho', emoji: '🐠', cost: 5 },
    bird: { name: 'Passarinho', emoji: '🐦', cost: 10 },
    turtle: { name: 'Tartaruga', emoji: '🐢', cost: 7 },
  };

  const characters = {
    girl1: { name: 'Luna', emoji: '👧🏻' },
    boy1: { name: 'Max', emoji: '👦🏻' },
    girl2: { name: 'Sofia', emoji: '👧🏽' },
    boy2: { name: 'Diego', emoji: '👦🏽' },
    girl3: { name: 'Zara', emoji: '👧🏿' },
    boy3: { name: 'Kael', emoji: '👦🏿' },
  };

  const selectedPet = pets[gameState.selectedPet as keyof typeof pets];
  const selectedCharacter = characters[gameState.selectedCharacter as keyof typeof characters];

  const gameEnded = gameState.currentMonth > 12;

  // Reset narrator quando muda de mês
  React.useEffect(() => {
    if (!gameEnded) {
      setShowNarrator(true);
    }
  }, [gameState.currentMonth, gameEnded]);

  const handleNarratorComplete = () => {
    setShowNarrator(false);
  };

  // Se o narrador estiver ativo, mostrar apenas ele
  if (showNarrator && !gameEnded) {
    return (
      <div className="container mx-auto px-2 md:px-4 py-4 md:py-8 min-h-screen">
        <AchievementSystem />
        
        {/* Header simplificado durante narração */}
        <Card className="bg-gradient-to-r from-white to-blue-50 border-4 border-primary-dark shadow-2xl mb-4 md:mb-6">
          <CardContent className="p-4 md:p-8 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 mb-4 md:mb-6">
              <div className="bg-gradient-to-r from-primary-lime to-yellow-200 p-3 md:p-4 rounded-full border-4 border-primary-dark">
                <span className="text-3xl md:text-6xl">{selectedCharacter?.emoji}</span>
              </div>
              <div className="text-2xl md:text-4xl text-primary-green">❤️</div>
              <div className="bg-gradient-to-r from-primary-cyan to-blue-200 p-3 md:p-4 rounded-full border-4 border-primary-dark">
                <span className="text-3xl md:text-6xl">{selectedPet?.emoji}</span>
              </div>
            </div>
            
            <h1 className="text-2xl md:text-4xl font-bold text-primary-dark mb-2">
              Capítulo {gameState.currentMonth}
            </h1>
            
            <h2 className="text-lg md:text-2xl font-semibold text-primary-dark-accent mb-4">
              {gameState.playerName} & {selectedPet?.name} - Aventura Financeira
            </h2>
          </CardContent>
        </Card>

        <GameNarrator onComplete={handleNarratorComplete} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-8 min-h-screen">
      <AchievementSystem />
      
      {/* Layout centralizado - sem sidebar */}
      <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
        {/* Header centralizado */}
        {!gameEnded && (
          <Card className="bg-gradient-to-r from-white to-blue-50 border-4 border-primary-dark shadow-2xl">
            <CardContent className="p-4 md:p-8 text-center">
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 mb-4 md:mb-6">
                <div className="bg-gradient-to-r from-primary-lime to-yellow-200 p-3 md:p-4 rounded-full border-4 border-primary-dark">
                  <span className="text-3xl md:text-6xl">{selectedCharacter?.emoji}</span>
                </div>
                <div className="text-2xl md:text-4xl text-primary-green">❤️</div>
                <div className="bg-gradient-to-r from-primary-cyan to-blue-200 p-3 md:p-4 rounded-full border-4 border-primary-dark">
                  <span className="text-3xl md:text-6xl">{selectedPet?.emoji}</span>
                </div>
              </div>
              
              <h1 className="text-2xl md:text-4xl font-bold text-primary-dark mb-2">
                Capítulo {gameState.currentMonth} de 12
              </h1>
              
              <h2 className="text-lg md:text-2xl font-semibold text-primary-dark-accent mb-4">
                {gameState.playerName} & {selectedPet?.name}
              </h2>
              
              {/* Status resumido em uma linha */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-2xl mx-auto">
                <div className="bg-gradient-to-r from-primary-green to-green-400 text-white p-2 md:p-3 rounded-lg">
                  <p className="text-xs md:text-sm">💰 Carteira</p>
                  <p className="text-lg md:text-xl font-bold">R$ {gameState.balance.toFixed(0)}</p>
                </div>
                <div className="bg-gradient-to-r from-primary-cyan to-blue-400 text-white p-2 md:p-3 rounded-lg">
                  <p className="text-xs md:text-sm">🌱 Guardado</p>
                  <p className="text-lg md:text-xl font-bold">R$ {gameState.investmentBalance.toFixed(0)}</p>
                </div>
                <div className="bg-gradient-to-r from-pink-400 to-red-400 text-white p-2 md:p-3 rounded-lg">
                  <p className="text-xs md:text-sm">❤️ Pet</p>
                  <p className="text-lg md:text-xl font-bold">{gameState.petHealth.toFixed(0)}%</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-2 md:p-3 rounded-lg">
                  <p className="text-xs md:text-sm">🏅 Selos</p>
                  <p className="text-lg md:text-xl font-bold">{gameState.achievements.length}</p>
                </div>
              </div>
              
              {/* Meta resumida se existir */}
              {gameState.personalGoal && (
                <div className="mt-4 bg-purple-100 p-3 rounded-lg border-2 border-purple-300 max-w-md mx-auto">
                  <p className="text-purple-800 font-bold text-sm md:text-base">
                    🎯 Meta: {gameState.personalGoal.name}
                  </p>
                  <p className="text-purple-600 text-xs md:text-sm">
                    R$ {gameState.personalGoal.currentAmount.toFixed(0)} / R$ {gameState.personalGoal.targetAmount}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <MonthlyActions />
      </div>
    </div>
  );
}