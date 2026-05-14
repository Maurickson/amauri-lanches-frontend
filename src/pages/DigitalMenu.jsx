import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { Utensils, ShoppingBag } from 'lucide-react';

export function DigitalMenu() {
  const navigate = useNavigate();
  const { products, selectedSize, setSelectedSize, prices, addToCart, removeFromCart, isProductInCart, cart } = useOrder();

  const activeProducts = products.filter(p => p.ativo);
  const totalItems = cart.length;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-24">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
          <Utensils className="w-8 h-8 text-orange-600" />
          Cardápio Digital
        </h1>
        <p className="text-gray-500">Monte sua quentinha escolhendo os itens abaixo.</p>
      </div>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4">Escolha o Tamanho:</h2>
        <div className="flex gap-4">
          <label className={`flex-1 p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedSize === 'P' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'}`}>
            <input type="radio" name="size" value="P" className="sr-only" checked={selectedSize === 'P'} onChange={() => setSelectedSize('P')} />
            <div className="text-center">
              <span className="block font-bold text-lg">Pequena</span>
              <span className="text-orange-600 font-semibold">R$ {prices.P.toFixed(2)}</span>
            </div>
          </label>
          <label className={`flex-1 p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedSize === 'G' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'}`}>
            <input type="radio" name="size" value="G" className="sr-only" checked={selectedSize === 'G'} onChange={() => setSelectedSize('G')} />
            <div className="text-center">
              <span className="block font-bold text-lg">Grande</span>
              <span className="text-orange-600 font-semibold">R$ {prices.G.toFixed(2)}</span>
            </div>
          </label>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Itens Disponíveis Hoje</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              isAdmin={false}
              isInCart={isProductInCart(product.id)}
              onAdd={addToCart}
              onRemove={removeFromCart}
            />
          ))}
        </div>
      </section>

      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Tamanho {selectedSize}</p>
              <p className="text-xl font-bold text-gray-900">{totalItems} itens selecionados</p>
            </div>
            <Button onClick={() => navigate('/checkout')} size="lg" className="gap-2">
              <ShoppingBag className="w-5 h-5" />
              Avançar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
