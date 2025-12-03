import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

interface GameNarratorProps {
  onComplete: () => void;
}

export function GameNarrator({ onComplete }: GameNarratorProps) {
  const { gameState } = useGame();
  const [currentDialogIndex, setCurrentDialogIndex] = React.useState(0);

  const pets = {
    dog: { name: 'cachorrinho', emoji: '🐶' },
    cat: { name: 'gatinho', emoji: '🐱' },
    hamster: { name: 'hamster', emoji: '🐹' },
    fish: { name: 'peixinho', emoji: '🐠' },
    bird: { name: 'passarinho', emoji: '🐦' },
    turtle: { name: 'tartaruga', emoji: '🐢' },
  };

  const pet = pets[gameState.selectedPet as keyof typeof pets];

  const getChapterStory = () => {
    const stories = [
      {
        title: 'Capítulo 1: A Grande Aventura Começa! 🌟',
        narrator: '🎭',
        dialogs: [
          `Olá ${gameState.playerName}! Eu sou o Capitão Cofrinho, seu guia nesta aventura incrível!`,
          `Você acabou de adotar seu ${pet?.name} ${pet?.emoji} e ele está super animado para conhecer você!`,
          `Você ganhou R$ ${gameState.monthlyIncome} este mês. Agora vamos aprender os segredos do dinheiro juntos!`,
          `Lembre-se: seu bichinho conta com você todos os meses. Ele precisa de comida, carinho e cuidados!`
        ],
        background: 'bg-gradient-to-r from-green-100 to-blue-100',
        lesson: 'Todo dinheiro que ganhamos tem responsabilidades que vêm junto!'
      },
      {
        title: 'Capítulo 2: Primeiras Tentações 🍭',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, você está indo muito bem! Seu ${pet?.name} está feliz!`,
          `Mas olha só... parece que apareceu algo muito tentador para comprar este mês!`,
          `Lembra da regra de ouro: sempre pense duas vezes antes de gastar!`,
          `Às vezes é melhor esperar e guardar o dinheiro para algo mais importante.`
        ],
        background: 'bg-gradient-to-r from-orange-100 to-yellow-100',
        lesson: 'Resistir às tentações nos torna mais fortes e inteligentes!'
      },
      {
        title: 'Capítulo 3: Amizades e Decisões 👫',
        narrator: '🎭',
        dialogs: [
          `Uau! Você já está no terceiro mês da aventura!`,
          `Agora você vai aprender sobre equilibrar diversão com amigos e responsabilidades.`,
          `Seu ${pet?.name} também precisa da sua atenção. Como vai dividir seu tempo e dinheiro?`,
          `Lembre-se: bons amigos entendem quando precisamos economizar!`
        ],
        background: 'bg-gradient-to-r from-purple-100 to-pink-100',
        lesson: 'Equilibrar diversão e responsabilidade é a chave da felicidade!'
      },
      {
        title: 'Capítulo 4: O Poder de Ajudar 😇',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, você está se tornando um expert em dinheiro!`,
          `Este mês você vai descobrir algo mágico: como ajudar outros pode nos fazer ganhar também!`,
          `Trabalhar e ajudar pessoas traz dinheiro E felicidade. É incrível!`,
          `Seu ${pet?.name} fica orgulhoso quando você faz boas ações!`
        ],
        background: 'bg-gradient-to-r from-cyan-100 to-emerald-100',
        lesson: 'Ajudar outros é sempre um investimento que vale a pena!'
      },
      {
        title: 'Capítulo 5: Doces Tentações 🍬',
        narrator: '🎭',
        dialogs: [
          `Chegamos na metade da aventura! Você está indo super bem!`,
          `Mas cuidado... este mês tem uma tentação MUITO doce esperando por você!`,
          `Seu ${pet?.name} torce para que você tome a decisão mais sábia!`,
          `Lembre-se: o que é gostoso agora pode nos deixar sem dinheiro depois.`
        ],
        background: 'bg-gradient-to-r from-pink-100 to-red-100',
        lesson: 'Prazer imediato vs. benefício futuro - uma lição importante!'
      },
      {
        title: 'Capítulo 6: Responsabilidades Crescem 👔',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, você está crescendo e suas responsabilidades também!`,
          `Este mês você vai enfrentar algo obrigatório - assim como na vida real!`,
          `Nem tudo que gastamos é escolha nossa. Às vezes precisamos comprar coisas necessárias.`,
          `Seu ${pet?.name} entende que algumas coisas são mais importantes que diversão.`
        ],
        background: 'bg-gradient-to-r from-blue-100 to-indigo-100',
        lesson: 'Diferença entre necessidades e desejos é fundamental!'
      },
      {
        title: 'Capítulo 7: Talentos que Rendem 🎨',
        narrator: '🎭',
        dialogs: [
          `Que fase incrível! Você está dominando o mundo do dinheiro!`,
          `Este mês você vai descobrir como seus talentos podem virar dinheiro!`,
          `Todo mundo tem algo especial que pode compartilhar com o mundo.`,
          `Seu ${pet?.name} adora ver você usando suas habilidades especiais!`
        ],
        background: 'bg-gradient-to-r from-violet-100 to-purple-100',
        lesson: 'Nossos talentos são nossos maiores tesouros!'
      },
      {
        title: 'Capítulo 8: Moda vs. Necessidade 👗',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, você está quase virando um mestre financeiro!`,
          `Este mês o desafio é sobre aparência vs. necessidade real.`,
          `Será que precisamos mesmo de tudo que achamos bonito?`,
          `Seu ${pet?.name} te acha lindo(a) do jeito que você é!`
        ],
        background: 'bg-gradient-to-r from-rose-100 to-pink-100',
        lesson: 'Autoestima verdadeira não depende de roupas caras!'
      },
      {
        title: 'Capítulo 9: Aventuras e Amizades 🚌',
        narrator: '🎭',
        dialogs: [
          `Uau! Você chegou ao nono mês! Que jornada incrível!`,
          `Este mês é sobre experiências com amigos. Vale a pena gastar?`,
          `Memórias felizes são tesouros que ninguém pode roubar!`,
          `Seu ${pet?.name} também gosta quando você se diverte com amigos!`
        ],
        background: 'bg-gradient-to-r from-amber-100 to-orange-100',
        lesson: 'Investir em experiências e amizades também é importante!'
      },
      {
        title: 'Capítulo 10: Honestidade Recompensa 💎',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, você está quase completando sua aventura!`,
          `Este mês você vai aprender sobre honestidade e como ela sempre compensa!`,
          `Fazer a coisa certa nem sempre é fácil, mas sempre vale a pena!`,
          `Seu ${pet?.name} fica orgulhoso da sua honestidade!`
        ],
        background: 'bg-gradient-to-r from-emerald-100 to-teal-100',
        lesson: 'Honestidade é o melhor investimento que existe!'
      },
      {
        title: 'Capítulo 11: Generosidade 💝',
        narrator: '🎭',
        dialogs: [
          `Penúltimo capítulo da sua jornada! Que evolução incrível!`,
          `Este mês é sobre generosidade e como ajudar outros nos faz felizes!`,
          `Dividir o que temos multiplica nossa alegria!`,
          `Seu ${pet?.name} sente o amor que você espalha pelo mundo!`
        ],
        background: 'bg-gradient-to-r from-red-100 to-rose-100',
        lesson: 'Generosidade é um superpoder que todos podem ter!'
      },
      {
        title: 'Capítulo 12: O Grande Final! 🏆',
        narrator: '🎭',
        dialogs: [
          `${gameState.playerName}, chegou o último mês da aventura!`,
          `Você se tornou um verdadeiro mestre das finanças!`,
          `Este mês é sobre celebrar tudo que você aprendeu!`,
          `Seu ${pet?.name} está super orgulhoso de você! Vocês são uma equipe perfeita!`
        ],
        background: 'bg-gradient-to-r from-yellow-100 to-gold-100',
        lesson: 'O maior tesouro é tudo que você aprendeu nesta jornada!'
      }
    ];

    return stories[gameState.currentMonth - 1] || stories[0];
  };

  const story = getChapterStory();
  const currentDialog = story.dialogs[currentDialogIndex];

  const handleNextDialog = () => {
    if (currentDialogIndex < story.dialogs.length - 1) {
      setCurrentDialogIndex(currentDialogIndex + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <Card className={`${story.background} border-4 border-blue-500 shadow-2xl`}>
      <CardHeader className="text-center">
        <div className="text-4xl md:text-6xl mb-4">{story.narrator}</div>
        <CardTitle className="text-xl md:text-2xl font-bold text-gray-800">
          {story.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 space-y-4">
        <div className="bg-white p-4 md:p-6 rounded-lg border-2 border-gray-300 min-h-[100px] md:min-h-[120px] flex items-center justify-center">
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed text-center font-medium">
            {currentDialog}
          </p>
        </div>

        <div className="flex justify-center space-x-2 mb-4">
          {story.dialogs.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentDialogIndex 
                  ? 'bg-blue-500 scale-125' 
                  : index < currentDialogIndex
                  ? 'bg-green-500'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {currentDialogIndex === story.dialogs.length - 1 && (
          <div className="bg-purple-50 p-3 md:p-4 rounded-lg border-2 border-purple-300">
            <div className="text-center">
              <h4 className="font-bold text-purple-800 mb-2 text-sm md:text-base">🎯 Lição do Capítulo:</h4>
              <p className="text-purple-700 font-semibold text-sm md:text-base">
                {story.lesson}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <Button
            onClick={handleSkip}
            variant="outline"
            className="py-3 text-base md:text-lg border-2"
            style={{ 
              borderColor: '#9ca3af', 
              backgroundColor: 'white',
              color: '#6b7280'
            }}
          >
            Pular História
          </Button>
          <Button
            onClick={handleNextDialog}
            className="py-3 text-base md:text-lg bg-blue-600 hover:bg-blue-700 text-white"
          >
            {currentDialogIndex < story.dialogs.length - 1 ? 'Continuar' : 'Começar Mês!'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}