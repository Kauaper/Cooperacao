import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface TemptingOffer {
  id: string;
  title: string;
  description: string;
  cost: number;
  emoji: string;
  temptation: string;
  consequence: string;
}

interface TemptingOffersProps {
  balance: number;
  currentMonth: number;
  onOfferAccept: (offer: TemptingOffer) => void;
  onOfferReject: () => void;
}

export function TemptingOffers({ balance, currentMonth, onOfferAccept, onOfferReject }: TemptingOffersProps) {
  // Tentações específicas por ciclo (meses 2, 5, 8, 11)
  const offersByMonth: Record<number, TemptingOffer> = {
    2: {
      id: 'super_toy',
      title: 'Brinquedo Incrível',
      description: 'O brinquedo mais legal da loja! Todos os seus amigos têm um!',
      cost: Math.floor(balance * 0.4),
      emoji: '🎮',
      temptation: 'Você será o mais legal da turma!',
      consequence: 'Mas vai sobrar menos dinheiro para outras coisas...'
    },
    5: {
      id: 'candy_fest',
      title: 'Festival de Doces',
      description: 'Uma montanha de doces deliciosos! Chocolates, balas, pirulitos...',
      cost: Math.floor(balance * 0.25),
      emoji: '🍭',
      temptation: 'Será a festa mais doce do mundo!',
      consequence: 'Mas depois você pode ficar sem dinheiro para o lanche...'
    },
    8: {
      id: 'trendy_clothes',
      title: 'Roupa da Moda',
      description: 'A roupa mais estilosa que existe! Igual dos influencers!',
      cost: Math.floor(balance * 0.5),
      emoji: '👕',
      temptation: 'Você vai arrasar no visual!',
      consequence: 'Mas talvez não sobre para outras necessidades...'
    },
    11: {
      id: 'party_expense',
      title: 'Festa de Fim de Ano',
      description: 'Uma festa incrível de fim de ano com todos os amigos! Comida e diversão!',
      cost: Math.floor(balance * 0.35),
      emoji: '🎉',
      temptation: 'Será a festa mais divertida do ano!',
      consequence: 'Mas você pode acabar o ano sem dinheiro guardado...'
    }
  };

  // Para meses que não têm tentação específica, criar uma tentação genérica
  let currentOffer = offersByMonth[currentMonth];
  
  if (!currentOffer) {
    // Criar tentações genéricas para outros meses
    const genericOffers: TemptingOffer[] = [
      {
        id: 'electronics',
        title: 'Gadget Tecnológico',
        description: 'Um acessório tecnológico incrível que todo mundo está querendo!',
        cost: Math.floor(balance * 0.3),
        emoji: '📱',
        temptation: 'Você ficará super moderno!',
        consequence: 'Mas pode não sobrar para coisas importantes...'
      },
      {
        id: 'collectible',
        title: 'Item Colecionável',
        description: 'Um item raro de coleção que você sempre quis!',
        cost: Math.floor(balance * 0.4),
        emoji: '🎲',
        temptation: 'Sua coleção ficará completa!',
        consequence: 'Mas será que vale tanto dinheiro assim?'
      },
      {
        id: 'entertainment',
        title: 'Diversão Premium',
        description: 'Uma experiência de diversão incrível que está em promoção!',
        cost: Math.floor(balance * 0.25),
        emoji: '🎪',
        temptation: 'Você se divertirá como nunca!',
        consequence: 'Mas a diversão passa rápido...'
      }
    ];

    // Escolher tentação baseada no mês
    const offerIndex = currentMonth % genericOffers.length;
    currentOffer = genericOffers[offerIndex];
  }

  const handleAccept = () => {
    onOfferAccept(currentOffer);
  };

  const handleReject = () => {
    onOfferReject();
  };

  return (
    <Card className="bg-white border-2 border-orange-400 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
      <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 text-gray-800">
        <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
          <span className="text-2xl">{currentOffer.emoji}</span>
          <span>OFERTA ESPECIAL</span>
          <span className="text-2xl">{currentOffer.emoji}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {currentOffer.title}
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            {currentOffer.description}
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:bg-orange-50 transition-colors">
          <div className="text-center mb-3">
            <div className="text-3xl font-bold text-orange-600">
              Só R$ {currentOffer.cost}
            </div>
            <div className="text-sm text-gray-600">
              ({((currentOffer.cost / balance) * 100).toFixed(0)}% do seu dinheiro)
            </div>
          </div>
          
          <div className="bg-green-50 p-3 rounded-lg mb-3 border border-green-200 hover:bg-green-100 transition-colors">
            <div className="flex items-center justify-center gap-2">
              <span>✨</span>
              <p className="text-green-800 font-bold text-center">
                {currentOffer.temptation}
              </p>
              <span>✨</span>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 hover:bg-yellow-100 transition-colors">
            <div className="flex items-center justify-center gap-2">
              <span>⚠️</span>
              <p className="text-yellow-800 text-center">
                {currentOffer.consequence}
              </p>
              <span>⚠️</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={handleReject}
            variant="outline"
            className="py-4 text-lg font-bold border-2 border-gray-400 text-gray-600 bg-gray-50 hover:scale-105 transition-all duration-300"
          >
            Pensar Melhor 🤔
          </Button>
          <Button 
            onClick={handleAccept}
            className="py-4 text-lg font-bold bg-orange-600 hover:bg-orange-700 text-white hover:scale-105 transition-all duration-300 transform"
          >
            QUERO AGORA! 🛒
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-red-50 p-3 rounded-lg border border-red-200">
          <span>⏰</span> Esta oferta só aparece uma vez por mês! <span>⏰</span>
        </div>
      </CardContent>
    </Card>
  );
}