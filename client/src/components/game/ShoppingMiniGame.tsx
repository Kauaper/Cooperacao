import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

interface Product {
  id: string;
  name: string;
  emoji: string;
  stores: {
    name: string;
    price: number;
    quality: 'baixa' | 'média' | 'alta';
    distance: string;
  }[];
}

interface ShoppingMiniGameProps {
  onComplete: (savings: number, lesson: string) => void;
}

export function ShoppingMiniGame({ onComplete }: ShoppingMiniGameProps) {
  const { gameState } = useGame();
  const [selectedStore, setSelectedStore] = React.useState<string>('');
  const [showResult, setShowResult] = React.useState(false);

  const products: Product[] = [
    {
      id: 'school_supplies',
      name: 'Kit Escolar',
      emoji: '📚',
      stores: [
        { name: 'Loja Cara', price: 45, quality: 'alta', distance: 'Perto' },
        { name: 'Loja Média', price: 30, quality: 'média', distance: 'Médio' },
        { name: 'Loja Barata', price: 18, quality: 'baixa', distance: 'Longe' },
        { name: 'Promoção', price: 25, quality: 'alta', distance: 'Perto' }
      ]
    },
    {
      id: 'pet_food',
      name: 'Ração do Pet',
      emoji: '🍖',
      stores: [
        { name: 'Pet Shop Premium', price: 35, quality: 'alta', distance: 'Médio' },
        { name: 'Supermercado', price: 22, quality: 'média', distance: 'Perto' },
        { name: 'Atacado', price: 15, quality: 'baixa', distance: 'Longe' },
        { name: 'Oferta Online', price: 20, quality: 'alta', distance: 'Entrega' }
      ]
    },
    {
      id: 'birthday_gift',
      name: 'Presente de Aniversário',
      emoji: '🎁',
      stores: [
        { name: 'Loja de Brinquedos', price: 50, quality: 'alta', distance: 'Perto' },
        { name: 'Loja Popular', price: 30, quality: 'média', distance: 'Médio' },
        { name: 'Bazar', price: 15, quality: 'baixa', distance: 'Longe' },
        { name: 'Feira de Usados', price: 12, quality: 'média', distance: 'Longe' }
      ]
    }
  ];

  // Escolher produto baseado no mês
  const currentProduct = products[gameState.currentMonth % products.length];
  const bestValue = currentProduct.stores.find(store => 
    store.quality === 'alta' && store.price <= Math.min(...currentProduct.stores.map(s => s.price)) + 10
  ) || currentProduct.stores.reduce((best, current) => 
    (current.price / (current.quality === 'alta' ? 3 : current.quality === 'média' ? 2 : 1)) < 
    (best.price / (best.quality === 'alta' ? 3 : best.quality === 'média' ? 2 : 1)) ? current : best
  );

  const handleStoreSelect = (storeName: string) => {
    setSelectedStore(storeName);
  };

  const handleConfirm = () => {
    const selectedStoreData = currentProduct.stores.find(s => s.name === selectedStore);
    if (!selectedStoreData) return;

    setShowResult(true);

    const savings = Math.max(0, bestValue.price - selectedStoreData.price);
    const isGoodChoice = selectedStoreData === bestValue || 
                        (selectedStoreData.quality === 'alta' && selectedStoreData.price <= bestValue.price + 5);

    const lesson = isGoodChoice 
      ? 'Excelente escolha! Você encontrou a melhor relação custo-benefício!'
      : savings > 0 
      ? 'Boa economia! Às vezes vale a pena pagar um pouco mais pela qualidade.'
      : 'Aprendizado importante: sempre compare preços e qualidade antes de comprar!';

    setTimeout(() => {
      onComplete(savings, lesson);
    }, 3000);
  };

  const selectedStoreData = currentProduct.stores.find(s => s.name === selectedStore);

  if (showResult && selectedStoreData) {
    const savings = Math.max(0, bestValue.price - selectedStoreData.price);
    const isGoodChoice = selectedStoreData === bestValue;

    return (
      <Card className="bg-white border-4 border-blue-500 shadow-2xl">
        <CardHeader className="text-center bg-blue-100">
          <div className="text-6xl mb-4">🎉</div>
          <CardTitle className="text-xl md:text-2xl font-bold text-gray-800">
            Resultado da Sua Compra!
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 md:p-6 space-y-4">
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">
              Você comprou na {selectedStoreData.name}
            </h3>
            <div className="text-3xl md:text-4xl mb-3">{currentProduct.emoji}</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-300">
              <div className="text-center">
                <div className="text-sm font-bold text-blue-800">💰 Preço</div>
                <div className="text-lg font-bold text-blue-700">R$ {selectedStoreData.price}</div>
              </div>
            </div>
            
            <div className={`p-3 rounded-lg border-2 ${
              selectedStoreData.quality === 'alta' ? 'bg-green-50 border-green-300' :
              selectedStoreData.quality === 'média' ? 'bg-yellow-50 border-yellow-300' :
              'bg-red-50 border-red-300'
            }`}>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-800">⭐ Qualidade</div>
                <div className="text-lg font-bold capitalize">
                  {selectedStoreData.quality}
                </div>
              </div>
            </div>
            
            <div className={`p-3 rounded-lg border-2 ${
              savings > 0 ? 'bg-green-50 border-green-300' : 'bg-orange-50 border-orange-300'
            }`}>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-800">💡 Economia</div>
                <div className={`text-lg font-bold ${savings > 0 ? 'text-green-700' : 'text-orange-700'}`}>
                  {savings > 0 ? `+R$ ${savings}` : 'R$ 0'}
                </div>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg border-2 ${
            isGoodChoice ? 'bg-green-50 border-green-300' : 'bg-blue-50 border-blue-300'
          }`}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl mb-2">
                {isGoodChoice ? '🏆' : '📚'}
              </div>
              <h4 className="font-bold text-gray-800 mb-2">
                {isGoodChoice ? 'COMPRA INTELIGENTE!' : 'LIÇÃO APRENDIDA!'}
              </h4>
              <p className="text-gray-700 font-semibold text-sm md:text-base">
                {savings > 0 
                  ? `Parabéns! Você economizou R$ ${savings} comparando preços!`
                  : 'Lembre-se: sempre vale a pena pesquisar antes de comprar!'
                }
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-2">⏳</div>
            <p className="text-gray-600 text-sm md:text-base">
              Processando sua compra...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white border-4 border-purple-500 shadow-2xl">
      <CardHeader className="text-center bg-purple-100">
        <div className="text-4xl md:text-6xl mb-4">🛒</div>
        <CardTitle className="text-xl md:text-2xl font-bold text-gray-800">
          MINI-JOGO: COMPRA INTELIGENTE!
        </CardTitle>
        <p className="text-sm md:text-base text-purple-700">
          Compare preços e escolha a melhor opção!
        </p>
      </CardHeader>
      <CardContent className="p-4 md:p-6 space-y-4">
        <div className="text-center space-y-3">
          <div className="text-4xl md:text-6xl">{currentProduct.emoji}</div>
          <h3 className="text-lg md:text-2xl font-bold text-gray-800">
            Você precisa comprar: {currentProduct.name}
          </h3>
          <p className="text-sm md:text-base text-gray-700">
            Onde você vai comprar? Compare as opções:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentProduct.stores.map((store) => (
            <button
              key={store.name}
              onClick={() => handleStoreSelect(store.name)}
              className={`p-3 md:p-4 rounded-lg border-2 text-left transition-all ${
                selectedStore === store.name
                  ? 'border-purple-500 bg-purple-100 shadow-lg scale-105'
                  : 'border-gray-300 bg-white hover:border-purple-300 hover:bg-purple-50'
              }`}
            >
              <div className="flex flex-col space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-gray-800 text-sm md:text-base">{store.name}</h4>
                  <span className="font-bold text-purple-600 text-lg md:text-xl">
                    R$ {store.price}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs md:text-sm">
                  <div className={`px-2 py-1 rounded text-center font-bold ${
                    store.quality === 'alta' ? 'bg-green-100 text-green-800' :
                    store.quality === 'média' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    ⭐ {store.quality}
                  </div>
                  <div className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-center font-bold">
                    📍 {store.distance}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-yellow-50 p-3 md:p-4 rounded-lg border-2 border-yellow-300">
          <h4 className="font-bold text-yellow-800 text-center mb-2 text-sm md:text-base">
            🤔 Dicas para Escolher:
          </h4>
          <ul className="text-yellow-700 text-xs md:text-sm space-y-1">
            <li>• Preço mais baixo nem sempre é melhor</li>
            <li>• Qualidade alta dura mais tempo</li>
            <li>• Distância pode custar tempo e dinheiro</li>
            <li>• Promoções podem ser ótimas oportunidades!</li>
          </ul>
        </div>

        <div className="text-center">
          <Button
            onClick={handleConfirm}
            disabled={!selectedStore}
            className="py-3 md:py-4 px-6 md:px-8 text-lg md:text-xl font-bold bg-purple-600 hover:bg-purple-700 text-white w-full md:w-auto"
          >
            Confirmar Compra! 🛍️
          </Button>
        </div>

        <div className="text-center text-xs md:text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-300">
          <span>💡</span> Comparar preços é o primeiro passo para ser um comprador inteligente! <span>💡</span>
        </div>
      </CardContent>
    </Card>
  );
}