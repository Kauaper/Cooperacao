
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MonthlyExpenses } from '@/components/game/MonthlyExpenses';
import { GameEnding } from '@/components/game/GameEnding';
import { VisualPiggyBank } from '@/components/game/VisualPiggyBank';
import { PetInteraction } from '@/components/game/PetInteraction';
import { CollectibleStickers } from '@/components/game/CollectibleStickers';
import { ShoppingMiniGame } from '@/components/game/ShoppingMiniGame';
import { ChapterSpecialEvent } from '@/components/game/ChapterSpecialEvent';
import { useGame } from '@/context/GameContext';

export function MonthlyActions() {
  const { gameState, updateGameState } = useGame();
  const [currentStep, setCurrentStep] = React.useState('expenses');
  const [monthlyExpenses, setMonthlyExpenses] = React.useState<Record<string, number>>({});
  const [extraEarnings, setExtraEarnings] = React.useState(0);
  const [investmentAmount, setInvestmentAmount] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('expenses');
  
  // Estados para eventos especiais
  const [showChapterEvent, setShowChapterEvent] = React.useState(false);
  const [showShoppingGame, setShowShoppingGame] = React.useState(false);

  const pets = {
    dog: { name: 'Cachorrinho', emoji: '🐶', cost: 15 },
    cat: { name: 'Gatinho', emoji: '🐱', cost: 12 },
    hamster: { name: 'Hamster', emoji: '🐹', cost: 8 },
    fish: { name: 'Peixinho', emoji: '🐠', cost: 5 },
    bird: { name: 'Passarinho', emoji: '🐦', cost: 10 },
    turtle: { name: 'Tartaruga', emoji: '🐢', cost: 7 },
  };

  const selectedPet = pets[gameState.selectedPet as keyof typeof pets];
  const petCost = selectedPet?.cost || 15;

  // Reset quando muda de mês e determinar eventos especiais
  React.useEffect(() => {
    if (gameState.currentMonth > 1) {
      updateGameState({
        currentMonthExtraExpenses: {
          goalDeposits: 0,
          petCare: 0,
        }
      });

      // Reset de todos os estados para novo mês
      setShowChapterEvent(false);
      setShowShoppingGame(false);

      // Diminuir saúde e felicidade do pet
      const healthDecrease = Math.random() * 15 + 5;
      const happinessDecrease = Math.random() * 10 + 5;

      updateGameState({
        petHealth: Math.max(0, gameState.petHealth - healthDecrease),
        petHappiness: Math.max(0, gameState.petHappiness - happinessDecrease)
      });

      // Determinar evento especial do capítulo
      setTimeout(() => {
        if (gameState.currentMonth === 3) {
          setShowShoppingGame(true);
        } else {
          setShowChapterEvent(true);
        }
      }, 500);
    }
  }, [gameState.currentMonth]);

  // Handlers para eventos especiais
  const handleChapterEventComplete = (result: any) => {
    if (result.moneyChange !== 0) {
      updateGameState({
        balance: gameState.balance + result.moneyChange
      });
    }
    if (result.petHappinessChange !== 0) {
      updateGameState({
        petHappiness: Math.min(100, Math.max(0, gameState.petHappiness + result.petHappinessChange))
      });
    }
    if (result.extraEarnings > 0) {
      setExtraEarnings(prev => prev + result.extraEarnings);
    }
    if (result.achievement) {
      if (!gameState.achievements.includes(result.achievement)) {
        updateGameState({
          achievements: [...gameState.achievements, result.achievement]
        });
      }
    }
    setShowChapterEvent(false);
  };

  const handleShoppingGameComplete = (savings: number, lesson: string) => {
    if (savings > 0) {
      setExtraEarnings(prev => prev + savings);
      if (!gameState.achievements.includes('smart_spender')) {
        updateGameState({
          achievements: [...gameState.achievements, 'smart_spender']
        });
      }
    }
    setShowShoppingGame(false);
  };

  const handleExpensesConfirm = (expenses: Record<string, number>, earnings: number = 0) => {
    const expensesWithExtras = {
      ...expenses,
      goalDeposit: gameState.currentMonthExtraExpenses.goalDeposits,
      petCareExtra: gameState.currentMonthExtraExpenses.petCare,
    };
    
    setMonthlyExpenses(expensesWithExtras);
    setExtraEarnings(earnings);
    setCurrentStep('investment');
  };

  const calculateRemainingAfterExpenses = () => {
    const totalExpenses = Object.values(monthlyExpenses).reduce((sum, amount) => sum + amount, 0);
    return (gameState.balance + extraEarnings) - totalExpenses;
  };

  const handleInvestmentConfirm = () => {
    const investAmount = parseFloat(investmentAmount) || 0;
    let newBalance = calculateRemainingAfterExpenses() - investAmount;
    let newInvestmentBalance = gameState.investmentBalance + investAmount;
    
    newInvestmentBalance *= 1.01;
    const newMonth = gameState.currentMonth + 1;
    
    let parentLoanDeduction = 0;
    let updatedParentLoan = gameState.parentLoan;
    
    if (gameState.parentLoan.amount > 0) {
      parentLoanDeduction = gameState.parentLoan.amount;
      newBalance -= parentLoanDeduction;
      updatedParentLoan = { amount: 0, reason: '' };
    }
    
    if (newMonth <= 12) {
      newBalance += gameState.monthlyIncome;
    }
    
    const newMonthlyExpenses = [...gameState.monthlyExpenses, {
      pet: monthlyExpenses.pet || 0,
      personal: (monthlyExpenses.necessities || 0) + (monthlyExpenses.wants || 0) + (monthlyExpenses.temptation || 0) + (monthlyExpenses.specialAction || 0) + (monthlyExpenses.goalDeposit || 0) + (monthlyExpenses.petCareExtra || 0),
      friends: monthlyExpenses.friends || 0,
      investments: investAmount,
      emergencies: parentLoanDeduction,
    }];

    // Verificar conquistas baseadas no comportamento
    const newAchievements = [...gameState.achievements];
    
    // Primeiro investimento
    if (investAmount > 0 && !newAchievements.includes('first_investment')) {
      newAchievements.push('first_investment');
    }
    
    // Investidor consistente
    const monthsWithInvestments = newMonthlyExpenses.filter(month => month.investments > 0).length;
    if (monthsWithInvestments >= 3 && !newAchievements.includes('future_planner')) {
      newAchievements.push('future_planner');
    }
    
    // Poupador expert (R$ 100+ total)
    if ((newBalance + newInvestmentBalance) >= 100 && gameState.currentMonth >= 3 && !newAchievements.includes('saver')) {
      newAchievements.push('saver');
    }
    
    // Equilibrio de vida
    const totalPetCare = newMonthlyExpenses.reduce((sum, month) => sum + month.pet, 0) + gameState.currentMonthExtraExpenses.petCare;
    const totalFriends = newMonthlyExpenses.reduce((sum, month) => sum + month.friends, 0);
    if (gameState.petHealth >= 70 && gameState.personalGoal && totalFriends >= 20 && gameState.currentMonth >= 4 && !newAchievements.includes('balanced_life')) {
      newAchievements.push('balanced_life');
    }
    
    // Pet lover
    if (totalPetCare >= 50 && !newAchievements.includes('pet_lover')) {
      newAchievements.push('pet_lover');
    }
    
    // Social butterfly
    if (totalFriends >= 30 && totalFriends <= 100 && !newAchievements.includes('social_butterfly')) {
      newAchievements.push('social_butterfly');
    }
    
    updateGameState({
      currentMonth: newMonth,
      balance: Math.max(0, newBalance),
      investmentBalance: newInvestmentBalance,
      monthlyExpenses: newMonthlyExpenses,
      parentLoan: updatedParentLoan,
      achievements: newAchievements,
    });
    
    setCurrentStep('results');
  };

  const resetForNextMonth = () => {
    setCurrentStep('expenses');
    setActiveTab('expenses');
    setMonthlyExpenses({});
    setExtraEarnings(0);
    setInvestmentAmount('');
  };

  if (gameState.currentMonth > 12) {
    return <GameEnding />;
  }

  const needsVet = gameState.petHealth <= 0;

  if (currentStep === 'expenses') {
    // Eventos especiais por capítulo
    if (showChapterEvent) {
      return (
        <ChapterSpecialEvent 
          currentMonth={gameState.currentMonth}
          balance={gameState.balance + extraEarnings}
          petCost={petCost}
          onEventComplete={handleChapterEventComplete}
        />
      );
    }

    if (showShoppingGame) {
      return (
        <ShoppingMiniGame 
          onComplete={handleShoppingGameComplete}
        />
      );
    }

    if (needsVet && activeTab !== 'pet') {
      setActiveTab('pet');
    }

    const tabs = [
      { id: 'expenses', name: 'Gastos', emoji: '💰', fullName: 'Gastos do Mês' },
      { id: 'pet', name: needsVet ? 'VET!' : 'Pet', emoji: needsVet ? '🚨' : selectedPet?.emoji || '🐾', fullName: needsVet ? 'VETERINÁRIO!' : 'Cuidar do Pet' },
      { id: 'goal', name: 'Meta', emoji: '🎯', fullName: 'Minha Meta' },
      { id: 'stickers', name: 'Selos', emoji: '🏷️', fullName: 'Coleção de Selos' }
    ];

    return (
      <div className="space-y-4 md:space-y-6">
        {/* Alerta Veterinário */}
        {needsVet && (
          <Card className="bg-red-100 border-4 border-red-500 shadow-lg">
            <CardContent className="p-4 md:p-6">
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">🚨</div>
                <h2 className="text-xl md:text-2xl font-bold text-red-800 mb-2">
                  EMERGÊNCIA VETERINÁRIA!
                </h2>
                <p className="text-base md:text-lg text-red-700">
                  Seu {selectedPet?.name} está muito doente! Você PRECISA levá-lo ao veterinário AGORA!
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Alerta de Empréstimo */}
        {gameState.parentLoan.amount > 0 && (
          <Card className="bg-orange-100 border-4 border-orange-500 shadow-lg">
            <CardContent className="p-4 md:p-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl mb-4">💳</div>
                <h2 className="text-lg md:text-xl font-bold text-orange-800 mb-2">
                  LEMBRETE: Você Deve aos Pais
                </h2>
                <p className="text-sm md:text-lg text-orange-700">
                  Você deve R$ {gameState.parentLoan.amount} aos seus pais por: {gameState.parentLoan.reason}
                </p>
                <p className="text-orange-600 font-bold mt-2 text-sm md:text-base">
                  Este valor será descontado no próximo mês!
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs centralizadas */}
        <Card className="bg-white border-2 border-gray-300 shadow-md">
          <CardContent className="p-2 md:p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  disabled={needsVet && tab.id !== 'pet'}
                  className={`py-3 md:py-4 text-xs md:text-sm font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : needsVet && tab.id === 'pet'
                      ? 'bg-red-600 text-white'
                      : needsVet && tab.id !== 'pet'
                      ? 'bg-gray-300 text-gray-500 opacity-50'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-base md:text-lg">{tab.emoji}</span>
                    <span className="hidden md:inline text-xs">{tab.name}</span>
                    <span className="md:hidden text-xs">{tab.name}</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conteúdo das Tabs */}
        {activeTab === 'expenses' && !needsVet && (
          <MonthlyExpenses
            currentMonth={gameState.currentMonth}
            balance={gameState.balance}
            petCost={petCost}
            onExpensesConfirm={handleExpensesConfirm}
            extraEarnings={extraEarnings}
            acceptedTemptation={monthlyExpenses.temptation ? { cost: monthlyExpenses.temptation } : null}
            acceptedSpecialAction={monthlyExpenses.specialAction ? { cost: monthlyExpenses.specialAction } : null}
          />
        )}

        {activeTab === 'pet' && <PetInteraction />}

        {activeTab === 'goal' && !needsVet && <VisualPiggyBank />}

        {activeTab === 'stickers' && !needsVet && <CollectibleStickers />}
      </div>
    );
  }

  if (currentStep === 'investment') {
    const availableForInvestment = calculateRemainingAfterExpenses();
    
    if (availableForInvestment < 10) {
      return (
        <div className="space-y-4 md:space-y-6">
          <Card className="bg-orange-50 border-2 border-orange-300 shadow-lg">
            <CardHeader className="bg-orange-100 text-gray-800">
              <CardTitle className="text-xl md:text-2xl text-center">
                Atenção! Saldo Baixo
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 space-y-4 md:space-y-6">
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">😅</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                  Ops! Você gastou quase tudo
                </h3>
              </div>

              <div className="bg-white p-3 md:p-4 rounded-lg border border-gray-200">
                <div className="text-center mb-4">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-2">
                    Sobrou apenas R$ {availableForInvestment.toFixed(0)}
                  </div>
                  <p className="text-base md:text-lg text-gray-700">
                    Com tão pouco dinheiro, é melhor não investir agora.
                  </p>
                </div>
                
                <div className="bg-blue-50 p-3 md:p-4 rounded-lg border border-blue-200 mb-4">
                  <h4 className="font-bold text-gray-800 mb-3 text-center text-sm md:text-base">
                    Dicas para o próximo mês:
                  </h4>
                  <ul className="text-gray-700 space-y-2 text-xs md:text-sm">
                    <li>• Pense mais antes de comprar coisas desnecessárias</li>
                    <li>• Tente resistir às tentações</li>
                    <li>• Procure oportunidades de ganhar dinheiro extra</li>
                    <li>• Priorize o que é realmente importante</li>
                  </ul>
                </div>
              </div>

              <Button 
                onClick={handleInvestmentConfirm}
                className="w-full py-4 md:py-6 text-lg md:text-xl font-bold bg-orange-500 hover:bg-orange-600 text-white"
              >
                Entendi! Próximo Mês Vou Me Controlar
              </Button>
            </CardContent>
          </Card>
        </div>
      );
    }
    
    const investmentOptions = [
      { amount: 0, label: 'Não Guardar', emoji: '🛍️', description: 'Deixar tudo na carteira', color: 'bg-gray-50 border-gray-300' },
      { amount: Math.floor(availableForInvestment * 0.3), label: 'Pouco', emoji: '🌱', description: 'Guardar um pouquinho', color: 'bg-green-50 border-green-300' },
      { amount: Math.floor(availableForInvestment * 0.5), label: 'Médio', emoji: '🌿', description: 'Guardar uma parte', color: 'bg-blue-50 border-blue-300' },
      { amount: Math.floor(availableForInvestment * 0.7), label: 'Muito', emoji: '🌳', description: 'Guardar bastante', color: 'bg-purple-50 border-purple-300' },
    ].filter(option => option.amount <= availableForInvestment);
    
    return (
      <div className="space-y-4 md:space-y-6">
        <Card className="bg-white border-2 border-blue-300 shadow-lg">
          <CardHeader className="bg-blue-100 text-gray-800">
            <CardTitle className="text-xl md:text-2xl text-center">
              Vamos Fazer o Dinheiro Crescer
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 space-y-4 md:space-y-6">
            <div className="bg-yellow-50 p-3 md:p-4 rounded-lg border-2 border-yellow-300">
              <h3 className="text-lg md:text-xl font-bold text-center text-gray-800 mb-3">
                Como Funciona?
              </h3>
              <p className="text-sm md:text-lg text-center text-gray-600">
                É como plantar uma semente que cresce sozinha.<br/>
                Você coloca o dinheiro hoje e ele fica maior todo mês.<br/>
                Quanto mais tempo deixar, mais vai crescer.
              </p>
            </div>
            
            <div className="bg-green-50 p-3 md:p-4 rounded-lg border-2 border-green-300 text-center">
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
                Você Tem Disponível:
              </h3>
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                R$ {availableForInvestment.toFixed(0)}
              </div>
              {extraEarnings > 0 && (
                <div className="text-sm text-green-600 font-bold">
                  Incluindo +R$ {extraEarnings} que você ganhou
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg md:text-xl font-bold text-center text-gray-800">
                Quanto Quer Guardar?
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {investmentOptions.map((option) => (
                  <Card
                    key={option.amount}
                    className={`cursor-pointer transition-all duration-300 border-2 hover:scale-105 ${option.color} ${
                      parseInt(investmentAmount) === option.amount 
                        ? 'shadow-xl scale-105 ring-2 ring-blue-400' 
                        : 'hover:shadow-lg'
                    }`}
                    onClick={() => setInvestmentAmount(option.amount.toString())}
                  >
                    <CardContent className="p-3 md:p-4 text-center">
                      <div className="text-3xl md:text-4xl mb-2">{option.emoji}</div>
                      <h4 className="font-bold text-sm md:text-lg text-gray-800 mb-2">
                        {option.label}
                      </h4>
                      <div className="text-lg md:text-2xl font-bold text-green-600 mb-2">
                        R$ {option.amount}
                      </div>
                      <p className="text-xs md:text-sm text-gray-600 mb-2">
                        {option.description}
                      </p>
                      {option.amount > 0 && (
                        <div className="bg-green-600 text-white p-2 rounded text-xs">
                          Em 1 ano: R$ {(option.amount * Math.pow(1.01, 12)).toFixed(0)}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <Button 
                onClick={() => setCurrentStep('expenses')}
                variant="outline"
                className="py-3 md:py-4 text-base md:text-lg border-2 border-gray-400 text-gray-700"
              >
                Voltar
              </Button>
              <Button 
                onClick={handleInvestmentConfirm}
                disabled={!investmentAmount}
                className="py-3 md:py-4 text-base md:text-lg bg-green-600 hover:bg-green-700 text-white"
              >
                Confirmar Escolha
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (currentStep === 'results') {
    return (
      <div className="space-y-4 md:space-y-6">
        <Card className="bg-white border-2 border-green-300 shadow-lg">
          <CardHeader className="bg-green-100 text-gray-800">
            <CardTitle className="text-2xl md:text-3xl text-center">
              Resumo do Capítulo {gameState.currentMonth - 1}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 space-y-4 md:space-y-6">
            <div className="bg-gray-50 p-4 md:p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl md:text-2xl font-bold text-center text-gray-800 mb-4">
                O Que Aconteceu Neste Capítulo
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-3">
                  <h4 className="font-bold text-base md:text-lg text-gray-800">Meus Gastos:</h4>
                  {Object.entries(monthlyExpenses).map(([category, amount]) => {
                    const categoryNames = {
                      pet: 'Bichinho',
                      necessities: 'Importantes',
                      wants: 'Divertidas',
                      friends: 'Amigos',
                      temptation: 'Tentação',
                      specialAction: 'Evento Especial',
                      goalDeposit: 'Meta Pessoal',
                      petCareExtra: 'Cuidados do Pet'
                    };
                    return amount > 0 && (
                      <div key={category} className="flex justify-between items-center bg-white p-2 rounded border">
                        <span className="text-gray-700 text-xs md:text-sm">
                          {categoryNames[category as keyof typeof categoryNames]}
                        </span>
                        <span className="font-bold text-red-600 text-sm md:text-base">R$ {amount.toFixed(0)}</span>
                      </div>
                    );
                  })}
                  {extraEarnings > 0 && (
                    <div className="flex justify-between items-center bg-green-50 p-2 rounded border-2 border-green-300">
                      <span className="text-green-700 text-xs md:text-sm">Ganhei Extra</span>
                      <span className="font-bold text-green-600 text-sm md:text-base">+R$ {extraEarnings.toFixed(0)}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-bold text-base md:text-lg text-gray-800">Situação Final:</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between bg-green-100 text-gray-800 p-2 rounded border border-green-200">
                      <span className="text-xs md:text-sm">Na carteira:</span>
                      <span className="font-bold text-sm md:text-base">R$ {gameState.balance.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between bg-blue-100 text-gray-800 p-2 rounded border border-blue-200">
                      <span className="text-xs md:text-sm">Guardado:</span>
                      <span className="font-bold text-sm md:text-base">R$ {gameState.investmentBalance.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between bg-yellow-100 text-gray-800 p-3 rounded border-2 border-yellow-300 font-bold">
                      <span className="text-sm md:text-base">Total:</span>
                      <span className="text-base md:text-lg">R$ {(gameState.balance + gameState.investmentBalance).toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={resetForNextMonth} 
              className="w-full py-4 md:py-6 text-lg md:text-2xl font-bold bg-green-600 hover:bg-green-700 text-white"
            >
              {gameState.currentMonth > 12 ? 'Finalizar Jornada' : 'Próximo Capítulo'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
