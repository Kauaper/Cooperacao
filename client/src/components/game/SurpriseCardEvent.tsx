import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

interface SurpriseEvent {
  id: string;
  title: string;
  description: string;
  emoji: string;
  options: {
    id: string;
    text: string;
    consequence: string;
    moneyChange: number;
    petHealthChange?: number;
    petHappinessChange?: number;
    lesson: string;
  }[];
}

interface SurpriseCardEventProps {
  onEventComplete: (result: any) => void;
}

export function SurpriseCardEvent({ onEventComplete }: SurpriseCardEventProps) {
  const { gameState } = useGame();
  const [selectedOption, setSelectedOption] = React.useState<string>('');
  const [showResult, setShowResult] = React.useState(false);

  const monthlyEvents: SurpriseEvent[] = [
    {
      id: 'friend_help',
      title: 'Amigo Precisa de Ajuda!',
      description: 'Seu melhor amigo esqueceu o dinheiro do lanche em casa e está com muita fome.',
      emoji: '😢',
      options: [
        {
          id: 'share_money',
          text: 'Emprestar R$ 5 para ele',
          consequence: 'Seu amigo ficou muito grato e prometeu devolver!',
          moneyChange: -5,
          petHappinessChange: 10,
          lesson: 'Ajudar amigos fortalece as amizades!'
        },
        {
          id: 'share_snack',
          text: 'Dividir seu lanche com ele',
          consequence: 'Vocês dividiram e foi muito divertido comer juntos!',
          moneyChange: 0,
          petHappinessChange: 5,
          lesson: 'Dividir pode ser mais valioso que emprestar dinheiro!'
        },
        {
          id: 'say_no',
          text: 'Dizer que não pode ajudar',
          consequence: 'Seu amigo ficou triste, mas entendeu sua situação.',
          moneyChange: 0,
          petHappinessChange: -5,
          lesson: 'Às vezes precisamos dizer não, mas podemos ser gentis.'
        }
      ]
    },
    {
      id: 'broken_toy',
      title: 'Brinquedo Quebrou!',
      description: 'Seu brinquedo favorito quebrou bem na hora que você mais queria brincar!',
      emoji: '😭',
      options: [
        {
          id: 'buy_new',
          text: 'Comprar um novo (R$ 25)',
          consequence: 'Você tem um brinquedo novinho, mas gastou bastante!',
          moneyChange: -25,
          petHappinessChange: 5,
          lesson: 'Nem sempre precisamos substituir algo imediatamente.'
        },
        {
          id: 'try_fix',
          text: 'Tentar consertar com ajuda',
          consequence: 'Com criatividade, você conseguiu consertar! Que legal!',
          moneyChange: -2,
          petHappinessChange: 15,
          lesson: 'Criatividade pode economizar muito dinheiro!'
        },
        {
          id: 'wait_save',
          text: 'Esperar e economizar para um melhor',
          consequence: 'Foi difícil esperar, mas você está juntando para algo especial!',
          moneyChange: 0,
          petHappinessChange: -5,
          lesson: 'Esperar por algo melhor às vezes vale mais a pena!'
        }
      ]
    },
    {
      id: 'find_money',
      title: 'Dinheiro Encontrado!',
      description: 'Você encontrou R$ 10 no chão! Mas tem uma pessoa procurando algo por perto...',
      emoji: '💰',
      options: [
        {
          id: 'return_money',
          text: 'Devolver para a pessoa',
          consequence: 'A pessoa ficou muito grata e te deu R$ 15 de recompensa!',
          moneyChange: 15,
          petHappinessChange: 20,
          lesson: 'Honestidade sempre é recompensada!'
        },
        {
          id: 'keep_money',
          text: 'Ficar com o dinheiro',
          consequence: 'Você ficou com R$ 10, mas se sentiu mal por isso...',
          moneyChange: 10,
          petHappinessChange: -10,
          lesson: 'Dinheiro ganho de forma errada não traz felicidade real.'
        },
        {
          id: 'give_charity',
          text: 'Doar para caridade',
          consequence: 'Você doou o dinheiro e se sentiu incrível! Que coração generoso!',
          moneyChange: 0,
          petHappinessChange: 25,
          lesson: 'Generosidade nos faz mais felizes que guardar dinheiro!'
        }
      ]
    }
  ];

  // Escolher evento aleatório baseado no mês
  const currentEvent = monthlyEvents[gameState.currentMonth % monthlyEvents.length];

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleConfirm = () => {
    const option = currentEvent.options.find(opt => opt.id === selectedOption);
    if (!option) return;

    setShowResult(true);
    
    // Aplicar mudanças após 2 segundos
    setTimeout(() => {
      onEventComplete({
        option,
        moneyChange: option.moneyChange,
        petHealthChange: option.petHealthChange || 0,
        petHappinessChange: option.petHappinessChange || 0
      });
    }, 2000);
  };

  const selectedOptionData = currentEvent.options.find(opt => opt.id === selectedOption);

  if (showResult && selectedOptionData) {
    return (
      <Card className="bg-white border-4 border-green-500 shadow-2xl">
        <CardHeader className="text-center bg-green-100">
          <div className="text-6xl mb-4">✨</div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Resultado da Sua Escolha
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              {selectedOptionData.consequence}
            </h3>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 text-center mb-2">📚 Você Aprendeu:</h4>
            <p className="text-blue-700 text-center font-semibold">
              {selectedOptionData.lesson}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {selectedOptionData.moneyChange !== 0 && (
              <div className={`p-3 rounded-lg border-2 text-center ${
                selectedOptionData.moneyChange > 0 
                  ? 'bg-green-50 border-green-300' 
                  : 'bg-red-50 border-red-300'
              }`}>
                <span className={`font-bold ${
                  selectedOptionData.moneyChange > 0 ? 'text-green-700' : 'text-red-700'
                }`}>
                  💰 {selectedOptionData.moneyChange > 0 ? '+' : ''}R$ {selectedOptionData.moneyChange}
                </span>
              </div>
            )}

            {selectedOptionData.petHappinessChange !== 0 && (
              <div className={`p-3 rounded-lg border-2 text-center ${
                selectedOptionData.petHappinessChange > 0 
                  ? 'bg-yellow-50 border-yellow-300' 
                  : 'bg-orange-50 border-orange-300'
              }`}>
                <span className={`font-bold ${
                  selectedOptionData.petHappinessChange > 0 ? 'text-yellow-700' : 'text-orange-700'
                }`}>
                  😊 {selectedOptionData.petHappinessChange > 0 ? '+' : ''}{selectedOptionData.petHappinessChange}% Felicidade do Pet
                </span>
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-gray-600">
              Continuando para o restante do mês...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white border-4 border-purple-500 shadow-2xl">
      <CardHeader className="text-center bg-purple-100">
        <div className="text-6xl mb-4">🎴</div>
        <CardTitle className="text-2xl font-bold text-gray-800">
          CARTA SURPRESA!
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="text-center space-y-4">
          <div className="text-6xl">{currentEvent.emoji}</div>
          <h3 className="text-2xl font-bold text-gray-800">
            {currentEvent.title}
          </h3>
          <p className="text-lg text-gray-700">
            {currentEvent.description}
          </p>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-300">
          <h4 className="font-bold text-yellow-800 text-center mb-3">
            🤔 O que você faria?
          </h4>
          
          <div className="space-y-3">
            {currentEvent.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionSelect(option.id)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  selectedOption === option.id
                    ? 'border-purple-500 bg-purple-100 shadow-lg scale-105'
                    : 'border-gray-300 bg-white hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="font-bold text-gray-800 mb-1">
                  {option.text}
                </div>
                <div className="text-sm text-gray-600">
                  {option.moneyChange !== 0 && (
                    <span className={option.moneyChange > 0 ? 'text-green-600' : 'text-red-600'}>
                      💰 {option.moneyChange > 0 ? '+' : ''}R$ {option.moneyChange}
                    </span>
                  )}
                  {option.petHappinessChange && (
                    <span className={`ml-2 ${option.petHappinessChange > 0 ? 'text-yellow-600' : 'text-orange-600'}`}>
                      😊 {option.petHappinessChange > 0 ? '+' : ''}{option.petHappinessChange}%
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={handleConfirm}
            disabled={!selectedOption}
            className="py-4 px-8 text-xl font-bold bg-purple-600 hover:bg-purple-700 text-white"
          >
            Confirmar Escolha! ✨
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-300">
          <span>💡</span> Cada escolha ensina algo importante sobre a vida! <span>💡</span>
        </div>
      </CardContent>
    </Card>
  );
}