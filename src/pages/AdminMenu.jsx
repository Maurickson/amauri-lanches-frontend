import React from 'react';
import { useOrder } from '../context/OrderContext';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Settings, Save } from 'lucide-react';

export function AdminMenu() {
  const { products, toggleProductActive, prices, updatePrices } = useOrder();
  const [localPrices, setLocalPrices] = React.useState(prices);

  const handlePriceChange = (size, value) => {
    setLocalPrices({ ...localPrices, [size]: value });
  };

  const handleSavePrices = async () => {
    await updatePrices(localPrices);
    alert('Preços atualizados com sucesso!');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Settings className="w-8 h-8 text-orange-600" />
          Gestão do Cardápio
        </h1>
      </div>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Valores Padrão (Quentinhas)</h2>
        <div className="flex items-end gap-4">
          <div className="w-1/3">
            <Input 
              label="Tamanho P (R$)"
              type="number"
              step="0.10"
              value={localPrices.P}
              onChange={(e) => handlePriceChange('P', e.target.value)}
            />
          </div>
          <div className="w-1/3">
            <Input 
              label="Tamanho G (R$)"
              type="number"
              step="0.10"
              value={localPrices.G}
              onChange={(e) => handlePriceChange('G', e.target.value)}
            />
          </div>
          <Button onClick={handleSavePrices} className="gap-2">
            <Save className="w-4 h-4" />
            Salvar Preços
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Itens do Cardápio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              isAdmin={true}
              onToggleActive={toggleProductActive}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
