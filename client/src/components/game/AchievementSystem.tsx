import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useGame } from '@/context/GameContext';

export function AchievementSystem() {
  const { gameState, updateGameState } = useGame();
  const [showNewAchievement, setShowNewAchievement] = React.useState<string>('');

  const achievements = [
    { id: 'first_investment', name: 'Primeira Semente', emoji: '🌱', description: 'Guardou dinheiro pela primeira vez!' },
    { id: 'pet_master', name: 'Amigo dos Bichos', emoji: '🐾', description: 'Manteve seu pet com 100% de saúde!' },
    { id: 'goal_setter', name: 'Sonhador', emoji: '🎯', description: 'Criou sua primeira meta!' },
    { id: 'saver', name: 'Cofre de Ouro', emoji: '💎', description: 'Juntou mais de R$ 100!' },
    { id: 'helper', name: 'Anjo da Guarda', emoji: '😇', description: 'Ajudou alguém e ganhou dinheiro!' },
    { id: 'resist_temptation', name: 'Super Forte', emoji: '🛡️', description: 'Resistiu a uma tentação!' },
    { id: 'goal_achiever', name: 'Conquistador', emoji: '🏅', description: 'Realizou seu sonho!' },
    { id: 'pet_lover', name: 'Coração Animal', emoji: '💝', description: 'Gastou mais de R$ 50 com pet!' },
    { id: 'smart_spender', name: 'Cérebro Financeiro', emoji: '🧠', description: 'Gastou com muita inteligência!' },
    { id: 'social_butterfly', name: 'Amizade Dourada', emoji: '🦋', description: 'Investiu nas amizades com sabedoria!' },
    { id: 'emergency_prepared', name: 'Sempre Pronto', emoji: '🚨', description: 'Lidou bem com uma emergência!' },
    { id: 'growth_expert', name: 'Mago do Crescimento', emoji: '📈', description: 'Dominou os investimentos!' },
    { id: 'balanced_life', name: 'Mestre do Equilíbrio', emoji: '⚖️', description: 'Equilibrou tudo perfeitamente!' },
    { id: 'wise_chooser', name: 'Sábio das Decisões', emoji: '🦉', description: 'Tomou decisões super inteligentes!' },
    { id: 'generous_heart', name: 'Coração Gigante', emoji: '❤️', description: 'Ajudou muitas pessoas!' },
    { id: 'future_planner', name: 'Vidente Financeiro', emoji: '🔮', description: 'Sempre pensou no futuro!' },
  ];

  const checkAchievements = () => {
    const newAchievements: string[] = [];

    // Pet master (saúde 100%)
    if (!gameState.achievements.includes('pet_master') && gameState.petHealth === 100 && gameState.currentMonth > 1) {
      newAchievements.push('pet_master');
    }

    // Goal setter (criou meta)
    if (!gameState.achievements.includes('goal_setter') && gameState.personalGoal) {
      newAchievements.push('goal_setter');
    }

    // Goal achiever (completou meta)
    if (!gameState.achievements.includes('goal_achiever') && gameState.personalGoal && 
        gameState.personalGoal.currentAmount >= gameState.personalGoal.targetAmount) {
      newAchievements.push('goal_achiever');
    }

    // Emergency prepared (tem empréstimo ou lidou com emergência)
    if (!gameState.achievements.includes('emergency_prepared') && gameState.parentLoan.amount > 0) {
      newAchievements.push('emergency_prepared');
    }

    if (newAchievements.length > 0) {
      const updatedAchievements = [...gameState.achievements, ...newAchievements];
      updateGameState({ achievements: updatedAchievements });
      
      setShowNewAchievement(newAchievements[0]);
      setTimeout(() => setShowNewAchievement(''), 3000);
    }
  };

  React.useEffect(() => {
    checkAchievements();
  }, [gameState.petHealth, gameState.personalGoal, gameState.parentLoan, gameState.balance, gameState.investmentBalance]);

  if (!showNewAchievement) return null;

  const achievement = achievements.find(a => a.id === showNewAchievement);
  if (!achievement) return null;

  return (
    <div className="fixed top-4 right-2 md:right-4 z-50 max-w-xs">
      <Card className="bg-yellow-100 border-4 border-yellow-400 shadow-2xl animate-bounce">
        <CardContent className="p-3 md:p-4">
          <div className="text-center">
            <div className="text-3xl md:text-4xl mb-2">{achievement.emoji}</div>
            <h3 className="font-bold text-yellow-800 text-sm md:text-lg">CONQUISTA!</h3>
            <h4 className="font-bold text-gray-800 text-xs md:text-sm">{achievement.name}</h4>
            <p className="text-xs md:text-sm text-gray-600">{achievement.description}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}