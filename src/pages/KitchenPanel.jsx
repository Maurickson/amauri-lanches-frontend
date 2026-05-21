import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { ChefHat, Clock, MapPin, CheckCircle, Send, Settings, BarChart3, LogOut } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 m-10 bg-red-100 text-red-900 rounded-lg border-2 border-red-500">
          <h1 className="text-2xl font-bold">Erro de Renderização Encontrado!</h1>
          <p className="mt-2 font-medium">Por favor, copie o erro abaixo e envie para o desenvolvedor:</p>
          <pre className="mt-4 p-4 bg-white rounded text-sm overflow-auto">{this.state.error.toString()}</pre>
          <pre className="mt-4 p-4 bg-white rounded text-xs overflow-auto">{this.state.error.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export function KitchenPanel() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { kitchenOrders, updateOrderStatus } = useOrder();

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-700">
            <div className="flex items-center gap-4 text-white">
              <ChefHat className="w-10 h-10 text-orange-500" />
              <div>
                <h1 className="text-3xl font-bold">Painel da Cozinha (Contingência)</h1>
                <p className="text-gray-400">Acompanhamento de pedidos em tempo real</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="custom" onClick={() => navigate('/admin')} className="gap-2 bg-purple-600 hover:bg-purple-700 text-white border-0">
                <Settings className="w-5 h-5" />
                Admin
              </Button>
              <Button variant="custom" onClick={() => navigate('/historico')} className="gap-2 bg-green-600 hover:bg-green-700 text-white border-0">
                <BarChart3 className="w-5 h-5" />
                Relatórios
              </Button>
              <Button variant="custom" onClick={logout} className="gap-2 bg-red-600 hover:bg-red-700 text-white border-0 ml-4">
                <LogOut className="w-5 h-5" />
                Sair
              </Button>
            </div>
          </header>

        {kitchenOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-500 space-y-4">
            <Clock className="w-16 h-16 opacity-50" />
            <h2 className="text-2xl font-medium">Nenhum pedido na fila</h2>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {kitchenOrders.map(order => {
              const isPronto = order.status === "PRONTO";
              
              const borderColor = isPronto ? "border-green-500" : "border-orange-500";
              const headerBg = isPronto ? "bg-green-50" : "bg-gray-50";
              const bulletColor = isPronto ? "text-green-600" : "text-orange-600";
              const priceColor = isPronto ? "text-green-600" : "text-orange-600";

              return (
              <div key={order.id} className={`bg-white rounded-xl overflow-hidden shadow-lg border-l-8 ${borderColor} flex flex-col transition-all`}>
                <div className={`p-4 ${headerBg} border-b flex justify-between items-center`}>
                  <div className="flex items-center gap-3">
                    <span className="font-black text-2xl text-gray-800">{order.numeroPedido || `#${order.id}`}</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${isPronto ? 'bg-green-200 text-green-800' : 'bg-orange-200 text-orange-800'}`}>
                      {isPronto ? 'PRONTO' : 'RECEBIDO'}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-600 bg-gray-200 px-3 py-1 rounded-full">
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
                      {order.items?.map((item, idx) => (
                        <li key={idx} className="flex gap-2 text-gray-800 font-medium">
                          <span className={`${bulletColor}`}>•</span>
                          {item?.name || item?.nome || 'Item sem nome'}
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

                <div className="p-4 bg-gray-50 border-t flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-700">{order.pagamento || 'NA ENTREGA'}</span>
                    <span className={`font-black text-lg ${priceColor}`}>R$ {Number(order.total || 0).toFixed(2)}</span>
                  </div>
                  
                  {!isPronto ? (
                    <button 
                      key="btn-recebido"
                      onClick={() => updateOrderStatus(order.id, 'PRONTO')}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Marcar como Pronto
                    </button>
                  ) : (
                    <button 
                      key="btn-pronto"
                      onClick={() => updateOrderStatus(order.id, 'FINALIZADO')}
                      className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                      Despachar Pedido
                    </button>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
    </ErrorBoundary>
  );
}
