import React from 'react';
import { useOrder } from '../context/OrderContext';
import { ChefHat, Clock, MapPin } from 'lucide-react';

export function KitchenPanel() {
  const { kitchenOrders } = useOrder();

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex items-center gap-4 text-white pb-6 border-b border-gray-700">
          <ChefHat className="w-10 h-10 text-orange-500" />
          <div>
            <h1 className="text-3xl font-bold">Painel da Cozinha (Contingência)</h1>
            <p className="text-gray-400">Acompanhamento de pedidos em tempo real</p>
          </div>
        </header>

        {kitchenOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-500 space-y-4">
            <Clock className="w-16 h-16 opacity-50" />
            <h2 className="text-2xl font-medium">Nenhum pedido na fila</h2>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {kitchenOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl overflow-hidden shadow-lg border-l-8 border-orange-500 flex flex-col">
                <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                  <span className="font-black text-2xl text-gray-800">#{order.id}</span>
                  <span className="text-sm font-medium text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                    Tamanho {order.size}
                  </span>
                </div>
                
                <div className="p-5 flex-1 space-y-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{order.nome}</h3>
                    <div className="flex items-start gap-2 mt-1 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <p>{order.endereco}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-gray-400 uppercase">Itens:</p>
                    <ul className="space-y-1">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex gap-2 text-gray-800 font-medium">
                          <span className="text-orange-600">•</span>
                          {item.name || item.nome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {order.observacao && (
                    <div className="bg-yellow-50 text-yellow-800 p-3 rounded-lg border border-yellow-200 text-sm font-medium">
                      <span className="block text-xs font-bold uppercase mb-1">Observação:</span>
                      {order.observacao}
                    </div>
                  )}
                </div>

                <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
                  <span className="font-bold text-gray-700">{order.pagamento}</span>
                  <span className="font-black text-orange-600 text-lg">R$ {order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
