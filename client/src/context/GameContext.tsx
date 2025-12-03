
import * as React from 'react';

export interface GameState {
  playerName: string;
  playerAge: number;
  isChild: boolean;
  selectedPet: string;
  selectedCharacter: string;
  currentMonth: number;
  balance: number;
  investmentBalance: number;
  monthlyIncome: number;
  monthlyExpenses: {
    pet: number;
    personal: number;
    friends: number;
    investments: number;
    emergencies: number;
  }[];
  // Novas propriedades para metas e pet
  personalGoal?: {
    name: string;
    targetAmount: number;
    currentAmount: number;
    description: string;
  };
  petHappiness: number;
  petHealth: number;
  petLevel: number;
  // Controle de gastos extras por mês
  currentMonthExtraExpenses: {
    goalDeposits: number;
    petCare: number;
  };
  // Controle de empréstimos dos pais
  parentLoan: {
    amount: number;
    reason: string;
  };
  // Sistema de conquistas e ações usadas
  achievements: string[];
  usedActions: string[];
  totalScore: number;
}

interface GameContextType {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  resetGame: () => void;
}

const GameContext = React.createContext<GameContextType | undefined>(undefined);

const initialGameState: GameState = {
  playerName: '',
  playerAge: 0,
  isChild: true,
  selectedPet: '',
  selectedCharacter: '',
  currentMonth: 1,
  balance: 0,
  investmentBalance: 0,
  monthlyIncome: 0,
  monthlyExpenses: [],
  petHappiness: 100,
  petHealth: 100,
  petLevel: 1,
  currentMonthExtraExpenses: {
    goalDeposits: 0,
    petCare: 0,
  },
  parentLoan: {
    amount: 0,
    reason: '',
  },
  achievements: [],
  usedActions: [],
  totalScore: 0,
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = React.useState<GameState>(() => {
    try {
      const savedState = localStorage.getItem('cooperacaoKidsGameState');
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        // Simple validation to ensure it's not an empty object
        if (parsedState.playerName) {
          return parsedState;
        }
      }
    } catch (error) {
      console.error("Could not load game state from localStorage", error);
    }
    return initialGameState;
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('cooperacaoKidsGameState', JSON.stringify(gameState));
    } catch (error) {
      console.error("Could not save game state to localStorage", error);
    }
  }, [gameState]);

  const updateGameState = React.useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  }, []);

  const resetGame = React.useCallback(() => {
    setGameState(initialGameState);
  }, []);

  const contextValue = React.useMemo(() => ({
    gameState,
    updateGameState,
    resetGame
  }), [gameState, updateGameState, resetGame]);

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = React.useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
