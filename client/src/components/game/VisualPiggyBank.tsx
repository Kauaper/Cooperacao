import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useGame } from '@/context/GameContext';

export function VisualPiggyBank() {
  const { gameState, updateGameState } = useGame();
  const [depositAmount, setDepositAmount] = React.useState('');
  const [showAnimation, setShowAnimation] = React.useState(false);
  const [showCreateGoal, setShowCreateGoal] = React.useState(false);
  const [goalName, setGoalName] = React.useState('');
  const [goalAmount, setGoalAmount] = React.useState('');
  const [goalDescription, setGoalDescription] = React.useState('');

  const handleCreateGoal = () => {
    if (!goalName || !goalAmount || parseFloat(goalAmount) <= 0) return;

    updateGameState({
      personalGoal: {
        name: goalName,
        targetAmount: parseFloat(goalAmount),
        currentAmount: 0,
        description: goalDescription,
      }
    });

    setShowCreateGoal(false);
    setGoalName('');
    setGoalAmount('');
    setGoalDescription('');
  };

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0 || amount > gameState.balance || !gameState.personalGoal) return;

    setShowAnimation(true);
    
    setTimeout(() => {
      const newGoalAmount = Math.min(
        gameState.personalGoal!.currentAmount + amount,
        gameState.personalGoal!.targetAmount
      );

      const newGoalDeposits = gameState.currentMonthExtraExpenses.goalDeposits + amount;

      updateGameState({
        balance: gameState.balance - amount,
        personalGoal: {
          ...gameState.personalGoal!,
          currentAmount: newGoalAmount
        },
        currentMonthExtraExpenses: {
          ...gameState.currentMonthExtraExpenses,
          goalDeposits: newGoalDeposits
        }
      });

      setDepositAmount('');
      setShowAnimation(false);
    }, 2000);
  };

  // Se não tem meta, mostrar criação de meta
  if (!gameState.personalGoal && !showCreateGoal) {
    return (
      <Card className="bg-white border-2 border-purple-300 shadow-md">
        <CardHeader className="bg-purple-100 text-gray-800">
          <CardTitle className="text-lg md:text-xl text-center flex items-center justify-center gap-2">
            <span className="text-xl md:text-2xl">🎯</span>
            Minha Meta Pessoal
            <span className="text-xl md:text-2xl">🎯</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 md:p-6">
          <div className="text-center space-y-4">
            <div className="text-4xl md:text-6xl mb-4">💭</div>
            <h3 className="text-lg md:text-xl font-bold text-gray-800">
              O que você quer conquistar?
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Defina uma meta especial para economizar e realizar seus sonhos!
            </p>
            <Button 
              onClick={() => setShowCreateGoal(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 w-full md:w-auto"
            >
              Criar Minha Meta!
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Se está criando meta
  if (showCreateGoal) {
    const suggestedGoals = [
      { name: 'Bicicleta Nova', amount: 200, emoji: '🚲' },
      { name: 'Videogame', amount: 300, emoji: '🎮' },
      { name: 'Tablet', amount: 400, emoji: '📱' },
      { name: 'Roupas Legais', amount: 150, emoji: '👕' },
      { name: 'Kit de Arte', amount: 80, emoji: '🎨' },
    ];

    return (
      <Card className="bg-white border-2 border-purple-300 shadow-md">
        <CardHeader className="bg-purple-100 text-gray-800">
          <CardTitle className="text-lg md:text-xl text-center">
            ✨ Criar Minha Meta
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 md:p-6 space-y-4">
          <div className="space-y-4">
            <div>
              <label className="text-gray-800 font-bold text-sm md:text-base">O que você quer?</label>
              <Input
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="Ex: Bicicleta nova"
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-gray-800 font-bold text-sm md:text-base">Quanto custa?</label>
              <Input
                type="number"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                placeholder="Ex: 200"
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-gray-800 font-bold text-sm md:text-base">Por que é importante?</label>
              <Input
                value={goalDescription}
                onChange={(e) => setGoalDescription(e.target.value)}
                placeholder="Ex: Para passear com os amigos"
                className="mt-2"
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-bold text-gray-800 mb-3 text-sm md:text-base">Sugestões populares:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {suggestedGoals.map((goal) => (
                <button
                  key={goal.name}
                  onClick={() => {
                    setGoalName(goal.name);
                    setGoalAmount(goal.amount.toString());
                  }}
                  className="text-left border-2 border-purple-300 bg-purple-50 p-3 rounded-lg text-xs md:text-sm font-medium text-purple-800"
                >
                  <span className="mr-2">{goal.emoji}</span>
                  {goal.name} - R$ {goal.amount}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowCreateGoal(false)}
              className="border-gray-400"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleCreateGoal}
              disabled={!goalName || !goalAmount}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Criar Meta!
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const progress = (gameState.personalGoal.currentAmount / gameState.personalGoal.targetAmount) * 100;
  const isCompleted = progress >= 100;
  const remaining = gameState.personalGoal.targetAmount - gameState.personalGoal.currentAmount;

  // Calcular quantas moedas mostrar baseado no progresso
  const totalCoins = 20;
  const filledCoins = Math.floor((progress / 100) * totalCoins);

  return (
    <Card className="bg-white border-2 border-purple-300 shadow-md">
      <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 text-gray-800">
        <CardTitle className="text-lg md:text-xl text-center flex items-center justify-center gap-2">
          <span className="text-xl md:text-2xl">🏦</span>
          Cofrinho: {gameState.personalGoal.name}
          <span className="text-xl md:text-2xl">🏦</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 space-y-4">
        {isCompleted ? (
          <div className="text-center space-y-4">
            <div className="text-6xl md:text-8xl">🏆</div>
            <h3 className="text-xl md:text-2xl font-bold text-green-600">
              META CONQUISTADA!
            </h3>
            <p className="text-base md:text-lg text-gray-800">
              Parabéns! Você juntou R$ {gameState.personalGoal.targetAmount} para {gameState.personalGoal.name}!
            </p>
            <div className="bg-green-50 p-3 md:p-4 rounded-lg border-2 border-green-300">
              <p className="text-green-800 font-bold text-sm md:text-base">
                🎉 Agora você pode realizar seu sonho! 🎉
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Cofrinho Visual */}
            <div className="text-center space-y-3">
              <div className="relative">
                <div className="text-6xl md:text-8xl mb-4">🐷</div>
                {showAnimation && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="text-2xl md:text-3xl">💰</div>
                  </div>
                )}
              </div>
              
              <div className="bg-purple-50 p-3 md:p-4 rounded-lg border-2 border-purple-300">
                <div className="text-sm text-purple-700 mb-1">💰 Dinheiro no Cofrinho:</div>
                <div className={`text-2xl md:text-4xl font-bold text-purple-600 transition-all duration-1000 ${
                  showAnimation ? 'scale-125 text-green-500' : ''
                }`}>
                  R$ {gameState.personalGoal.currentAmount.toFixed(0)}
                </div>
                <div className="text-xs md:text-sm text-purple-600">
                  de R$ {gameState.personalGoal.targetAmount} ({progress.toFixed(0)}%)
                </div>
              </div>

              <Progress value={progress} className="h-4 md:h-6 bg-gray-200" />
              
              {/* Visualização com Moedas */}
              <div className="bg-gray-50 p-3 md:p-4 rounded-lg border border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3 text-sm md:text-base">
                  🪙 Moedas no Cofrinho:
                </h4>
                <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
                  {Array.from({ length: totalCoins }, (_, index) => (
                    <div
                      key={index}
                      className={`text-lg md:text-xl transition-all duration-300 ${
                        index < filledCoins 
                          ? 'scale-110' 
                          : 'opacity-30 grayscale'
                      }`}
                    >
                      🪙
                    </div>
                  ))}
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2">
                  {filledCoins} de {totalCoins} moedas coletadas!
                </p>
              </div>

              <div className="bg-blue-50 p-3 md:p-4 rounded-lg border-2 border-blue-300">
                <p className="text-blue-800 font-bold text-center text-sm md:text-base">
                  ✨ Faltam apenas R$ {remaining.toFixed(0)} para seu sonho! ✨
                </p>
              </div>
            </div>

            {/* Depositar Dinheiro */}
            <div className="bg-yellow-50 p-3 md:p-4 rounded-lg border-2 border-yellow-300">
              <h4 className="font-bold text-gray-800 mb-3 text-center text-sm md:text-base">
                🎯 Depositar no Cofrinho
              </h4>
              <div className="space-y-3">
                <div className="flex flex-col md:flex-row gap-2">
                  <Input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="Quanto quer guardar?"
                    max={gameState.balance}
                    className="text-base md:text-sm"
                  />
                  <Button
                    onClick={handleDeposit}
                    disabled={!depositAmount || parseFloat(depositAmount) > gameState.balance || showAnimation}
                    className="bg-purple-600 hover:bg-purple-700 text-white w-full md:w-auto"
                  >
                    {showAnimation ? 'Guardando... 💰' : 'Depositar! 🏦'}
                  </Button>
                </div>
                <p className="text-xs md:text-sm text-gray-600 text-center">
                  Você tem R$ {gameState.balance.toFixed(0)} disponível
                </p>
              </div>
            </div>

            {/* Dicas Visuais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
              <div className="bg-green-100 p-3 rounded-lg border border-green-300">
                <div className="text-2xl md:text-3xl mb-1">🌱</div>
                <div className="text-xs md:text-sm font-bold text-green-800">Plantar</div>
                <div className="text-xs text-green-700">Guardar dinheiro</div>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg border border-yellow-300">
                <div className="text-2xl md:text-3xl mb-1">🌿</div>
                <div className="text-xs md:text-sm font-bold text-yellow-800">Crescer</div>
                <div className="text-xs text-yellow-700">Ter paciência</div>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg border border-orange-300">
                <div className="text-2xl md:text-3xl mb-1">🌳</div>
                <div className="text-xs md:text-sm font-bold text-orange-800">Colher</div>
                <div className="text-xs text-orange-700">Realizar sonho</div>
              </div>
            </div>
          </>
        )}

        {showAnimation && (
          <div className="text-center bg-green-50 p-3 md:p-4 rounded-lg border-2 border-green-300">
            <div className="text-3xl md:text-4xl mb-2">✨</div>
            <p className="text-green-800 font-bold text-sm md:text-base">
              Seu dinheiro está sendo guardado com carinho no cofrinho!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}