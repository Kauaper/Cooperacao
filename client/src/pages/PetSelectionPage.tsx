import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGame } from '@/context/GameContext';

export function PetSelectionPage() {
  const navigate = useNavigate();
  const { gameState, updateGameState } = useGame();

  const pets = [
    { id: 'dog', name: 'Cachorrinho', emoji: '🐶', cost: 15, care: 'Precisa de ração, brinquedos e carinho!' },
    { id: 'cat', name: 'Gatinho', emoji: '🐱', cost: 12, care: 'Ama petiscos, arranhador e sonecas!' },
    { id: 'hamster', name: 'Hamster', emoji: '🐹', cost: 8, care: 'Gosta de sementes e rodinhas!' },
    { id: 'fish', name: 'Peixinho', emoji: '🐠', cost: 5, care: 'Quer aquário limpo e comida especial!' },
    { id: 'bird', name: 'Passarinho', emoji: '🐦', cost: 10, care: 'Precisa de gaiola, alpiste e música!' },
    { id: 'turtle', name: 'Tartaruga', emoji: '🐢', cost: 7, care: 'Adora verduras e um cantinho tranquilo!' },
  ];

  const characters = {
    girl1: { emoji: '👧🏻' },
    boy1: { emoji: '👦🏻' },
    girl2: { emoji: '👧🏽' },
    boy2: { emoji: '👦🏽' },
    girl3: { emoji: '👧🏿' },
    boy3: { emoji: '👦🏿' },
  };

  const selectedCharacter = characters[gameState.selectedCharacter as keyof typeof characters];

  const handleSelectPet = (petId: string) => {
    updateGameState({ selectedPet: petId });
    navigate('/game');
  };

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-8">
      <Card className="w-full max-w-5xl mx-auto shadow-2xl border-4 border-primary-dark">
        <CardHeader className="text-center bg-primary-green rounded-t-lg text-white">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-2">
            <span className="text-3xl md:text-4xl">{selectedCharacter?.emoji}</span>
            <CardTitle className="text-2xl md:text-3xl font-bold text-white">
              Escolha seu Bichinho!
            </CardTitle>
            <span className="text-3xl md:text-4xl">{selectedCharacter?.emoji}</span>
          </div>
          <p className="text-white text-base md:text-lg">
            {gameState.playerName}, qual bichinho você quer cuidar?
          </p>
        </CardHeader>
        <CardContent className="p-4 md:p-8 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {pets.map((pet) => (
              <Card
                key={pet.id}
                className="cursor-pointer transition-all duration-300 hover:scale-105 transform border-4 border-primary-dark-accent hover:shadow-xl hover:border-primary-green"
                onClick={() => handleSelectPet(pet.id)}
              >
                <CardContent className="p-4 md:p-6 text-center">
                  <div className="text-4xl md:text-5xl mb-3">{pet.emoji}</div>
                  <h3 className="font-bold text-lg md:text-xl text-primary-dark mb-2">{pet.name}</h3>
                  <div className="bg-primary-cyan rounded-lg p-2 md:p-3 mb-3 border-2 border-primary-dark">
                    <p className="text-xs md:text-sm text-white font-semibold">
                      Custo mensal: R$ {pet.cost}
                    </p>
                  </div>
                  <div className="bg-primary-green rounded-lg p-2 md:p-3 border-2 border-primary-dark">
                    <p className="text-xs md:text-xs text-white font-medium">
                      {pet.care}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-6 md:mt-8">
            <p className="text-base md:text-lg text-primary-dark font-medium">
              Clique no bichinho que você escolher para começar sua aventura!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}