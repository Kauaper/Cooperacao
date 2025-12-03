import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface ExpenseItem {
  id: string;
  name: string;
  price: number;
  description?: string;
}

interface ExpenseItemSelectorProps {
  category: string;
  maxAmount: number;
  onClose: () => void;
  onConfirm: (selectedItems: ExpenseItem[], totalValue: number) => void;
}

export function ExpenseItemSelector({ category, maxAmount, onClose, onConfirm }: ExpenseItemSelectorProps) {
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);

  const itemsByCategory = {
    necessities: [
      { id: 'school_supplies', name: 'Material escolar', price: 15, description: 'Cadernos, canetas, lápis' },
      { id: 'clothes', name: 'Roupas básicas', price: 25, description: 'Camisetas, calças essenciais' },
      { id: 'shoes', name: 'Calçados', price: 30, description: 'Tênis ou sapatos para o dia a dia' },
      { id: 'hygiene', name: 'Produtos de higiene', price: 12, description: 'Shampoo, sabonete, pasta de dente' },
      { id: 'transport', name: 'Transporte', price: 20, description: 'Passagem de ônibus, combustível' },
      { id: 'books', name: 'Livros didáticos', price: 18, description: 'Livros para os estudos' },
    ],
    wants: [
      { id: 'videogame', name: 'Jogo novo', price: 25, description: 'Último lançamento que você quer' },
      { id: 'candy', name: 'Doces e guloseimas', price: 8, description: 'Chocolate, balas, sorvete' },
      { id: 'toys', name: 'Brinquedos', price: 20, description: 'Action figures, bonecas, jogos' },
      { id: 'trendy_clothes', name: 'Roupas da moda', price: 35, description: 'Peças estilosas e modernas' },
      { id: 'gadgets', name: 'Acessórios tech', price: 40, description: 'Fones, capinhas, carregadores' },
      { id: 'magazines', name: 'Revistas e HQs', price: 12, description: 'Quadrinhos e revistas de interesse' },
      { id: 'sports', name: 'Material esportivo', price: 30, description: 'Equipamentos para hobby esportivo' },
    ],
    friends: [
      { id: 'birthday_gift', name: 'Presente de aniversário', price: 20, description: 'Gift para o amigo especial' },
      { id: 'cinema', name: 'Cinema com amigos', price: 15, description: 'Ingresso + pipoca' },
      { id: 'snacks_out', name: 'Lanche na escola', price: 10, description: 'Lanche com os colegas' },
      { id: 'party_clothes', name: 'Roupa para festa', price: 25, description: 'Look especial para evento' },
      { id: 'group_gift', name: 'Presente coletivo', price: 12, description: 'Vaquinha para presente' },
      { id: 'outing', name: 'Passeio em grupo', price: 18, description: 'Parque, shopping, diversão' },
    ],
    emergency: [
      { id: 'broken_item', name: 'Reparar algo quebrado', price: 15, description: 'Conserto de objeto importante' },
      { id: 'lost_money', name: 'Dinheiro perdido', price: 10, description: 'Reposição de valor perdido' },
      { id: 'urgent_medicine', name: 'Remédio urgente', price: 12, description: 'Medicamento necessário' },
      { id: 'school_fine', name: 'Taxa escolar imprevista', price: 20, description: 'Cobrança inesperada da escola' },
      { id: 'transport_extra', name: 'Transporte extra', price: 8, description: 'Corrida de emergência' },
      { id: 'phone_credit', name: 'Crédito do celular', price: 15, description: 'Recarga urgente' },
    ]
  };

  const items = itemsByCategory[category as keyof typeof itemsByCategory] || [];

  const getTotalValue = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = items.find(i => i.id === itemId);
      return total + (item?.price || 0);
    }, 0);
  };

  const handleItemToggle = (itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const currentTotal = getTotalValue();
    const isSelected = selectedItems.includes(itemId);

    if (isSelected) {
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    } else {
      if (currentTotal + item.price <= maxAmount) {
        setSelectedItems(prev => [...prev, itemId]);
      }
    }
  };

  const handleConfirm = () => {
    const selectedItemsData = items.filter(item => selectedItems.includes(item.id));
    onConfirm(selectedItemsData, getTotalValue());
  };

  const categoryNames = {
    necessities: 'Necessidades',
    wants: 'Desejos',
    friends: 'Social',
    emergency: 'Emergência'
  };

  const totalValue = getTotalValue();

  return (
    <Card className="w-full shadow-lg border-4 border-primary-dark">
      <CardHeader className="bg-primary-dark text-white rounded-t-lg">
        <CardTitle className="text-xl text-center">
          Escolha itens para: {categoryNames[category as keyof typeof categoryNames]}
        </CardTitle>
        <p className="text-center text-primary-lime">
          Orçamento disponível: R$ {maxAmount} | Selecionado: R$ {totalValue}
        </p>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {items.map((item) => {
            const isSelected = selectedItems.includes(item.id);
            const wouldExceedBudget = !isSelected && (totalValue + item.price) > maxAmount;
            
            return (
              <Card
                key={item.id}
                className={`border-2 transition-all duration-200 ${
                  isSelected 
                    ? 'border-primary-green bg-primary-lime' 
                    : wouldExceedBudget 
                    ? 'border-gray-300 bg-gray-100 opacity-50'
                    : 'border-primary-dark-accent hover:border-primary-cyan'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => handleItemToggle(item.id)}
                      disabled={wouldExceedBudget}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-primary-dark">{item.name}</h4>
                        <span className="font-bold text-primary-green">R$ {item.price}</span>
                      </div>
                      {item.description && (
                        <p className="text-sm text-primary-dark-accent">{item.description}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="border-t pt-4 space-y-4">
          <div className="flex justify-between items-center text-lg">
            <span className="font-bold text-primary-dark">Total selecionado:</span>
            <span className="font-bold text-primary-green">R$ {totalValue.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-primary-dark">Restante do orçamento:</span>
            <span className="font-semibold text-primary-cyan">R$ {(maxAmount - totalValue).toFixed(2)}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleConfirm}
              className="bg-primary-green hover:bg-primary-cyan text-white"
            >
              Confirmar Seleção
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}