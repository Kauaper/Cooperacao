
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ChapterEvent {
  id: string;
  type: 'help' | 'temptation' | 'responsibility' | 'opportunity';
  title: string;
  description: string;
  emoji: string;
  options: {
    id: string;
    text: string;
    consequence: string;
    moneyChange: number;
    extraEarnings?: number;
    petHappinessChange?: number;
    lesson: string;
    achievement?: string;
  }[];
}

interface ChapterSpecialEventProps {
  currentMonth: number;
  balance: number;
  petCost: number;
  onEventComplete: (result: any) => void;
}

export function ChapterSpecialEvent({ currentMonth, balance, petCost, onEventComplete }: ChapterSpecialEventProps) {
  const [selectedOption, setSelectedOption] = React.useState<string>('');
  const [showResult, setShowResult] = React.useState(false);

  const chapterEvents: Record<number, ChapterEvent> = {
    1: {
      id: 'first_help',
      type: 'help',
      title: 'Primeira Oportunidade de Ajuda!',
      description: 'Dona Rosa, sua vizinha, precisa de ajuda para carregar as compras pesadas!',
      emoji: '👵',
      options: [
        {
          id: 'help_enthusiastic',
          text: 'Ajudar com muito prazer!',
          consequence: 'Dona Rosa ficou emocionada e te deu R$ 15! Que coração bondoso!',
          moneyChange: 0,
          extraEarnings: 15,
          petHappinessChange: 15,
          lesson: 'Ajudar outros sempre traz recompensas inesperadas!',
          achievement: 'helper'
        },
        {
          id: 'help_hesitant',
          text: 'Ajudar, mas com pressa',
          consequence: 'Você ajudou rapidamente. Dona Rosa agradeceu e te deu R$ 8.',
          moneyChange: 0,
          extraEarnings: 8,
          petHappinessChange: 5,
          lesson: 'Ajudar sempre vale a pena, mesmo quando temos pressa!'
        },
        {
          id: 'dont_help',
          text: 'Dizer que está ocupado',
          consequence: 'Dona Rosa entendeu, mas você se sentiu mal por não ajudar...',
          moneyChange: 0,
          petHappinessChange: -10,
          lesson: 'Às vezes perdemos oportunidades quando não ajudamos.'
        }
      ]
    },
    2: {
      id: 'first_temptation',
      type: 'temptation',
      title: 'Primeira Grande Tentação!',
      description: 'Seu doce favorito está em SUPER promoção! Leve 5 e pague apenas 3!',
      emoji: '🍭',
      options: [
        {
          id: 'buy_all',
          text: 'Comprar tudo! (R$ 18)',
          consequence: 'Você comprou um monte de doces! Estão deliciosos, mas gastou bastante...',
          moneyChange: -18,
          petHappinessChange: 10,
          lesson: 'Promoções podem ser tentadoras, mas nem sempre são necessárias!'
        },
        {
          id: 'buy_little',
          text: 'Comprar só um pouquinho (R$ 8)',
          consequence: 'Você se controlou e comprou apenas alguns. Foi sábio!',
          moneyChange: -8,
          petHappinessChange: 5,
          lesson: 'Moderação é uma virtude importante!',
          achievement: 'smart_spender'
        },
        {
          id: 'resist',
          text: 'Resistir completamente',
          consequence: 'Foi difícil, mas você resistiu! Se sente orgulhoso da sua força!',
          moneyChange: 0,
          petHappinessChange: 20,
          lesson: 'Resistir às tentações nos torna mais fortes!',
          achievement: 'resist_temptation'
        }
      ]
    },
    4: {
      id: 'talent_opportunity',
      type: 'opportunity',
      title: 'Descobrindo Seus Talentos!',
      description: 'A escola está organizando uma feira de talentos! Você pode participar e ganhar dinheiro!',
      emoji: '🎨',
      options: [
        {
          id: 'participate_art',
          text: 'Vender desenhos na feira (R$ 5 investimento)',
          consequence: 'Seus desenhos fizeram sucesso! Você ganhou R$ 25!',
          moneyChange: -5,
          extraEarnings: 25,
          petHappinessChange: 20,
          lesson: 'Investir nos nossos talentos sempre compensa!',
          achievement: 'helper'
        },
        {
          id: 'participate_music',
          text: 'Tocar música (grátis)',
          consequence: 'As pessoas adoraram sua música! Ganharam R$ 12 de gorjetas!',
          moneyChange: 0,
          extraEarnings: 12,
          petHappinessChange: 15,
          lesson: 'Nossos talentos podem gerar renda sem custo inicial!'
        },
        {
          id: 'not_participate',
          text: 'Não participar (vergonha)',
          consequence: 'Você ficou com vergonha e perdeu a chance de mostrar seus talentos...',
          moneyChange: 0,
          petHappinessChange: -5,
          lesson: 'Às vezes a timidez nos impede de aproveitar oportunidades.'
        }
      ]
    },
    5: {
      id: 'sweet_temptation',
      type: 'temptation',
      title: 'Festival de Doces da Cidade!',
      description: 'O maior festival de doces da cidade! Tem de tudo: chocolates, balas, sorvetes...',
      emoji: '🍬',
      options: [
        {
          id: 'go_crazy',
          text: 'Comer de tudo! (R$ 30)',
          consequence: 'Você se empanturrou de doces! Foi incrível, mas agora dói a barriga...',
          moneyChange: -30,
          petHappinessChange: 5,
          lesson: 'Exagerar pode ser divertido no momento, mas tem consequências!'
        },
        {
          id: 'enjoy_moderately',
          text: 'Escolher só os favoritos (R$ 12)',
          consequence: 'Você se divertiu muito sem exagerar! Que inteligente!',
          moneyChange: -12,
          petHappinessChange: 15,
          lesson: 'Aproveitar com moderação é mais saudável e econômico!',
          achievement: 'smart_spender'
        },
        {
          id: 'resist_festival',
          text: 'Resistir ao festival',
          consequence: 'Foi super difícil resistir, mas você se sente muito forte!',
          moneyChange: 0,
          petHappinessChange: 25,
          lesson: 'Resistir às tentações desenvolve nossa força de vontade!',
          achievement: 'resist_temptation'
        }
      ]
    },
    6: {
      id: 'school_uniform',
      type: 'responsibility',
      title: 'Uniforme Escolar Obrigatório!',
      description: 'A escola mudou o uniforme e TODOS precisam comprar o novo modelo!',
      emoji: '👔',
      options: [
        {
          id: 'buy_new',
          text: 'Comprar uniforme novo (R$ 45)',
          consequence: 'Você comprou o uniforme oficial. Está preparado para a escola!',
          moneyChange: -45,
          petHappinessChange: 5,
          lesson: 'Algumas despesas são obrigatórias e não podemos evitar.',
          achievement: 'emergency_prepared'
        },
        {
          id: 'ask_help',
          text: 'Pedir ajuda aos pais',
          consequence: 'Seus pais emprestaram o dinheiro, mas você deve devolver!',
          moneyChange: 0,
          extraEarnings: 45,
          lesson: 'Pedir ajuda em emergências é normal, mas gera responsabilidades.'
        },
        {
          id: 'try_used',
          text: 'Procurar uniforme usado (R$ 25)',
          consequence: 'Você encontrou um uniforme usado em bom estado! Economizou bastante!',
          moneyChange: -25,
          petHappinessChange: 10,
          lesson: 'Criatividade e pesquisa podem economizar muito dinheiro!',
          achievement: 'smart_spender'
        }
      ]
    },
    7: {
      id: 'art_business',
      type: 'opportunity',
      title: 'Seu Talento Pode Render Dinheiro!',
      description: 'Você descobriu que pode ensinar outras crianças a desenhar/fazer artesanato!',
      emoji: '🎨',
      options: [
        {
          id: 'start_teaching',
          text: 'Dar aulas para 3 crianças (R$ 10 material)',
          consequence: 'Suas aulas foram um sucesso! As crianças adoraram e você ganhou R$ 40!',
          moneyChange: -10,
          extraEarnings: 40,
          petHappinessChange: 25,
          lesson: 'Ensinar outros é uma forma incrível de ganhar dinheiro!',
          achievement: 'helper'
        },
        {
          id: 'sell_crafts',
          text: 'Vender artesanatos (R$ 8 material)',
          consequence: 'Você vendeu várias peças! Ganhou R$ 28 e muito orgulho!',
          moneyChange: -8,
          extraEarnings: 28,
          petHappinessChange: 20,
          lesson: 'Transformar hobby em renda é muito inteligente!'
        },
        {
          id: 'keep_hobby',
          text: 'Manter como hobby apenas',
          consequence: 'Você decidiu manter como diversão pessoal. Também é válido!',
          moneyChange: 0,
          petHappinessChange: 5,
          lesson: 'Nem todo talento precisa virar negócio, mas é bom saber que pode!'
        }
      ]
    },
    8: {
      id: 'fashion_pressure',
      type: 'temptation',
      title: 'Pressão da Moda!',
      description: 'Todos os seus amigos estão usando uma marca específica de roupa. Você se sente diferente...',
      emoji: '👗',
      options: [
        {
          id: 'buy_brand',
          text: 'Comprar a roupa da moda (R$ 55)',
          consequence: 'Você está igual aos amigos, mas gastou muito dinheiro...',
          moneyChange: -55,
          petHappinessChange: 5,
          lesson: 'Seguir modas pode ser caro e nem sempre necessário.'
        },
        {
          id: 'find_similar',
          text: 'Procurar algo parecido e mais barato (R$ 25)',
          consequence: 'Você encontrou algo estiloso e econômico! Que inteligência!',
          moneyChange: -25,
          petHappinessChange: 15,
          lesson: 'Criatividade pode substituir marcas caras!',
          achievement: 'smart_spender'
        },
        {
          id: 'embrace_style',
          text: 'Criar seu próprio estilo',
          consequence: 'Você decidiu ser único! Os amigos elogiaram sua originalidade!',
          moneyChange: 0,
          petHappinessChange: 30,
          lesson: 'Autoestima verdadeira vem de ser autêntico!',
          achievement: 'wise_chooser'
        }
      ]
    },
    9: {
      id: 'school_trip',
      type: 'responsibility',
      title: 'Excursão da Escola!',
      description: 'A escola vai fazer uma excursão incrível para um museu interativo! Todos os seus amigos vão.',
      emoji: '🚌',
      options: [
        {
          id: 'go_full_trip',
          text: 'Ir e comprar o lanche especial (R$ 35)',
          consequence: 'Que dia incrível! Você aprendeu e se divertiu muito com seus amigos!',
          moneyChange: -35,
          petHappinessChange: 20,
          lesson: 'Investir em experiências educacionais e sociais é muito valioso!',
          achievement: 'social_butterfly'
        },
        {
          id: 'go_budget_trip',
          text: 'Ir e levar lanche de casa (R$ 20)',
          consequence: 'Você foi na excursão e economizou no lanche! Que decisão inteligente!',
          moneyChange: -20,
          petHappinessChange: 25,
          lesson: 'Planejar com antecedência ajuda a economizar e aproveitar!',
          achievement: 'wise_chooser'
        },
        {
          id: 'not_go_trip',
          text: 'Não ir para economizar',
          consequence: 'Você economizou, mas ficou triste por perder a excursão com os amigos.',
          moneyChange: 0,
          petHappinessChange: -15,
          lesson: 'Às vezes, economizar demais nos faz perder experiências importantes.'
        }
      ]
    },
    10: {
      id: 'honesty_test',
      type: 'opportunity',
      title: 'Teste de Honestidade!',
      description: 'Você encontrou uma carteira com R$ 50 no parque! Tem documentos dentro.',
      emoji: '💳',
      options: [
        {
          id: 'return_immediately',
          text: 'Procurar o dono imediatamente',
          consequence: 'O dono estava desesperado! Te deu R$ 25 de recompensa e muito obrigado!',
          moneyChange: 0,
          extraEarnings: 25,
          petHappinessChange: 30,
          lesson: 'Honestidade sempre é recompensada de forma especial!',
          achievement: 'wise_chooser'
        },
        {
          id: 'keep_money',
          text: 'Ficar com o dinheiro',
          consequence: 'Você ficou com o dinheiro, mas sua consciência ficou pesada...',
          moneyChange: 50,
          petHappinessChange: -20,
          lesson: 'Dinheiro conseguido de forma desonesta não traz felicidade real.'
        },
        {
          id: 'donate_money',
          text: 'Doar o dinheiro para caridade',
          consequence: 'Que coração gigante! Você doou tudo e se sentiu incrível!',
          moneyChange: 0,
          petHappinessChange: 35,
          lesson: 'Generosidade extrema traz uma felicidade única!',
          achievement: 'generous_heart'
        }
      ]
    },
    11: {
      id: 'generosity_moment',
      type: 'opportunity',
      title: 'Momento de Generosidade!',
      description: 'A escola está arrecadando dinheiro para famílias necessitadas no Natal!',
      emoji: '🎄',
      options: [
        {
          id: 'donate_much',
          text: 'Doar bastante (R$ 30)',
          consequence: 'Sua doação ajudou muitas famílias! Que generosidade incrível!',
          moneyChange: -30,
          petHappinessChange: 35,
          lesson: 'Compartilhar nossa abundância multiplica a alegria!',
          achievement: 'generous_heart'
        },
        {
          id: 'donate_little',
          text: 'Doar o que conseguir (R$ 10)',
          consequence: 'Toda ajuda conta! Sua contribuição fez diferença!',
          moneyChange: -10,
          petHappinessChange: 20,
          lesson: 'Não importa o valor, o que importa é o gesto!'
        },
        {
          id: 'help_organize',
          text: 'Ajudar a organizar (grátis)',
          consequence: 'Você trabalhou duro organizando! Ganhou R$ 15 da escola!',
          moneyChange: 0,
          extraEarnings: 15,
          petHappinessChange: 25,
          lesson: 'Trabalho voluntário também pode trazer recompensas!',
          achievement: 'helper'
        }
      ]
    },
    12: {
      id: 'final_wisdom',
      type: 'opportunity',
      title: 'Decisão Final da Jornada!',
      description: 'É seu último mês! Como você quer terminar esta aventura incrível?',
      emoji: '🏆',
      options: [
        {
          id: 'celebrate_big',
          text: 'Festa de comemoração (R$ 40)',
          consequence: 'Que festa incrível! Você comemorou sua jornada com estilo!',
          moneyChange: -40,
          petHappinessChange: 30,
          lesson: 'Celebrar conquistas também é importante!'
        },
        {
          id: 'invest_future',
          text: 'Investir no futuro (guardar tudo)',
          consequence: 'Que sabedoria! Você terminou pensando no amanhã!',
          moneyChange: 0,
          petHappinessChange: 20,
          lesson: 'Pensar no futuro é a maior lição de todas!',
          achievement: 'future_planner'
        },
        {
          id: 'help_others',
          text: 'Ajudar outras crianças a aprender (R$ 15)',
          consequence: 'Você virou professor de finanças! Que orgulho!',
          moneyChange: -15,
          extraEarnings: 35,
          petHappinessChange: 40,
          lesson: 'Ensinar outros é a forma mais nobre de usar o conhecimento!',
          achievement: 'wise_chooser'
        }
      ]
    }
  };

  const currentEvent = chapterEvents[currentMonth];
  if (!currentEvent) return null;

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleConfirm = () => {
    const option = currentEvent.options.find(opt => opt.id === selectedOption);
    if (!option) return;

    setShowResult(true);
    
    setTimeout(() => {
      onEventComplete({
        option,
        moneyChange: option.moneyChange,
        extraEarnings: option.extraEarnings || 0,
        petHealthChange: 0,
        petHappinessChange: option.petHappinessChange || 0,
        achievement: option.achievement
      });
    }, 8000);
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

            {selectedOptionData.extraEarnings && selectedOptionData.extraEarnings > 0 && (
              <div className="p-3 rounded-lg border-2 text-center bg-yellow-50 border-yellow-300">
                <span className="font-bold text-yellow-700">
                  ✨ +R$ {selectedOptionData.extraEarnings} Extras Ganhos!
                </span>
              </div>
            )}

            {selectedOptionData.achievement && (
              <div className="p-3 rounded-lg border-2 text-center bg-purple-50 border-purple-300">
                <span className="font-bold text-purple-700">
                  🏅 Nova Conquista Desbloqueada!
                </span>
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-gray-600">
              Continuando para o restante do capítulo...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getEventTypeColor = () => {
    switch (currentEvent.type) {
      case 'help': return 'border-green-500 bg-green-50';
      case 'temptation': return 'border-orange-500 bg-orange-50';
      case 'responsibility': return 'border-red-500 bg-red-50';
      case 'opportunity': return 'border-blue-500 bg-blue-50';
      default: return 'border-purple-500 bg-purple-50';
    }
  };

  const getEventTypeTitle = () => {
    switch (currentEvent.type) {
      case 'help': return 'OPORTUNIDADE DE AJUDAR';
      case 'temptation': return 'MOMENTO DE TENTAÇÃO';
      case 'responsibility': return 'RESPONSABILIDADE IMPORTANTE';
      case 'opportunity': return 'GRANDE OPORTUNIDADE';
      default: return 'EVENTO ESPECIAL';
    }
  };

  return (
    <Card className={`bg-white border-4 ${getEventTypeColor()} shadow-2xl`}>
      <CardHeader className="text-center">
        <div className="text-6xl mb-4">{currentEvent.emoji}</div>
        <CardTitle className="text-2xl font-bold text-gray-800">
          {getEventTypeTitle()}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-gray-800">
            {currentEvent.title}
          </h3>
          <p className="text-lg text-gray-700">
            {currentEvent.description}
          </p>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-300">
          <h4 className="font-bold text-yellow-800 text-center mb-3">
            🤔 Como você vai reagir?
          </h4>
          
          <div className="space-y-3">
            {currentEvent.options.map((option) => {
              const canAfford = option.moneyChange >= 0 || Math.abs(option.moneyChange) <= balance;
              
              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  disabled={!canAfford}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    selectedOption === option.id
                      ? 'border-blue-500 bg-blue-100 shadow-lg scale-105'
                      : !canAfford
                      ? 'border-gray-300 bg-gray-100 opacity-50'
                      : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="font-bold text-gray-800 mb-1">
                    {option.text}
                  </div>
                  <div className="text-sm text-gray-600 flex flex-wrap gap-2">
                    {option.moneyChange !== 0 && (
                      <span className={option.moneyChange > 0 ? 'text-green-600' : 'text-red-600'}>
                        💰 {option.moneyChange > 0 ? '+' : ''}R$ {option.moneyChange}
                      </span>
                    )}
                    {option.extraEarnings && option.extraEarnings > 0 && (
                      <span className="text-yellow-600">
                        ✨ +R$ {option.extraEarnings}
                      </span>
                    )}
                    {option.petHappinessChange && (
                      <span className={option.petHappinessChange > 0 ? 'text-yellow-600' : 'text-orange-600'}>
                        😊 {option.petHappinessChange > 0 ? '+' : ''}{option.petHappinessChange}%
                      </span>
                    )}
                    {option.achievement && (
                      <span className="text-purple-600">
                        🏅 Conquista!
                      </span>
                    )}
                    {!canAfford && (
                      <span className="text-red-600 font-bold">
                        ❌ Sem dinheiro suficiente
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={handleConfirm}
            disabled={!selectedOption}
            className="py-4 px-8 text-xl font-bold bg-blue-600 hover:bg-blue-700 text-white"
          >
            Confirmar Escolha! ✨
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600 bg-purple-50 p-3 rounded-lg border border-purple-300">
          <span>💡</span> Cada escolha do capítulo ensina uma lição valiosa sobre vida e dinheiro! <span>💡</span>
        </div>
      </CardContent>
    </Card>
  );
}
