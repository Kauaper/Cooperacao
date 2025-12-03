import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGame } from '@/context/GameContext';

interface Sticker {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category: 'bronze' | 'silver' | 'gold' | 'special';
  requirement: string;
}

export function CollectibleStickers() {
  const { gameState } = useGame();
  const [newSticker, setNewSticker] = React.useState<string>('');

  const allStickers: Sticker[] = [
    { id: 'first_investment', name: 'Primeira Semente', emoji: '🌱', description: 'Plantou sua primeira semente financeira!', category: 'bronze', requirement: 'Faça primeiro investimento' },
    { id: 'pet_master', name: 'Amigo dos Bichos', emoji: '🐾', description: 'Cuidou super bem do seu pet!', category: 'silver', requirement: 'Pet com 100% saúde' },
    { id: 'goal_setter', name: 'Sonhador', emoji: '🎯', description: 'Criou um sonho para alcançar!', category: 'bronze', requirement: 'Crie uma meta' },
    { id: 'saver', name: 'Cofre de Ouro', emoji: '💎', description: 'Juntou uma fortuna incrível!', category: 'gold', requirement: 'Tenha R$ 100 total' },
    { id: 'helper', name: 'Anjo da Guarda', emoji: '😇', description: 'Ajudou alguém em necessidade!', category: 'special', requirement: 'Aceite oportunidade de ajuda' },
    { id: 'resist_temptation', name: 'Super Forte', emoji: '🛡️', description: 'Resistiu a uma tentação difícil!', category: 'gold', requirement: 'Recuse oferta tentadora' },
    { id: 'goal_achiever', name: 'Conquistador', emoji: '🏅', description: 'Realizou seu sonho!', category: 'gold', requirement: 'Complete sua meta' },
    { id: 'pet_lover', name: 'Coração Animal', emoji: '💝', description: 'Ama muito seu bichinho!', category: 'silver', requirement: 'Gaste R$ 50+ com pet' },
    { id: 'smart_spender', name: 'Cérebro Financeiro', emoji: '🧠', description: 'Gastou com muita inteligência!', category: 'gold', requirement: 'Balance gastos bem' },
    { id: 'social_butterfly', name: 'Amizade Dourada', emoji: '🦋', description: 'Investiu nas amizades com sabedoria!', category: 'silver', requirement: 'Gaste R$ 30-80 com amigos' },
    { id: 'emergency_prepared', name: 'Sempre Pronto', emoji: '🚨', description: 'Enfrentou uma emergência!', category: 'silver', requirement: 'Lide com emergência' },
    { id: 'growth_expert', name: 'Mago do Crescimento', emoji: '📈', description: 'Fez o dinheiro crescer magicamente!', category: 'gold', requirement: 'Investimento cresceu 20%' },
    { id: 'balanced_life', name: 'Mestre do Equilíbrio', emoji: '⚖️', description: 'Equilibrou tudo perfeitamente!', category: 'special', requirement: 'Pet saudável + meta + amigos' },
    { id: 'wise_chooser', name: 'Sábio das Decisões', emoji: '🦉', description: 'Tomou decisões super inteligentes!', category: 'special', requirement: '4+ escolhas sábias' },
    { id: 'generous_heart', name: 'Coração Gigante', emoji: '❤️', description: 'Ajudou muitas pessoas!', category: 'special', requirement: 'Ajude 2+ vezes' },
    { id: 'future_planner', name: 'Vidente Financeiro', emoji: '🔮', description: 'Sempre pensou no futuro!', category: 'special', requirement: 'Invista consistentemente' },
  ];

  const unlockedStickers = allStickers.filter(sticker => 
    gameState.achievements.includes(sticker.id)
  );

  const stickersByCategory = {
    bronze: unlockedStickers.filter(s => s.category === 'bronze'),
    silver: unlockedStickers.filter(s => s.category === 'silver'),
    gold: unlockedStickers.filter(s => s.category === 'gold'),
    special: unlockedStickers.filter(s => s.category === 'special'),
  };

  const categoryColors = {
    bronze: 'bg-orange-100 border-orange-300',
    silver: 'bg-gray-100 border-gray-400',
    gold: 'bg-yellow-100 border-yellow-400',
    special: 'bg-purple-100 border-purple-400',
  };

  const categoryNames = {
    bronze: 'Selos de Bronze',
    silver: 'Selos de Prata',
    gold: 'Selos de Ouro',
    special: 'Selos Especiais',
  };

  React.useEffect(() => {
    // Verificar se há novos selos
    const lastAchievementCount = newSticker ? unlockedStickers.length - 1 : unlockedStickers.length;
    if (unlockedStickers.length > lastAchievementCount) {
      const newestSticker = unlockedStickers[unlockedStickers.length - 1];
      setNewSticker(newestSticker.id);
      setTimeout(() => setNewSticker(''), 4000);
    }
  }, [gameState.achievements]);

  return (
    <Card className="bg-white border-2 border-purple-300 shadow-md">
      <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 text-gray-800">
        <CardTitle className="text-lg md:text-xl text-center flex items-center justify-center gap-2">
          <span className="text-xl md:text-2xl">🏷️</span>
          Coleção de Selos
          <span className="text-xl md:text-2xl">🏷️</span>
        </CardTitle>
        <div className="text-center">
          <p className="text-sm md:text-base font-bold text-purple-800">
            {unlockedStickers.length} / {allStickers.length} Selos Coletados
          </p>
          <div className="bg-gray-200 rounded-full h-2 md:h-3 mt-2">
            <div 
              className="bg-purple-500 h-2 md:h-3 rounded-full transition-all duration-500"
              style={{ width: `${(unlockedStickers.length / allStickers.length) * 100}%` }}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 md:p-4">
        {/* Novo Selo Desbloqueado */}
        {newSticker && (
          <div className="mb-4 bg-yellow-50 p-3 md:p-4 rounded-lg border-4 border-yellow-400 shadow-lg">
            <div className="text-center">
              <div className="text-4xl md:text-6xl mb-2">🎉</div>
              <h3 className="text-lg md:text-xl font-bold text-yellow-800 mb-2">
                NOVO SELO DESBLOQUEADO!
              </h3>
              {(() => {
                const sticker = allStickers.find(s => s.id === newSticker);
                return sticker ? (
                  <div className="space-y-2">
                    <div className="text-3xl md:text-4xl">{sticker.emoji}</div>
                    <h4 className="font-bold text-gray-800 text-sm md:text-base">{sticker.name}</h4>
                    <p className="text-xs md:text-sm text-gray-600">{sticker.description}</p>
                  </div>
                ) : null;
              })()}
            </div>
          </div>
        )}

        {Object.entries(stickersByCategory).map(([category, stickers]) => (
          <div key={category} className="mb-4">
            <h3 className="font-bold text-gray-800 mb-3 text-sm md:text-base">
              {categoryNames[category as keyof typeof categoryNames]} ({stickers.length})
            </h3>
            
            {stickers.length > 0 ? (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {stickers.map((sticker) => (
                  <Card
                    key={sticker.id}
                    className={`${categoryColors[category]} border-2 transition-all duration-300 hover:scale-110`}
                  >
                    <CardContent className="p-2 md:p-3 text-center">
                      <div className="text-2xl md:text-3xl mb-1">{sticker.emoji}</div>
                      <h4 className="font-bold text-gray-800 text-xs md:text-sm mb-1">
                        {sticker.name}
                      </h4>
                      <p className="text-xs text-gray-600 leading-tight">
                        {sticker.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 md:py-6 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-3xl md:text-4xl mb-2">🔒</div>
                <p className="text-gray-500 text-xs md:text-sm">
                  Nenhum selo {category} ainda
                </p>
              </div>
            )}
          </div>
        ))}

        {unlockedStickers.length === allStickers.length && (
          <div className="bg-gradient-to-r from-rainbow-100 to-gold-100 p-4 md:p-6 rounded-lg border-4 border-yellow-500">
            <div className="text-center">
              <div className="text-4xl md:text-6xl mb-3">👑</div>
              <h3 className="text-lg md:text-xl font-bold text-yellow-800 mb-2">
                COLECIONADOR SUPREMO!
              </h3>
              <p className="text-yellow-700 font-semibold text-sm md:text-base">
                Você coletou TODOS os selos! É oficialmente um Mestre Financeiro!
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}