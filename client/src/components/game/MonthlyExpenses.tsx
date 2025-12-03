import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExtraTaskOpportunity } from '@/components/game/ExtraTaskOpportunity';
import { useGame } from '@/context/GameContext';

interface MonthlyExpensesProps {
  currentMonth: number;
  balance: number;
  petCost: number;
  extraEarnings?: number;
  acceptedTemptation?: { cost: number } | null;
  acceptedSpecialAction?: { cost: number } | null;
  onExpensesConfirm: (expenses: Record<string, number>, extraEarnings?: number) => void;
}

export function MonthlyExpenses({ 
  currentMonth, 
  balance, 
  petCost, 
  extraEarnings = 0, 
  acceptedTemptation = null,
  acceptedSpecialAction = null,
  onExpensesConfirm 
}: MonthlyExpensesProps) {
  const { gameState } = useGame();
  const [expenses, setExpenses] = React.useState<Record<string, number>>({ pet: petCost });
  const [showExtraTask, setShowExtraTask] = React.useState(false);
  const [currentExtraEarnings, setCurrentExtraEarnings] = React.useState(extraEarnings);

  // Pegar custo real do pet
  const pets = {
    dog: { name: 'Cachorrinho', emoji: '🐶', cost: 15 },
    cat: { name: 'Gatinho', emoji: '🐱', cost: 12 },
    hamster: { name: 'Hamster', emoji: '🐹', cost: 8 },
    fish: { name: 'Peixinho', emoji: '🐠', cost: 5 },
    bird: { name: 'Passarinho', emoji: '🐦', cost: 10 },
    turtle: { name: 'Tartaruga', emoji: '🐢', cost: 7 },
  };

  const selectedPet = pets[gameState.selectedPet as keyof typeof pets];
  const realPetCost = selectedPet?.cost || 15;

  React.useEffect(() => {
    // Atualizar custo do pet para o valor real
    const newExpenses = { ...expenses, pet: realPetCost };
    
    // Adicionar tentação aceita
    if (acceptedTemptation) {
      newExpenses.temptation = acceptedTemptation.cost;
    }
    
    // Adicionar ação especial aceita
    if (acceptedSpecialAction) {
      newExpenses.specialAction = acceptedSpecialAction.cost;
    }
    
    setExpenses(newExpenses);
  }, [realPetCost, acceptedTemptation, acceptedSpecialAction]);

  // Atualizar earnings extras quando mudarem
  React.useEffect(() => {
    setCurrentExtraEarnings(extraEarnings);
  }, [extraEarnings]);

  const simpleCategories = [
    {
      id: 'necessities',
      name: 'Coisas Importantes',
      emoji: '📚',
      description: 'Material escolar, roupas, transporte',
      maxAmount: Math.floor((balance + currentExtraEarnings) * 0.4),
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: 'wants',
      name: 'Coisas Divertidas',
      emoji: '🎮',
      description: 'Jogos, doces, brinquedos legais',
      maxAmount: Math.floor((balance + currentExtraEarnings) * 0.3),
      color: 'bg-green-50 border-green-200'
    },
    {
      id: 'friends',
      name: 'Diversão com Amigos',
      emoji: '👫',
      description: 'Cinema, presentes, lanches juntos',
      maxAmount: Math.floor((balance + currentExtraEarnings) * 0.2),
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  const handleCategoryChange = (categoryId: string, amount: number) => {
    setExpenses(prev => ({
      ...prev,
      [categoryId]: amount
    }));
  };

  const getTotalSpent = () => {
    const regularExpenses = Object.values(expenses).reduce((sum, amount) => sum + amount, 0);
    const extraExpenses = gameState.currentMonthExtraExpenses.goalDeposits + gameState.currentMonthExtraExpenses.petCare;
    return regularExpenses + extraExpenses;
  };

  const totalAvailable = balance + currentExtraEarnings;
  const totalSpent = getTotalSpent();
  const remainingBalance = totalAvailable - totalSpent;

  const handleExtraTaskAccept = (task: any) => {
    setCurrentExtraEarnings(prev => prev + task.earning);
    setShowExtraTask(false);
  };

  const handleExtraTaskReject = () => {
    setShowExtraTask(false);
  };

  const handleConfirm = () => {
    // Se gastou demais e ainda não viu oferta de tarefa extra
    if (remainingBalance < 0 && !showExtraTask) {
      setShowExtraTask(true);
      return;
    }
    
    // Se ainda estiver negativo após ver a tarefa extra, não permitir continuar
    if (remainingBalance < 0) {
      return;
    }
    
    onExpensesConfirm(expenses, currentExtraEarnings);
  };

  // Se mostrando tarefa extra
  if (showExtraTask) {
    return (
      <ExtraTaskOpportunity
        currentMonth={currentMonth}
        deficit={Math.abs(remainingBalance)}
        onTaskAccept={handleExtraTaskAccept}
        onTaskReject={handleExtraTaskReject}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Saldo Disponível */}
      <Card className="bg-white border-2 border-gray-300 shadow-md">
        <CardHeader className="bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800">
          <CardTitle className="text-2xl text-center flex items-center justify-center gap-2">
            <span>💰</span>
            Meu Dinheiro do Mês {currentMonth}
            <span>💰</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border-2 border-yellow-300">
              <div className="text-sm text-gray-600">Tenho para gastar:</div>
              <div className="text-4xl font-bold text-gray-800">
                R$ {totalAvailable.toFixed(0)}
              </div>
              {currentExtraEarnings > 0 && (
                <div className="text-sm text-green-600 font-bold">
                  +R$ {currentExtraEarnings} extras ✨
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-50 p-3 rounded-lg border border-red-300">
                <div className="text-xs text-red-700">Gastei:</div>
                <div className="text-xl font-bold text-red-700">
                  R$ {totalSpent.toFixed(0)}
                </div>
              </div>
              <div className={`p-3 rounded-lg border ${remainingBalance >= 0 ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                <div className={`text-xs ${remainingBalance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                  Sobra:
                </div>
                <div className={`text-xl font-bold ${remainingBalance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                  R$ {remainingBalance.toFixed(0)}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pet (Obrigatório) */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-400 shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-4xl">{selectedPet?.emoji}</span>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Meu {selectedPet?.name}</h3>
                <p className="text-gray-600">Precisa comer e brincar todo mês</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">❤️</span>
                    <span className="text-sm font-bold">{gameState.petHealth.toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">😊</span>
                    <span className="text-sm font-bold">{gameState.petHappiness.toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white px-4 py-2 rounded-lg border-2 border-gray-300">
                <div className="text-2xl font-bold text-purple-600">
                  R$ {realPetCost}
                </div>
                <div className="text-sm text-red-600 font-bold">OBRIGATÓRIO</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categorias */}
      <div className="space-y-4">
        {simpleCategories.map((category) => {
          const currentAmount = expenses[category.id] || 0;
          // Considerar gastos obrigatórios e tentações/ações especiais no cálculo do máximo
          const alreadyCommitted = realPetCost + (expenses.temptation || 0) + (expenses.specialAction || 0);
          const maxSliderValue = Math.max(0, Math.min(category.maxAmount, totalAvailable - alreadyCommitted));
          
          return (
            <Card key={category.id} className={`${category.color} border-2 shadow-md`}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl">{category.emoji}</span>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {category.name}
                        </h3>
                        <p className="text-gray-600">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg text-center border-2 border-gray-300">
                      <div className="text-2xl font-bold text-gray-800">
                        R$ {currentAmount}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Quanto gastar:</span>
                      <span className="text-gray-700 font-bold">
                        Máximo R$ {maxSliderValue}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-2">
                      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((percentage) => {
                        const amount = Math.floor(maxSliderValue * percentage);
                        const isSelected = currentAmount === amount;
                        
                        return (
                          <Button
                            key={percentage}
                            onClick={() => handleCategoryChange(category.id, amount)}
                            className={`py-2 px-1 text-sm font-bold transition-all duration-300 ${
                              isSelected 
                                ? 'bg-gray-800 text-white shadow-xl scale-110' 
                                : 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 hover:shadow-lg'
                            }`}
                          >
                            {percentage === 0 ? 'R$ 0' : `R$ ${amount}`}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Gastos Extras já Feitos */}
      {(gameState.currentMonthExtraExpenses.goalDeposits > 0 || gameState.currentMonthExtraExpenses.petCare > 0) && (
        <Card className="bg-blue-50 border-2 border-blue-300 shadow-md">
          <CardHeader className="bg-gradient-to-r from-blue-100 to-cyan-100 text-gray-800">
            <CardTitle className="text-lg text-center flex items-center justify-center gap-2">
              <span>💰</span>
              Gastos Extras Já Feitos Este Mês
              <span>💰</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {gameState.currentMonthExtraExpenses.goalDeposits > 0 && (
              <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Depósitos na Meta</h4>
                    <p className="text-sm text-gray-600">Investimento no seu sonho!</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">
                    R$ {gameState.currentMonthExtraExpenses.goalDeposits}
                  </div>
                </div>
              </div>
            )}
            
            {gameState.currentMonthExtraExpenses.petCare > 0 && (
              <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🐾</span>
                  <div>
                    <h4 className="font-bold text-gray-800">Cuidados do Pet</h4>
                    <p className="text-sm text-gray-600">Carinho extra para seu bichinho!</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-pink-600">
                    R$ {gameState.currentMonthExtraExpenses.petCare}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tentação Aceita */}
      {expenses.temptation && (
        <Card className="bg-orange-50 border-2 border-orange-300 shadow-md">
          <CardContent className="p-6">
            <div className="text-center space-y-3">
              <div className="text-4xl">😅</div>
              <h3 className="text-xl font-bold text-orange-800">
                Ops! Você Caiu na Tentação
              </h3>
              <p className="text-orange-700">
                Você não resistiu à oferta especial e gastou R$ {expenses.temptation}!
              </p>
              <div className="bg-orange-100 p-3 rounded-lg border border-orange-300">
                <p className="text-orange-800 font-bold">
                  💡 Lição: Às vezes é difícil resistir, mas pensar duas vezes ajuda a poupar!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ação Especial Aceita */}
      {expenses.specialAction && (
        <Card className="bg-purple-50 border-2 border-purple-300 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-4xl">✨</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Ação Especial Aceita</h3>
                  <p className="text-gray-600">Você decidiu fazer algo especial!</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white px-4 py-2 rounded-lg border-2 border-purple-300">
                  <div className="text-2xl font-bold text-purple-600">
                    R$ {expenses.specialAction}
                  </div>
                  <div className="text-sm text-purple-600 font-bold">DECIDIDO</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Botão de confirmação */}
      <Card className={`border-2 shadow-md ${
        remainingBalance >= 0 ? 'bg-green-50 border-green-300' : 'bg-orange-50 border-orange-300'
      }`}>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3 className={`text-xl font-bold ${
              remainingBalance >= 0 ? 'text-green-800' : 'text-orange-800'
            }`}>
              {remainingBalance >= 0 ? '✅ Planejamento do Mês' : '💪 Posso Ganhar Dinheiro Extra!'}
            </h3>
            
            {remainingBalance < 0 && (
              <div className="bg-orange-100 p-4 rounded-lg border-2 border-orange-300">
                <p className="text-orange-700 font-bold">
                  Você está gastando R$ {Math.abs(remainingBalance)} a mais do que tem!
                </p>
                <p className="text-orange-600">
                  Mas não se preocupe, talvez você possa fazer uma tarefa extra para ganhar mais dinheiro!
                </p>
              </div>
            )}
            
            <Button
              onClick={handleConfirm}
              className={`py-4 px-8 text-xl font-bold transition-all duration-300 ${
                remainingBalance >= 0
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              }`}
            >
              {remainingBalance >= 0 ? 'Confirmar Gastos do Mês!' : 'Ver Se Posso Ganhar Dinheiro Extra!'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}