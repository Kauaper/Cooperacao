import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGame } from '@/context/GameContext';

export function AchievementsPanel() {
  const { gameState } = useGame();

  const allAchievements = [
    { 
      id: 'first_investment', 
      name: 'Primeiro Investimento', 
      emoji: '🌱', 
      description: 'Guardou dinheiro pela primeira vez!',
      requirement: 'Faça seu primeiro investimento'
    },
    { 
      id: 'pet_master', 
      name: 'Mestre dos Pets', 
      emoji: '🏆', 
      description: 'Manteve seu pet com 100% de saúde!',
      requirement: 'Pet com saúde máxima (após mês 1)'
    },
    { 
      id: 'goal_setter', 
      name: 'Sonhador', 
      emoji: '🎯', 
      description: 'Criou sua primeira meta!',
      requirement: 'Defina uma meta pessoal'
    },
    { 
      id: 'saver', 
      name: 'Poupador Expert', 
      emoji: '💎', 
      description: 'Economizou mais de R$ 100!',
      requirement: 'Tenha R$ 100 no total (após mês 2)'
    },
    { 
      id: 'helper', 
      name: 'Anjinho Bondoso', 
      emoji: '😇', 
      description: 'Ajudou alguém e ganhou dinheiro!',
      requirement: 'Aceite uma oportunidade de ajuda'
    },
    { 
      id: 'resist_temptation', 
      name: 'Resistente', 
      emoji: '🛡️', 
      description: 'Resistiu a uma tentação!',
      requirement: 'Recuse uma oferta tentadora'
    },
    { 
      id: 'goal_achiever', 
      name: 'Realizador', 
      emoji: '🏅', 
      description: 'Conquistou sua meta!',
      requirement: 'Complete sua meta pessoal'
    },
    { 
      id: 'pet_lover', 
      name: 'Amor de Pet', 
      emoji: '💝', 
      description: 'Gastou mais de R$ 50 cuidando do pet!',
      requirement: 'Gaste R$ 50+ com cuidados do pet'
    },
    {
      id: 'smart_spender',
      name: 'Gastador Inteligente',
      emoji: '🧠',
      description: 'Equilibrou bem necessidades e desejos!',
      requirement: 'Balance seus gastos com sabedoria'
    },
    {
      id: 'social_butterfly',
      name: 'Borboleta Social',
      emoji: '🦋',
      description: 'Investiu em amizades com sabedoria!',
      requirement: 'Gaste entre R$ 30-80 com amigos'
    },
    {
      id: 'emergency_prepared',
      name: 'Sempre Preparado',
      emoji: '🚨',
      description: 'Lidou bem com uma emergência!',
      requirement: 'Enfrente uma situação inesperada'
    },
    {
      id: 'growth_expert',
      name: 'Expert em Crescimento',
      emoji: '📈',
      description: 'Fez o dinheiro crescer 20%!',
      requirement: 'Investimentos cresceram significativamente'
    },
    {
      id: 'balanced_life',
      name: 'Vida Equilibrada',
      emoji: '⚖️',
      description: 'Balanceou pet, metas e diversão!',
      requirement: 'Mantenha tudo em harmonia'
    },
    {
      id: 'wise_chooser',
      name: 'Escolhedor Sábio',
      emoji: '🦉',
      description: 'Fez muitas escolhas inteligentes!',
      requirement: 'Tome 4+ decisões sábias'
    },
    {
      id: 'generous_heart',
      name: 'Coração Generoso',
      emoji: '❤️',
      description: 'Ajudou outros pelo menos 2 vezes!',
      requirement: 'Seja generoso com outros'
    },
    {
      id: 'future_planner',
      name: 'Planejador do Futuro',
      emoji: '🔮',
      description: 'Sempre pensou no amanhã!',
      requirement: 'Invista consistentemente'
    },
  ];

  const unlockedCount = gameState.achievements.length;
  const totalCount = allAchievements.length;
  const progressPercentage = (unlockedCount / totalCount) * 100;

  return (
    <Card className="bg-white border-2 border-yellow-300 shadow-md">
      <CardHeader className="bg-gradient-to-r from-yellow-100 to-orange-100 text-gray-800">
        <CardTitle className="text-xl text-center flex items-center justify-center gap-2">
          <span className="text-2xl">🏆</span>
          Painel de Conquistas
          <span className="text-2xl">🏆</span>
        </CardTitle>
        <div className="text-center">
          <p className="text-lg font-bold text-yellow-800">
            {unlockedCount} / {totalCount} Conquistadas
          </p>
          <div className="bg-gray-200 rounded-full h-3 mt-2">
            <div 
              className="bg-yellow-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {progressPercentage.toFixed(0)}% Completo
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {allAchievements.map((achievement) => {
            const isUnlocked = gameState.achievements.includes(achievement.id);
            
            return (
              <Card
                key={achievement.id}
                className={`border-2 transition-all duration-300 ${
                  isUnlocked 
                    ? 'border-yellow-400 bg-yellow-50 shadow-lg' 
                    : 'border-gray-300 bg-gray-50 opacity-70'
                }`}
              >
                <CardContent className="p-3">
                  <div className="flex items-center space-x-3">
                    <div className={`text-3xl ${isUnlocked ? '' : 'grayscale'}`}>
                      {isUnlocked ? achievement.emoji : '🔒'}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-bold text-sm ${
                        isUnlocked ? 'text-yellow-800' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h4>
                      <p className={`text-xs ${
                        isUnlocked ? 'text-yellow-700' : 'text-gray-400'
                      }`}>
                        {isUnlocked ? achievement.description : achievement.requirement}
                      </p>
                    </div>
                    {isUnlocked && (
                      <div className="text-green-600 font-bold text-lg">
                        ✓
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {unlockedCount === totalCount && (
          <div className="mt-4 bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-lg border-2 border-yellow-400">
            <div className="text-center">
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="text-xl font-bold text-yellow-800 mb-2">
                MESTRE SUPREMO!
              </h3>
              <p className="text-yellow-700 font-semibold">
                Você desbloqueou todas as conquistas! Você é um verdadeiro gênio financeiro!
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}