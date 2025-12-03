import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

export function CharacterSelectionPage() {
  const navigate = useNavigate();
  const { gameState, updateGameState } = useGame();
  const [selectedCharacter, setSelectedCharacter] = React.useState('');

  const characters = [
    { 
      id: 'girl1', 
      emoji: '👧🏻', 
      description: 'Criativa e sonhadora'
    },
    { 
      id: 'boy1', 
      emoji: '👦🏻', 
      description: 'Aventureiro e corajoso'
    },
    { 
      id: 'girl2', 
      emoji: '👧🏽', 
      description: 'Inteligente e organizada'
    },
    { 
      id: 'boy2', 
      emoji: '👦🏽', 
      description: 'Esportivo e determinado'
    },
    { 
      id: 'girl3', 
      emoji: '👧🏿', 
      description: 'Artística e expressiva'
    },
    { 
      id: 'boy3', 
      emoji: '👦🏿', 
      description: 'Tecnológico e inovador'
    },
  ];

  const handleSelectCharacter = (characterId: string) => {
    setSelectedCharacter(characterId);
  };

  const handleConfirm = () => {
    if (!selectedCharacter) return;
    
    updateGameState({ selectedCharacter });
    navigate('/pet-selection');
  };

  const selectedCharacterData = characters.find(char => char.id === selectedCharacter);

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-8">
      <Card className="w-full max-w-4xl mx-auto shadow-2xl border-4 border-primary-dark">
        <CardHeader className="text-center bg-primary-cyan rounded-t-lg text-white">
          <CardTitle className="text-2xl md:text-3xl font-bold text-primary-dark">
            Escolha seu Personagem!
          </CardTitle>
          <p className="text-primary-dark text-base md:text-lg">
            {gameState.playerName}, qual personagem representa você melhor?
          </p>
        </CardHeader>
        <CardContent className="p-4 md:p-8 bg-white">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mb-6 md:mb-8">
            {characters.map((character) => (
              <Card
                key={character.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-110 transform border-4 ${
                  selectedCharacter === character.id 
                    ? 'border-primary-cyan shadow-2xl scale-105' 
                    : 'border-primary-dark-accent hover:shadow-xl'
                }`}
                onClick={() => handleSelectCharacter(character.id)}
              >
                <CardContent className="p-3 md:p-6 text-center bg-primary-lime">
                  <div className="text-4xl md:text-6xl mb-3">{character.emoji}</div>
                  <p className="text-xs md:text-sm text-primary-dark-accent font-medium">
                    {character.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedCharacter && selectedCharacterData && (
            <Card className="mb-6 bg-primary-green border-4 border-primary-dark shadow-lg">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-4xl md:text-6xl mb-3">{selectedCharacterData.emoji}</div>
                <p className="text-lg md:text-2xl font-bold text-white mb-2">
                  Você escolheu este personagem!
                </p>
                <p className="text-base md:text-lg text-white">
                  {selectedCharacterData.description}
                </p>
              </CardContent>
            </Card>
          )}

          <div className="text-center">
            <Button 
              className="px-8 md:px-12 py-3 md:py-4 text-lg md:text-xl font-bold bg-primary-green hover:bg-primary-cyan text-white shadow-lg transform hover:scale-105 transition-all w-full md:w-auto"
              onClick={handleConfirm}
              disabled={!selectedCharacter}
            >
              Confirmar Personagem!
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}