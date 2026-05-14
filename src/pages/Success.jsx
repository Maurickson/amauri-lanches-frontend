import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { Button } from '../components/Button';
import { CheckCircle } from 'lucide-react';

export function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useOrder();
  
  const orderId = location.state?.orderId || '000';

  useEffect(() => {
    // Limpa o carrinho quando chega na tela de sucesso
    clearCart();
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-3">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Pedido Confirmado!</h1>
          <p className="text-gray-500">Seu pedido foi recebido pela cozinha e logo começará a ser preparado.</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
          <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold mb-1">Número do Pedido</p>
          <p className="text-4xl font-black text-orange-600">#{orderId}</p>
        </div>

        <div className="pt-4">
          <Button 
            onClick={() => navigate('/menu')} 
            className="w-full h-12"
          >
            Voltar para o Início
          </Button>
        </div>
      </div>
    </div>
  );
}
