import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SpecialAction {
  id: string;
  title: string;
  description: string;
  cost: number;
  emoji: string;
  consequence: string;
  isRequired?: boolean;
  deadline?: string;
}

interface SpecialActionsProps {
  balance: number;
  currentMonth: number;
  onActionAccept: (action: SpecialAction) => void;
  onActionReject: () => void;
}

export function SpecialActions({ balance, currentMonth, onActionAccept, onActionReject }: SpecialActionsProps) {
  // Ações específicas por ciclo (meses 3, 6, 9, 12)
  const actionsByMonth: Record<number, SpecialAction> = {
    3: {
      id: 'friend_birthday',
      title: 'Aniversário do Melhor Amigo',
      description: 'É aniversário do seu melhor amigo e você quer dar um presente especial!',
      cost: 25,
      emoji: '🎁',
      consequence: 'Se não der presente, seu amigo pode ficar chateado...',
      deadline: 'Só hoje'
    },
    6: {
      id: 'school_uniform',
      title: 'Uniforme Escolar Obrigatório',
      description: 'A escola exige um novo uniforme e você PRECISA comprar!',
      cost: 40,
      emoji: '👔',
      consequence: 'Se não comprar, você não pode ir à escola!',
      isRequired: true,
      deadline: 'URGENTE'
    },
    9: {
      id: 'school_trip',
      title: 'Excursão da Escola',
      description: 'A escola organizou uma viagem incrível e todos os seus amigos vão!',
      cost: 35,
      emoji: '🚌',
      consequence: 'Se não for, vai ficar sozinho na escola...',
      deadline: 'Próxima semana'
    },
    12: {
      id: 'charity_donation',
      title: 'Doação para Caridade',
      description: 'A escola está arrecadando dinheiro para famílias necessitadas!',
      cost: 15,
      emoji: '❤️',
      consequence: 'Você pode ajudar muitas pessoas com sua doação!',
      deadline: 'Esta semana'
    }
  };

  // Para meses que não têm ação específica, criar uma ação genérica
  let currentAction = actionsByMonth[currentMonth];
  
  if (!currentAction) {
    // Criar ações genéricas para outros meses baseadas no ciclo
    const genericActions: SpecialAction[] = [
      {
        id: 'help_elderly',
        title: 'Ajudar Pessoa Idosa',
        description: 'Uma pessoa idosa precisa de ajuda para fazer compras!',
        cost: 0,
        emoji: '👵',
        consequence: 'Fazer uma boa ação sempre traz alegria!',
        deadline: 'Agora'
      },
      {
        id: 'buy_medicine',
        title: 'Remédio para Familiar',
        description: 'Um familiar precisa de um remédio e você pode ajudar!',
        cost: 20,
        emoji: '💊',
        consequence: 'Ajudar a família é sempre importante!',
        deadline: 'Hoje'
      },
      {
        id: 'environmental_action',
        title: 'Ação Ambiental',
        description: 'Há uma campanha de limpeza no bairro e você pode participar!',
        cost: 5,
        emoji: '🌱',
        consequence: 'Cuidar do planeta é responsabilidade de todos!',
        deadline: 'Este fim de semana'
      }
    ];

    // Escolher ação baseada no mês
    const actionIndex = currentMonth % genericActions.length;
    currentAction = genericActions[actionIndex];
  }

  const canAfford = balance >= currentAction.cost;

  const handleAccept = () => {
    onActionAccept(currentAction);
  };

  const handleReject = () => {
    onActionReject();
  };

  return (
    <Card className={`bg-white border-2 ${currentAction.isRequired ? 'border-red-400' : 'border-orange-400'} shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105`}>
      <CardHeader className={`${currentAction.isRequired ? 'bg-gradient-to-r from-red-100 to-pink-100' : 'bg-gradient-to-r from-orange-100 to-yellow-100'} text-gray-800`}>
        <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
          <span className="text-2xl">{currentAction.emoji}</span>
          <span>{currentAction.isRequired ? 'SITUAÇÃO URGENTE' : 'AÇÃO ESPECIAL'}</span>
          <span className="text-2xl">{currentAction.emoji}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {currentAction.title}
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            {currentAction.description}
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:bg-orange-50 transition-colors">
          <div className="text-center mb-3">
            <div className="text-3xl font-bold text-red-600">
              {currentAction.cost === 0 ? 'GRÁTIS!' : `Custa R$ ${currentAction.cost}`}
            </div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <span>💰</span>
              Você tem R$ {balance.toFixed(0)}
              <span>💰</span>
            </div>
          </div>
          
          <div className={`${currentAction.isRequired ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'} p-3 rounded-lg mb-3 border hover:bg-opacity-80 transition-colors`}>
            <div className="flex items-center justify-center gap-2">
              <span>{currentAction.isRequired ? '⚠️' : '💭'}</span>
              <p className={`${currentAction.isRequired ? 'text-red-800' : 'text-yellow-800'} font-bold text-center`}>
                {currentAction.consequence}
              </p>
              <span>{currentAction.isRequired ? '⚠️' : '💭'}</span>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded-lg border border-gray-300 hover:bg-gray-200 transition-colors">
            <div className="flex items-center justify-center gap-2">
              <span>⏰</span>
              <p className="text-gray-800 text-center font-bold">
                Prazo: {currentAction.deadline}
              </p>
              <span>⏰</span>
            </div>
          </div>
        </div>

        {!canAfford && currentAction.cost > 0 && (
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">😰</span>
              <div>
                <p className="text-red-700 font-bold text-center">
                  Você não tem dinheiro suficiente!
                </p>
                <p className="text-red-600 text-center">
                  Precisa de mais R$ {(currentAction.cost - balance).toFixed(0)}
                </p>
              </div>
              <span className="text-2xl">😰</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={handleReject}
            variant="outline"
            className={`py-4 text-lg font-bold border-2 ${
              currentAction.isRequired 
                ? 'border-red-400 text-red-700 bg-red-50' 
                : 'border-gray-400 text-gray-700 bg-gray-50'
            } hover:scale-105 transition-all duration-300`}
            disabled={currentAction.isRequired && currentAction.cost > 0}
          >
            {currentAction.isRequired ? 'Não Posso 😔' : 'Não Agora 🤔'}
          </Button>
          <Button 
            onClick={handleAccept}
            disabled={!canAfford && currentAction.cost > 0}
            className="py-4 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 hover:scale-105 transition-all duration-300 transform"
          >
            {!canAfford && currentAction.cost > 0 ? 'Sem Dinheiro 😅' : 'FAZER! ✨'}
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-purple-50 p-3 rounded-lg border border-purple-300 hover:bg-purple-100 transition-colors">
          <span>💫</span>
          {currentAction.isRequired 
            ? 'Esta ação é obrigatória e pode ter consequências!'
            : 'Decisões especiais podem afetar suas amizades e felicidade!'
          }
          <span>💫</span>
        </div>
      </CardContent>
    </Card>
  );
}