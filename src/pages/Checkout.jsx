import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ShoppingBag, ChevronLeft } from 'lucide-react';

export function Checkout() {
  const navigate = useNavigate();
  const { cart, selectedSize, getCartTotal, placeOrder } = useOrder();
  
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    endereco: '',
    observacao: '',
    pagamento: 'PIX'
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFinalizarPedido = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }
    
    setStatus('loading');

    try {
      const order = await placeOrder(formData);
      navigate('/sucesso', { state: { orderId: order.numeroPedido || order.id } });
    } catch (e) {
      if (e.message === "ESTOQUE_ESGOTADO") {
        alert("Ops! Alguns produtos do seu pedido acabaram de esgotar e foram removidos do seu carrinho. Verifique seu carrinho e tente novamente.");
      } else {
        alert("Erro ao enviar pedido.");
      }
      setStatus('idle');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-4">
        <h2 className="text-2xl font-bold">Carrinho Vazio</h2>
        <Button onClick={() => navigate('/menu')}>Voltar ao Cardápio</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8 pb-24">
      <div className="flex items-center gap-4 border-b pb-4">
        <button onClick={() => navigate('/menu')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Amauri Lanches e Refeições</h1>
          <p className="text-gray-500">Finalização do Pedido</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Resumo (Tamanho {selectedSize})</h2>
            <ul className="space-y-2 mb-4">
              {cart.map(item => (
                <li key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">• {item.nome}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-gray-100 flex justify-between items-center font-bold text-lg">
              <span>Total:</span>
              <span className="text-orange-600">R$ {getCartTotal().toFixed(2)}</span>
            </div>
          </section>
        </div>

        <form onSubmit={handleFinalizarPedido} className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-semibold">Dados da Entrega</h2>
            <Input 
              label="Nome Completo" 
              name="nome"
              required 
              value={formData.nome}
              onChange={handleChange}
              placeholder="Ex: João da Silva"
            />
            <Input 
              label="Telefone para Contato" 
              name="telefone"
              required 
              value={formData.telefone}
              onChange={handleChange}
              placeholder="Ex: (83) 99999-9999"
            />
            <Input 
              label="Endereço de Entrega" 
              name="endereco"
              required 
              value={formData.endereco}
              onChange={handleChange}
              placeholder="Rua, Número, Bairro"
            />
            <Input 
              label="Observações (Opcional)" 
              name="observacao"
              value={formData.observacao}
              onChange={handleChange}
              placeholder="Ex: Sem cebola, troco para R$50..."
            />
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-semibold">Forma de Pagamento</h2>
            <div className="space-y-2">
              {['PIX', 'CARTÃO', 'DINHEIRO', 'PRAZO'].map(forma => (
                <label key={forma} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${formData.pagamento === forma ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <input 
                    type="radio" 
                    name="pagamento" 
                    value={forma} 
                    checked={formData.pagamento === forma}
                    onChange={handleChange}
                    className="mr-3 text-orange-600 focus:ring-orange-500" 
                  />
                  <span className="font-medium text-gray-700">{forma}</span>
                </label>
              ))}
            </div>
          </section>

          <Button 
            type="submit" 
            className="w-full h-14 text-lg" 
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Processando...' : 'Finalizar Pedido'}
          </Button>
        </form>
      </div>
    </div>
  );
}
