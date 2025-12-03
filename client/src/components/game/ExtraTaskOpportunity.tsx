import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ExtraTask {
  id: string;
  title: string;
  description: string;
  earning: number;
  emoji: string;
  effort: string;
  timeRequired: string;
}

interface ExtraTaskOpportunityProps {
  currentMonth: number;
  deficit: number;
  onTaskAccept: (task: ExtraTask) => void;
  onTaskReject: () => void;
}

export function ExtraTaskOpportunity({ currentMonth, deficit, onTaskAccept, onTaskReject }: ExtraTaskOpportunityProps) {
  const extraTasks: ExtraTask[] = [
    {
      id: 'wash_car',
      title: 'Lavar o Carro dos Pais',
      description: 'Seus pais precisam lavar o carro e podem te pagar por isso!',
      earning: Math.ceil(deficit * 1.2), // 20% a mais que o déficit
      emoji: '🚗',
      effort: 'Vai molhar um pouco, mas é divertido!',
      timeRequired: '1 hora'
    },
    {
      id: 'organize_room',
      title: 'Organizar o Quarto dos Irmãos',
      description: 'Seus irmãos mais novos bagunçaram tudo e precisam de ajuda!',
      earning: Math.ceil(deficit * 1.1), // 10% a mais que o déficit
      emoji: '🏠',
      effort: 'Precisa de paciência, mas é uma boa ação!',
      timeRequired: '45 minutos'
    },
    {
      id: 'walk_dogs',
      title: 'Passear com os Cachorros da Vizinha',
      description: 'Dona Rosa precisa de alguém para passear com seus cachorrinhos!',
      earning: Math.ceil(deficit * 1.3), // 30% a mais que o déficit
      emoji: '🐕',
      effort: 'Os cachorros são fofos e obedientes!',
      timeRequired: '30 minutos'
    }
  ];

  // Escolher uma tarefa aleatória
  const selectedTask = extraTasks[Math.floor(Math.random() * extraTasks.length)];

  const handleAccept = () => {
    onTaskAccept(selectedTask);
  };

  const handleReject = () => {
    onTaskReject();
  };

  return (
    <Card className="bg-blue-50 border-2 border-blue-400 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-200 to-cyan-200 text-gray-800">
        <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
          <span className="text-3xl">{selectedTask.emoji}</span>
          <span>OPORTUNIDADE DE TRABALHO EXTRA</span>
          <span className="text-3xl">{selectedTask.emoji}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-300 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-700 mb-2">
              💰 Você Precisa de R$ {deficit} Extras!
            </div>
            <p className="text-orange-600">
              Mas que sorte! Apareceu uma oportunidade perfeita para ganhar dinheiro extra!
            </p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {selectedTask.title}
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            {selectedTask.description}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
          <div className="text-center mb-3">
            <div className="text-4xl font-bold text-green-600">
              + R$ {selectedTask.earning}
            </div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <span>✨</span>
              Mais do que você precisa!
              <span>✨</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div className="bg-green-50 p-3 rounded-lg border-2 border-green-300">
              <div className="text-center">
                <div className="text-sm font-bold text-green-800">⏰ Tempo Necessário</div>
                <div className="text-green-700">{selectedTask.timeRequired}</div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-300">
              <div className="text-center">
                <div className="text-sm font-bold text-blue-800">💪 Esforço</div>
                <div className="text-blue-700 text-sm">{selectedTask.effort}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-300">
          <div className="text-center">
            <h4 className="font-bold text-purple-800 mb-2">🎯 O que Você Aprende:</h4>
            <ul className="text-purple-700 text-sm space-y-1">
              <li>• Quando gastamos demais, podemos trabalhar mais</li>
              <li>• Trabalho extra resolve problemas de dinheiro</li>
              <li>• Ajudar outros sempre traz recompensas</li>
              <li>• Responsabilidade financeira é importante</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={handleReject}
            variant="outline"
            className="py-4 text-lg font-bold border-2 border-gray-400"
          >
            Reduzir Gastos Mesmo 😅
          </Button>
          <Button 
            onClick={handleAccept}
            className="py-4 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white"
          >
            ACEITO O TRABALHO! 💪
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-yellow-50 p-3 rounded-lg border border-yellow-300">
          <span>🌟</span> Trabalhar extra é uma grande lição de responsabilidade! <span>🌟</span>
        </div>
      </CardContent>
    </Card>
  );
}