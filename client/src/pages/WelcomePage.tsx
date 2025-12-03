
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGame } from '@/context/GameContext';

export function WelcomePage() {
  const navigate = useNavigate();
  const { updateGameState, resetGame } = useGame();
  const [name, setName] = React.useState('');
  const [age, setAge] = React.useState('');

  const handleStart = () => {
    if (!name || !age || parseInt(age) < 6 || parseInt(age) > 17) {
      return;
    }

    resetGame(); // Reset game state for a new game

    const playerAge = parseInt(age);
    const isChild = playerAge < 14;
    const monthlyIncome = isChild ? 50 : 300;

    updateGameState({
      playerName: name,
      playerAge,
      isChild,
      balance: monthlyIncome,
      monthlyIncome,
      currentMonth: 1, // Ensure game starts at month 1
    });

    navigate('/presentation');
  };

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-md shadow-2xl border-4 border-primary-dark">
        <CardHeader className="text-center bg-primary-cyan rounded-t-lg text-white">
          <CardTitle className="text-3xl font-bold text-primary-dark">
            CooperAção Kids
          </CardTitle>
          <p className="text-primary-dark">Vamos aprender a cuidar do dinheiro de forma divertida!</p>
        </CardHeader>
        <CardContent className="space-y-6 p-8 bg-white">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-lg font-semibold text-primary-dark">
              Qual é o seu nome?
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome aqui..."
              className="text-lg py-3 border-2 border-primary-green focus:border-primary-cyan"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="age" className="text-lg font-semibold text-primary-dark">
              Quantos anos você tem?
            </Label>
            <Input
              id="age"
              type="number"
              min="6"
              max="17"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Sua idade"
              className="text-lg py-3 border-2 border-primary-green focus:border-primary-cyan"
            />
          </div>

          <Button 
            className="w-full py-4 text-lg font-bold bg-primary-green hover:bg-primary-cyan text-white shadow-lg transform hover:scale-105 transition-all" 
            onClick={handleStart}
            disabled={!name || !age || parseInt(age) < 6 || parseInt(age) > 17}
          >
            Começar Aventura!
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
