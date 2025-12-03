import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface EarningOpportunity {
  id: string;
  title: string;
  description: string;
  earning: number;
  emoji: string;
  effort: string;
  lesson: string;
}

interface EarningOpportunitiesProps {
  currentMonth: number;
  onEarningAccept: (opportunity: EarningOpportunity) => void;
  onEarningReject: () => void;
}

export function EarningOpportunities({ currentMonth, onEarningAccept, onEarningReject }: EarningOpportunitiesProps) {
  // Oportunidades específicas por ciclo (meses 1, 4, 7, 10)
  const opportunitiesByMonth: Record<number, EarningOpportunity> = {
    1: {
      id: 'help_neighbor',
      title: 'Ajudar Dona Maria',
      description: 'Dona Maria precisa de ajuda para carregar as compras até em casa!',
      earning: 10,
      emoji: '👵',
      effort: 'Vai ser um pouco cansativo, mas ela ficará muito feliz!',
      lesson: 'Ajudar os outros sempre traz boas recompensas!'
    },
    4: {
      id: 'clean_yard',
      title: 'Limpar o Quintal',
      description: 'Seus pais ofereceram dinheiro para você ajudar a limpar o quintal!',
      earning: 15,
      emoji: '🧹',
      effort: 'Vai sujar as mãos, mas é um trabalho honesto!',
      lesson: 'Trabalhar em casa ajuda toda a família!'
    },
    7: {
      id: 'sell_drawings',
      title: 'Vender Seus Desenhos',
      description: 'Você pode vender seus desenhos incríveis para os amigos!',
      earning: 12,
      emoji: '🎨',
      effort: 'Precisa caprichar bem nos desenhos!',
      lesson: 'Usar seus talentos pode gerar dinheiro!'
    },
    10: {
      id: 'return_wallet',
      title: 'Devolver Carteira Perdida',
      description: 'Você achou uma carteira na rua! O dono quer te dar uma recompensa!',
      earning: 20,
      emoji: '💳',
      effort: 'Fazer a coisa certa às vezes demora, mas vale a pena!',
      lesson: 'Honestidade sempre é recompensada!'
    }
  };

  // Para meses que não têm oportunidade específica, criar uma oportunidade genérica
  let currentOpportunity = opportunitiesByMonth[currentMonth];
  
  if (!currentOpportunity) {
    // Criar oportunidades genéricas para outros meses
    const genericOpportunities: EarningOpportunity[] = [
      {
        id: 'walk_dogs',
        title: 'Passear com Cachorros',
        description: 'Dona Rosa precisa de alguém para passear com seus cachorrinhos!',
        earning: 8,
        emoji: '🐕',
        effort: 'Os cachorros são fofos e obedientes!',
        lesson: 'Cuidar de animais é uma responsabilidade!'
      },
      {
        id: 'help_library',
        title: 'Organizar Biblioteca',
        description: 'A biblioteca da escola precisa de ajuda para organizar os livros!',
        earning: 12,
        emoji: '📚',
        effort: 'É um trabalho calmo e você aprende coisas novas!',
        lesson: 'Ajudar a comunidade sempre vale a pena!'
      },
      {
        id: 'wash_car',
        title: 'Lavar Carros',
        description: 'Seus vizinhos querem lavar os carros e podem te pagar!',
        earning: 18,
        emoji: '🚗',
        effort: 'Vai molhar um pouco, mas é divertido!',
        lesson: 'Trabalho duro sempre é recompensado!'
      }
    ];

    // Escolher oportunidade baseada no mês
    const opportunityIndex = currentMonth % genericOpportunities.length;
    currentOpportunity = genericOpportunities[opportunityIndex];
  }

  const handleAccept = () => {
    onEarningAccept(currentOpportunity);
  };

  const handleReject = () => {
    onEarningReject();
  };

  return (
    <Card className="bg-green-50 border-2 border-green-400 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
      <CardHeader className="bg-gradient-to-r from-green-200 to-emerald-200 text-gray-800">
        <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
          <span className="text-3xl">{currentOpportunity.emoji}</span>
          <span>OPORTUNIDADE ESPECIAL</span>
          <span className="text-3xl">{currentOpportunity.emoji}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {currentOpportunity.title}
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            {currentOpportunity.description}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border-2 border-green-300 hover:border-green-400 transition-colors">
          <div className="text-center mb-3">
            <div className="text-4xl font-bold text-green-600">
              + R$ {currentOpportunity.earning}
            </div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <span>✨</span>
              Dinheiro extra para você
              <span>✨</span>
            </div>
          </div>
          
          <div className="bg-blue-50 p-3 rounded-lg mb-3 border-2 border-blue-300 hover:bg-blue-100 transition-colors">
            <p className="text-blue-800 font-bold text-center">
              {currentOpportunity.effort}
            </p>
          </div>
          
          <div className="bg-yellow-50 p-3 rounded-lg border-2 border-yellow-300 hover:bg-yellow-100 transition-colors">
            <p className="text-yellow-800 font-bold text-center">
              {currentOpportunity.lesson}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={handleReject}
            variant="outline"
            className="py-4 text-lg font-bold border-2 border-gray-400 hover:bg-gray-100 hover:scale-105 transition-all duration-300"
          >
            Agora Não
          </Button>
          <Button 
            onClick={handleAccept}
            className="py-4 text-lg font-bold bg-green-600 hover:bg-green-700 text-white hover:scale-105 transition-all duration-300 transform"
          >
            ACEITO O DESAFIO! 🚀
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-purple-50 p-3 rounded-lg border border-purple-300 hover:bg-purple-100 transition-colors">
          <span>✨</span> Fazer boas ações sempre traz recompensas <span>✨</span>
        </div>
      </CardContent>
    </Card>
  );
}