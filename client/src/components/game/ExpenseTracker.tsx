
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ExpenseTrackerProps {
  currentMonth: number;
  monthlyExpenses: {
    pet: number;
    personal: number;
    friends: number;
    investments: number;
    emergencies: number;
  }[];
}

export function ExpenseTracker({ currentMonth, monthlyExpenses }: ExpenseTrackerProps) {
  if (currentMonth <= 1) {
    return null;
  }

  const currentExpenses = monthlyExpenses[currentMonth - 2]; // -1 for index, -1 for current vs last month
  const previousExpenses = monthlyExpenses[currentMonth - 3];

  if (!currentExpenses && !previousExpenses) {
    return null;
  }

  const categories = [
    { key: 'pet', label: 'Cuidados Pet', color: 'bg-primary-green' },
    { key: 'personal', label: 'Pessoais', color: 'bg-primary-cyan' },
    { key: 'friends', label: 'Social', color: 'bg-primary-lime' },
    { key: 'investments', label: 'Investimentos', color: 'bg-primary-dark' },
    { key: 'emergencies', label: 'Emergências', color: 'bg-primary-dark-accent' },
  ];

  const getMaxValue = () => {
    const allValues = monthlyExpenses.flatMap(month => Object.values(month));
    return Math.max(...allValues, 50);
  };

  const maxValue = getMaxValue();

  return (
    <Card className="w-full shadow-lg border-4 border-primary-dark">
      <CardHeader className="bg-primary-dark text-white rounded-t-lg">
        <CardTitle className="text-xl text-center">
          Histórico de Gastos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {categories.map(category => {
            const currentValue = currentExpenses?.[category.key as keyof typeof currentExpenses] || 0;
            const previousValue = previousExpenses?.[category.key as keyof typeof previousExpenses] || 0;
            const currentPercent = (currentValue / maxValue) * 100;
            const previousPercent = (previousValue / maxValue) * 100;
            const change = currentValue - previousValue;

            return (
              <div key={category.key} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-primary-dark">{category.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">R$ {currentValue.toFixed(2)}</span>
                    {change !== 0 && previousExpenses && (
                      <span className={`text-sm ${change > 0 ? 'text-red-600' : 'text-primary-green'}`}>
                        ({change > 0 ? '+' : ''}R$ {change.toFixed(2)})
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="relative">
                  {/* Barra do mês anterior (fundo) */}
                  {previousValue > 0 && (
                    <div 
                      className="absolute h-6 bg-gray-300 rounded-lg opacity-50"
                      style={{ width: `${previousPercent}%` }}
                    />
                  )}
                  
                  {/* Barra do mês atual */}
                  <div 
                    className={`h-6 ${category.color} rounded-lg transition-all duration-1000 flex items-center px-2`}
                    style={{ width: `${currentPercent}%` }}
                  >
                    {currentValue > 0 && (
                      <span className="text-xs text-white font-bold">
                        {currentValue.toFixed(0)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t-2 border-primary-dark">
          <div className="flex justify-between items-center">
            <span className="font-bold text-lg text-primary-dark">Total do Mês:</span>
            <span className="font-bold text-xl text-primary-dark">
              R$ {currentExpenses ? Object.values(currentExpenses).reduce((sum, val) => sum + val, 0).toFixed(2) : '0.00'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
