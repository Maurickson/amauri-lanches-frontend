import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import {
  BarChart3,
  DollarSign,
  CreditCard,
  Banknote,
  Wallet,
  Calendar,
  Clock,
  MapPin,
  Utensils,
  Phone,
  Trash2,
  ArchiveX,
  Smartphone,
  Settings,
  ChefHat,
  LogOut
} from 'lucide-react';

export function HistoryDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { fetchOrderHistory, clearAllHistory, clearRecentHistory } = useOrder();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtroPagamento, setFiltroPagamento] = useState('TODOS');

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchOrderHistory();
      setHistory(data);
      setLoading(false);
    };
    loadData();
  }, [fetchOrderHistory]);

  const handleClearAll = async () => {
    if (window.confirm("ATENÇÃO: Você está prestes a apagar TODO o histórico de pedidos (incluindo o faturamento de meses anteriores). Esta ação não pode ser desfeita. Tem certeza?")) {
      setLoading(true);
      const success = await clearAllHistory();
      if (success) {
        setHistory([]);
      } else {
        alert("Erro ao limpar histórico.");
      }
      setLoading(false);
    }
  };

  const handleClearRecent = async () => {
    if (window.confirm("Você está prestes a limpar o histórico apenas dos pedidos finalizados de HOJE. Tem certeza?")) {
      setLoading(true);
      const success = await clearRecentHistory();
      if (success) {
        const data = await fetchOrderHistory();
        setHistory(data);
      } else {
        alert("Erro ao limpar histórico recente.");
      }
      setLoading(false);
    }
  };

  // Funções auxiliares para datas
  const isToday = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  const isThisWeek = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    // Encontrar segunda-feira dessa semana
    const day = today.getDay(); // 0 = Dom, 1 = Seg
    const diffToMonday = today.getDate() - day + (day === 0 ? -6 : 1);
    const startOfWeek = new Date(today.setDate(diffToMonday));
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    return date >= startOfWeek && date <= endOfWeek;
  };

  const isThisMonth = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    return date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  // Cálculos de Quentinhas
  const quentinhasHoje = history.filter(o => isToday(o.dataCriacao)).length;
  const quentinhasSemana = history.filter(o => isThisWeek(o.dataCriacao)).length;
  const quentinhasMes = history.filter(o => isThisMonth(o.dataCriacao)).length;

  // Cálculos Financeiros do Dia
  const pedidosHoje = history.filter(o => isToday(o.dataCriacao));
  const totalGeral = pedidosHoje.reduce((acc, o) => acc + o.total, 0);
  const totalPix = pedidosHoje.filter(o => o.pagamento === 'PIX').reduce((acc, o) => acc + o.total, 0);
  const totalPrazo = pedidosHoje.filter(o => o.pagamento === 'PRAZO').reduce((acc, o) => acc + o.total, 0);
  const totalDinheiro = pedidosHoje.filter(o => o.pagamento === 'DINHEIRO').reduce((acc, o) => acc + o.total, 0);
  const totalCartao = pedidosHoje.filter(o => o.pagamento === 'CARTÃO').reduce((acc, o) => acc + o.total, 0);

  // Cálculos Financeiros da Semana
  const pedidosSemana = history.filter(o => isThisWeek(o.dataCriacao));
  const totalGeralSemana = pedidosSemana.reduce((acc, o) => acc + o.total, 0);
  const totalPixSemana = pedidosSemana.filter(o => o.pagamento === 'PIX').reduce((acc, o) => acc + o.total, 0);
  const totalPrazoSemana = pedidosSemana.filter(o => o.pagamento === 'PRAZO').reduce((acc, o) => acc + o.total, 0);
  const totalDinheiroSemana = pedidosSemana.filter(o => o.pagamento === 'DINHEIRO').reduce((acc, o) => acc + o.total, 0);
  const totalCartaoSemana = pedidosSemana.filter(o => o.pagamento === 'CARTÃO').reduce((acc, o) => acc + o.total, 0);

  // Cálculos Financeiros do Mês
  const pedidosMes = history.filter(o => isThisMonth(o.dataCriacao));
  const totalGeralMes = pedidosMes.reduce((acc, o) => acc + o.total, 0);
  const totalPixMes = pedidosMes.filter(o => o.pagamento === 'PIX').reduce((acc, o) => acc + o.total, 0);
  const totalPrazoMes = pedidosMes.filter(o => o.pagamento === 'PRAZO').reduce((acc, o) => acc + o.total, 0);
  const totalDinheiroMes = pedidosMes.filter(o => o.pagamento === 'DINHEIRO').reduce((acc, o) => acc + o.total, 0);
  const totalCartaoMes = pedidosMes.filter(o => o.pagamento === 'CARTÃO').reduce((acc, o) => acc + o.total, 0);

  const filteredHistory = history.filter(order => {
    if (filtroPagamento === 'TODOS') return true;
    return order.pagamento === filtroPagamento;
  });

  const FaturamentoSection = ({ titulo, total, pix, prazo, dinheiro, cartao }) => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-green-600" />
        {titulo}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-green-600 p-6 rounded-2xl shadow-sm text-white">
          <p className="text-sm font-bold text-green-200 uppercase">Total Geral</p>
          <p className="text-3xl font-black mt-1">R$ {total.toFixed(2)}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase">PIX</p>
            <p className="text-xl font-black text-gray-800">R$ {pix.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase">Cartão</p>
            <p className="text-xl font-black text-gray-800">R$ {cartao.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase">Prazo</p>
            <p className="text-xl font-black text-gray-800">R$ {prazo.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
            <Banknote className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase">Dinheiro</p>
            <p className="text-xl font-black text-gray-800">R$ {dinheiro.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl font-medium text-gray-500">Carregando relatórios...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 pb-20">
      <div className="max-w-7xl mx-auto space-y-8">

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-4 text-gray-900">
            <BarChart3 className="w-10 h-10 text-orange-600" />
            <div>
              <h1 className="text-3xl font-bold">Relatórios e Histórico</h1>
              <p className="text-gray-500">Acompanhamento de vendas e faturamento</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="custom" onClick={() => navigate('/admin')} className="gap-2 bg-purple-600 hover:bg-purple-700 text-white">
              <Settings className="w-5 h-5" />
              Admin
            </Button>
            <Button variant="custom" onClick={() => navigate('/cozinha')} className="gap-2 bg-gray-800 hover:bg-gray-900 text-white">
              <ChefHat className="w-5 h-5" />
              Cozinha
            </Button>
            <Button variant="custom" onClick={logout} className="gap-2 bg-red-600 hover:bg-red-700 text-white border-0 ml-4">
              <LogOut className="w-5 h-5" />
              Sair
            </Button>
          </div>
        </header>

        {/* 1. SEÇÃO DE MÉTRICAS */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-gray-600" />
            Quentinhas Vendidas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase">Hoje</p>
                <p className="text-3xl font-black text-gray-800">{quentinhasHoje}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase">Semana Atual</p>
                <p className="text-3xl font-black text-gray-800">{quentinhasSemana}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase">Neste Mês</p>
                <p className="text-3xl font-black text-gray-800">{quentinhasMes}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Calendar className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        <FaturamentoSection titulo="Faturamento de Hoje" total={totalGeral} pix={totalPix} prazo={totalPrazo} dinheiro={totalDinheiro} cartao={totalCartao} />
        <FaturamentoSection titulo="Faturamento da Semana" total={totalGeralSemana} pix={totalPixSemana} prazo={totalPrazoSemana} dinheiro={totalDinheiroSemana} cartao={totalCartaoSemana} />
        <FaturamentoSection titulo="Faturamento do Mês" total={totalGeralMes} pix={totalPixMes} prazo={totalPrazoMes} dinheiro={totalDinheiroMes} cartao={totalCartaoMes} />

        {/* 2. SEÇÃO DA LISTA DE PEDIDOS */}
        <div className="space-y-4 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-600" />
              Últimos Pedidos Finalizados
            </h2>
            
            <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm overflow-x-auto w-full sm:w-auto">
              {['TODOS', 'PIX', 'CARTÃO', 'PRAZO', 'DINHEIRO'].map(tipo => (
                <button
                  key={tipo}
                  onClick={() => setFiltroPagamento(tipo)}
                  className={`flex-1 sm:flex-none px-4 py-2 text-sm font-bold rounded-md transition-colors ${
                    filtroPagamento === tipo 
                      ? 'bg-orange-100 text-orange-700' 
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tipo}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {filteredHistory.length === 0 ? (
              <div className="p-8 text-center text-gray-500 font-medium">Nenhum pedido encontrado para o filtro selecionado.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm uppercase">
                      <th className="p-4 font-bold">Pedido</th>
                      <th className="p-4 font-bold">Cliente / Endereço</th>
                      <th className="p-4 font-bold">Pagamento</th>
                      <th className="p-4 font-bold">Data/Hora</th>
                      <th className="p-4 font-bold text-right">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredHistory.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <span className="font-black text-gray-800">{order.numeroPedido}</span>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-gray-900">{order.nome}</p>
                          {order.telefone && (
                            <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
                              <Phone className="w-3 h-3" />
                              {order.telefone}
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                            <MapPin className="w-3 h-3" />
                            {order.endereco}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${order.pagamento === 'PIX' ? 'bg-blue-100 text-blue-800' :
                              order.pagamento === 'PRAZO' ? 'bg-purple-100 text-purple-800' :
                                'bg-emerald-100 text-emerald-800'
                            }`}>
                            {order.pagamento}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-gray-600 font-medium">
                          {new Date(order.dataCriacao).toLocaleDateString('pt-BR')} às {new Date(order.dataCriacao).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="p-4 text-right">
                          <span className="font-black text-gray-900">R$ {Number(order.total).toFixed(2)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* 3. ÁREA DE PERIGO */}
        <div className="space-y-4 pt-8">
          <h2 className="text-xl font-bold text-red-600 flex items-center gap-2">
            <Trash2 className="w-5 h-5" />
            Gerenciamento de Dados
          </h2>
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-1">
              <h3 className="font-bold text-red-800">Limpeza de Histórico</h3>
              <p className="text-sm text-red-600">Atenção: A remoção de dados não pode ser desfeita. Eles serão apagados permanentemente do banco de dados.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button 
                onClick={handleClearRecent}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-white text-red-600 border border-red-200 hover:bg-red-50 hover:border-red-300 font-bold rounded-lg transition-colors shadow-sm text-sm"
              >
                <ArchiveX className="w-4 h-4" />
                Limpar Pedidos de Hoje
              </button>
              <button 
                onClick={handleClearAll}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors shadow-sm text-base"
              >
                <Trash2 className="w-5 h-5" />
                Limpar Todo o Histórico
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
