import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useGame } from '@/context/GameContext';

export function PetInteraction() {
  const { gameState, updateGameState } = useGame();
  const [lastInteraction, setLastInteraction] = React.useState<string>('');
  const [interactionMessage, setInteractionMessage] = React.useState<string>('');

  const pets = {
    dog: { name: 'Cachorrinho', emoji: '🐶', cost: 15 },
    cat: { name: 'Gatinho', emoji: '🐱', cost: 12 },
    hamster: { name: 'Hamster', emoji: '🐹', cost: 8 },
    fish: { name: 'Peixinho', emoji: '🐠', cost: 5 },
    bird: { name: 'Passarinho', emoji: '🐦', cost: 10 },
    turtle: { name: 'Tartaruga', emoji: '🐢', cost: 7 },
  };

  const selectedPet = pets[gameState.selectedPet as keyof typeof pets];
  const needsVet = gameState.petHealth <= 0;

  const interactions = [
    {
      id: 'feed',
      name: 'Alimentar',
      emoji: '🍖',
      cost: 3,
      healthBonus: 10,
      happinessBonus: 5,
      message: `${selectedPet?.name} adorou a comida! Está mais forte e feliz!`
    },
    {
      id: 'play',
      name: 'Brincar',
      emoji: '🎾',
      cost: 2,
      healthBonus: 5,
      happinessBonus: 15,
      message: `Que divertido! ${selectedPet?.name} adora brincar com você!`
    },
    {
      id: 'groom',
      name: 'Cuidar',
      emoji: '🧼',
      cost: 4,
      healthBonus: 15,
      happinessBonus: 8,
      message: `${selectedPet?.name} está limpinho e cheiroso! Se sente muito bem!`
    },
    {
      id: 'train',
      name: 'Treinar',
      emoji: '🎯',
      cost: 5,
      healthBonus: 8,
      happinessBonus: 12,
      levelBonus: 0.1,
      message: `${selectedPet?.name} aprendeu algo novo! Está ficando mais esperto!`
    },
    {
      id: 'cuddle',
      name: 'Carinho',
      emoji: '💝',
      cost: 0,
      healthBonus: 3,
      happinessBonus: 10,
      message: `${selectedPet?.name} se sente muito amado! O carinho não custa nada mas vale muito!`
    }
  ];

  const vetAction = {
    id: 'vet',
    name: 'Veterinário URGENTE',
    emoji: '🏥',
    cost: 40,
    healthBonus: 50,
    happinessBonus: 20,
    message: `O veterinário salvou seu ${selectedPet?.name}! Agora está bem melhor!`,
    isRequired: true
  };

  const handleInteraction = (interaction: any) => {
    if (interaction.cost > gameState.balance) return;

    let newHealth = Math.min(100, gameState.petHealth + interaction.healthBonus);
    let newHappiness = Math.min(100, gameState.petHappiness + interaction.happinessBonus);
    const levelIncrease = interaction.levelBonus || 0;
    const newLevel = gameState.petLevel + levelIncrease;

    if (interaction.id === 'vet' && gameState.petHealth <= 0) {
      newHealth = Math.max(50, newHealth);
    }

    const newPetCareExpenses = gameState.currentMonthExtraExpenses.petCare + interaction.cost;

    // Verificar conquista de pet master
    const newAchievements = [...gameState.achievements];
    if (newHealth === 100 && gameState.currentMonth > 1 && !newAchievements.includes('pet_master')) {
      newAchievements.push('pet_master');
    }

    updateGameState({
      balance: gameState.balance - interaction.cost,
      petHealth: newHealth,
      petHappiness: newHappiness,
      petLevel: newLevel,
      achievements: newAchievements,
      currentMonthExtraExpenses: {
        ...gameState.currentMonthExtraExpenses,
        petCare: newPetCareExpenses
      }
    });

    setLastInteraction(interaction.id);
    setInteractionMessage(interaction.message);

    setTimeout(() => {
      setInteractionMessage('');
      setLastInteraction('');
    }, 3000);
  };

  const handleParentLoan = () => {
    const loanAmount = 40;

    updateGameState({
      balance: gameState.balance + loanAmount,
      parentLoan: {
        amount: loanAmount,
        reason: `Empréstimo para veterinário do ${selectedPet?.name}`
      }
    });

    setInteractionMessage(`Seus pais emprestaram R$ ${loanAmount} para cuidar do seu ${selectedPet?.name}! Você precisa devolver no próximo mês.`);
    
    setTimeout(() => {
      setInteractionMessage('');
    }, 4000);
  };

  const getPetMood = () => {
    const avgWellbeing = (gameState.petHealth + gameState.petHappiness) / 2;
    if (gameState.petHealth <= 0) return { mood: 'Muito Doente', emoji: '🚨', color: 'text-red-600' };
    if (avgWellbeing >= 80) return { mood: 'Muito Feliz', emoji: '😍', color: 'text-green-600' };
    if (avgWellbeing >= 60) return { mood: 'Feliz', emoji: '😊', color: 'text-blue-600' };
    if (avgWellbeing >= 40) return { mood: 'Normal', emoji: '😐', color: 'text-yellow-600' };
    if (avgWellbeing >= 20) return { mood: 'Triste', emoji: '😟', color: 'text-orange-600' };
    return { mood: 'Muito Triste', emoji: '😢', color: 'text-red-600' };
  };

  const petMood = getPetMood();
  const availableInteractions = needsVet ? [vetAction] : interactions;
  const canAffordVet = gameState.balance >= vetAction.cost;

  return (
    <Card className="bg-white border-2 border-pink-300 shadow-md">
      <CardHeader className={`${needsVet ? 'bg-red-100' : 'bg-pink-100'} text-gray-800`}>
        <CardTitle className="text-lg md:text-xl text-center flex items-center justify-center gap-3">
          <span className="text-2xl md:text-3xl">{needsVet ? '🚨' : selectedPet?.emoji}</span>
          {needsVet ? 'EMERGÊNCIA VETERINÁRIA' : `Cuidar do ${selectedPet?.name}`}
          <span className="text-2xl md:text-3xl">{needsVet ? '🚨' : selectedPet?.emoji}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 space-y-4">
        {/* Status Atual do Pet */}
        <div className="bg-white p-4 rounded-lg border-2 border-gray-300">
          <div className="text-center space-y-3">
            <div className="text-4xl md:text-6xl">{selectedPet?.emoji}</div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800">
              {selectedPet?.name} - Nível {Math.floor(gameState.petLevel)}
            </h3>
            
            <div className={`p-3 rounded-lg border-2 ${
              needsVet ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'
            }`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">{petMood.emoji}</span>
                <span className={`font-bold ${petMood.color}`}>
                  {petMood.mood}
                </span>
                <span className="text-2xl">{petMood.emoji}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-red-50 p-3 rounded-lg border border-red-300">
                <div className="text-xs md:text-sm font-bold text-red-800 mb-1">❤️ Saúde</div>
                <div className="text-lg md:text-xl font-bold text-red-600">
                  {gameState.petHealth.toFixed(0)}%
                </div>
                <Progress 
                  value={Math.max(0, gameState.petHealth)} 
                  className="h-2 mt-2" 
                />
              </div>
              
              <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-300">
                <div className="text-xs md:text-sm font-bold text-yellow-800 mb-1">😊 Felicidade</div>
                <div className="text-lg md:text-xl font-bold text-yellow-600">
                  {gameState.petHappiness.toFixed(0)}%
                </div>
                <Progress 
                  value={gameState.petHappiness} 
                  className="h-2 mt-2" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mensagem de Interação */}
        {interactionMessage && (
          <Card className="bg-green-50 border-2 border-green-300 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-3xl mb-2">✨</div>
              <p className="text-green-800 font-bold text-sm md:text-base">
                {interactionMessage}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Veterinário Urgente */}
        {needsVet && (
          <Card className="bg-red-100 border-4 border-red-500 shadow-lg">
            <CardContent className="p-4 md:p-6">
              <div className="text-center space-y-4">
                <div className="text-4xl md:text-6xl">🚨</div>
                <h3 className="text-xl md:text-2xl font-bold text-red-800">
                  SEU PET ESTÁ MUITO DOENTE!
                </h3>
                <p className="text-red-700 text-sm md:text-base">
                  Você PRECISA levar ao veterinário urgente ou ele pode ficar ainda pior!
                </p>
                
                <div className="bg-white p-4 rounded-lg border-2 border-red-300">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-2">
                      Veterinário custa R$ {vetAction.cost}
                    </div>
                    <div className="text-sm text-gray-600">
                      Você tem R$ {gameState.balance.toFixed(0)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {canAffordVet ? (
                    <Button
                      onClick={() => handleInteraction(vetAction)}
                      className="py-4 text-lg font-bold bg-red-600 hover:bg-red-700 text-white w-full"
                    >
                      Pagar Veterinário! 🏥
                    </Button>
                  ) : (
                    <Button
                      disabled
                      className="py-4 text-lg font-bold bg-gray-400 text-gray-600 w-full"
                    >
                      Sem Dinheiro 😰
                    </Button>
                  )}
                  
                  {!canAffordVet && (
                    <Button
                      onClick={handleParentLoan}
                      className="py-4 text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white w-full"
                    >
                      Pedir Empréstimo aos Pais! 🆘
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Interações Normais */}
        {!needsVet && (
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold text-center text-gray-800">
              Como Cuidar do {selectedPet?.name} Hoje?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {interactions.map((interaction) => {
                const canAfford = interaction.cost <= gameState.balance;
                const isRecent = lastInteraction === interaction.id;
                
                return (
                  <Card
                    key={interaction.id}
                    className={`cursor-pointer transition-all duration-300 border-2 ${
                      !canAfford 
                        ? 'border-gray-300 bg-gray-100 opacity-50'
                        : isRecent 
                        ? 'border-green-500 bg-green-100 shadow-lg'
                        : 'border-pink-300 bg-pink-50 hover:scale-105 hover:shadow-lg'
                    }`}
                    onClick={() => canAfford && handleInteraction(interaction)}
                  >
                    <CardContent className="p-3 md:p-4 text-center">
                      <div className="text-3xl md:text-4xl mb-2">{interaction.emoji}</div>
                      <h4 className="font-bold text-sm md:text-base text-gray-800 mb-2">
                        {interaction.name}
                      </h4>
                      
                      <div className="space-y-2">
                        <div className={`px-3 py-1 rounded-lg text-xs md:text-sm font-bold ${
                          interaction.cost === 0 
                            ? 'bg-green-100 text-green-800'
                            : canAfford
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {interaction.cost === 0 ? 'GRÁTIS!' : `R$ ${interaction.cost}`}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-1 text-xs">
                          <div className="bg-red-100 text-red-800 px-2 py-1 rounded">
                            ❤️ +{interaction.healthBonus}
                          </div>
                          <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            😊 +{interaction.happinessBonus}
                          </div>
                        </div>

                        {!canAfford && interaction.cost > 0 && (
                          <div className="text-xs text-red-600 font-bold">
                            Sem dinheiro
                          </div>
                        )}

                        {isRecent && (
                          <div className="text-xs text-green-600 font-bold">
                            ✅ Feito agora!
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Dicas de Cuidado */}
            <div className="bg-blue-50 p-3 md:p-4 rounded-lg border-2 border-blue-300">
              <h4 className="font-bold text-blue-800 text-center mb-2 text-sm md:text-base">
                💡 Dicas de Cuidado:
              </h4>
              <ul className="text-blue-700 text-xs md:text-sm space-y-1">
                <li>• Carinho grátis sempre funciona!</li>
                <li>• Se a saúde chegar a 0, precisa de veterinário</li>
                <li>• Pet feliz = você feliz!</li>
                <li>• Cuidar bem ganha conquistas especiais!</li>
              </ul>
            </div>

            {/* Gastos do Mês com Pet */}
            {gameState.currentMonthExtraExpenses.petCare > 0 && (
              <div className="bg-purple-50 p-3 rounded-lg border border-purple-300">
                <div className="text-center">
                  <div className="text-sm font-bold text-purple-800 mb-1">
                    💰 Gasto Extra com Pet Este Mês:
                  </div>
                  <div className="text-lg font-bold text-purple-600">
                    R$ {gameState.currentMonthExtraExpenses.petCare.toFixed(0)}
                  </div>
                  <div className="text-xs text-purple-600">
                    (Além dos R$ {selectedPet?.cost} básicos)
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}