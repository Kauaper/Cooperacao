import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

export function PresentationPage() {
  const navigate = useNavigate();
  const { gameState } = useGame();
  const [currentStep, setCurrentStep] = React.useState(0);

  const childContent = [
    {
      title: `Oi, ${gameState.playerName}!`,
      content: `Que incrível ter você no CooperAção Kids! Você tem ${gameState.playerAge} anos e está na idade perfeita para começar a aprender sobre dinheiro de uma forma super divertida!`,
      emoji: '😊',
      background: 'bg-primary-green'
    },
    {
      title: 'Sua Mesada Especial',
      content: `Como você ainda é uma criança, seus pais te dão uma mesada de R$ ${gameState.monthlyIncome} por mês. Isso é seu tesouro! Vamos aprender a usar esse dinheiro de forma inteligente e divertida!`,
      emoji: '👨‍👩‍👧‍👦',
      background: 'bg-primary-cyan'
    },
    {
      title: 'Aventura do Aprendizado!',
      content: 'No CooperAção Kids você vai descobrir como poupar, gastar com sabedoria e fazer seu dinheiro crescer como mágica! E o mais legal: vai cuidar de um bichinho virtual super fofo!',
      emoji: '🎮',
      background: 'bg-primary-lime'
    }
  ];

  const teenContent = [
    {
      title: `Fala, ${gameState.playerName}!`,
      content: `Show de bola te conhecer no CooperAção Kids! Você tem ${gameState.playerAge} anos e já está pronto(a) para encarar o mundo financeiro como um verdadeiro jovem empreendedor!`,
      emoji: '😎',
      background: 'bg-primary-cyan'
    },
    {
      title: 'Salário de Jovem Aprendiz',
      content: `Como jovem aprendiz, você ganha R$ ${gameState.monthlyIncome} por mês! Agora você tem uma grana própria e pode aprender a administrar como um chefe!`,
      emoji: '💪',
      background: 'bg-primary-green'
    },
    {
      title: 'Sua Missão Financeira',
      content: 'No CooperAção Kids você vai dominar orçamento, poupança, investimentos e responsabilidades. E ainda vai cuidar de um pet virtual que vai depender das suas decisões financeiras!',
      emoji: '🎯',
      background: 'bg-primary-dark'
    }
  ];

  const content = gameState.isChild ? childContent : teenContent;

  const handleNext = () => {
    if (currentStep < content.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/character-selection');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-lg shadow-2xl border-4 border-primary-dark">
        <CardHeader className={`text-center ${content[currentStep].background} rounded-t-lg`}>
          <div className="text-8xl mb-4">{content[currentStep].emoji}</div>
          <CardTitle className="text-2xl font-bold text-white">
            {content[currentStep].title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-8 bg-white">
          <div className="bg-primary-lime p-4 rounded-lg border-2 border-primary-dark">
            <p className="text-lg text-center text-primary-dark leading-relaxed">
              {content[currentStep].content}
            </p>
          </div>
          
          <div className="flex justify-center">
            <div className="flex space-x-3">
              {content.map((_, index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? 'bg-primary-cyan scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          <Button 
            className="w-full py-4 text-lg font-bold bg-primary-green hover:bg-primary-cyan text-white shadow-lg transform hover:scale-105 transition-all" 
            onClick={handleNext}
          >
            {currentStep < content.length - 1 ? 'Continuar' : 'Escolher Personagem!'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}