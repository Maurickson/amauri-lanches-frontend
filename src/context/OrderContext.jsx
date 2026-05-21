import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

export const OrderContext = createContext();

const API_BASE = 'http://localhost:8080/api';

export function OrderProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [kitchenOrders, setKitchenOrders] = useState([]);
  const [prices, setPrices] = useState({ P: 15.00, G: 20.00 });
  
  // O carrinho e tamanho selecionado ainda ficam no LocalStorage para o cliente não perder se der F5
  const getLocal = (key, initial) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  };
  const [selectedSize, setSelectedSizeState] = useState(() => getLocal('amauri_size', 'P'));

  const setSelectedSize = (val) => {
    setSelectedSizeState(val);
    localStorage.setItem('amauri_size', JSON.stringify(val));
  };

  // --- BUSCAS INICIAIS DA API ---
  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/produtos`);
      const data = await res.json();
      setProducts(data);
    } catch (e) { console.error("Erro ao buscar produtos", e); }
  }, []);

  const fetchPrices = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/configuracoes/precos`);
      const data = await res.json();
      if(data.P && data.G) setPrices({ P: data.P, G: data.G });
    } catch (e) { console.error("Erro ao buscar preços", e); }
  }, []);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/pedidos`);
      const data = await res.json();
      setKitchenOrders(data);
    } catch (e) { console.error("Erro ao buscar pedidos da cozinha", e); }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchPrices();
    fetchOrders();

    // Polling básico para a cozinha sempre atualizar os pedidos (a cada 5 segundos)
    // E também atualiza os produtos para o cliente ver em tempo real se algo esgotar
    const interval = setInterval(() => {
      fetchOrders();
      fetchProducts();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchProducts, fetchPrices, fetchOrders]);

  const updateOrderStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/pedidos/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        // Atualiza a lista local na hora para feedback imediato na tela (Optimistic Update)
        if (newStatus === "FINALIZADO" || newStatus === "ENTREGUE") {
          setKitchenOrders(prev => prev.filter(order => order.id !== id.toString() && order.id !== id));
        } else {
          setKitchenOrders(prev => prev.map(order => 
            (order.id === id.toString() || order.id === id) ? { ...order, status: newStatus } : order
          ));
        }
        return true;
      }
    } catch (e) {
      console.error("Erro ao atualizar status do pedido", e);
      return false;
    }
  };

  // --- ADMIN ACTIONS ---
  const toggleProductActive = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/produtos/${id}/ativo`, { method: 'PUT' });
      if (res.ok) {
        const updatedProduct = await res.json();
        setProducts(products.map(p => p.id === id ? updatedProduct : p));
      }
    } catch (e) { console.error("Erro ao alternar status do produto", e); }
  };

  const updatePrices = async (newPrices) => {
    try {
      await fetch(`${API_BASE}/configuracoes/precos`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPrices)
      });
      setPrices({ P: parseFloat(newPrices.P), G: parseFloat(newPrices.G) });
    } catch (e) { console.error("Erro ao salvar preços", e); }
  };

  const createProduct = async (produto) => {
    try {
      const res = await fetch(`${API_BASE}/produtos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produto)
      });
      if (res.ok) {
        const newProduct = await res.json();
        setProducts([...products, newProduct]);
        return true;
      }
    } catch (e) { console.error("Erro ao criar produto", e); return false; }
  };

  const updateProduct = async (id, produto) => {
    try {
      const res = await fetch(`${API_BASE}/produtos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produto)
      });
      if (res.ok) {
        const updatedProduct = await res.json();
        setProducts(products.map(p => p.id === id ? updatedProduct : p));
        return true;
      }
    } catch (e) { console.error("Erro ao atualizar produto", e); return false; }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/produtos/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
        return true;
      }
    } catch (e) { console.error("Erro ao deletar produto", e); return false; }
  };

  // --- CLIENT ACTIONS ---
  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (!existingItem && product) {
      setCart([...cart, { ...product }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getCartTotal = () => {
    return prices[selectedSize];
  };

  const isProductInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  const placeOrder = async (customerData) => {
    // Validação de segurança: Verifica se algum item do carrinho ficou inativo
    const itensInativos = cart.filter(cartItem => {
      const produtoAtualizado = products.find(p => p.id === cartItem.id);
      return !produtoAtualizado || !produtoAtualizado.ativo;
    });

    if (itensInativos.length > 0) {
      // Remove os itens inativos do carrinho automaticamente
      setCart(cart.filter(cartItem => {
        const produtoAtualizado = products.find(p => p.id === cartItem.id);
        return produtoAtualizado && produtoAtualizado.ativo;
      }));
      throw new Error("ESTOQUE_ESGOTADO");
    }

    // Monta o objeto para a API
    const orderData = {
      nomeCliente: customerData.nome,
      enderecoEntrega: customerData.endereco,
      telefoneContato: customerData.telefone,
      observacao: customerData.observacao,
      tamanhoQuentinha: selectedSize,
      total: getCartTotal(),
      status: "RECEBIDO",
      formaPagamento: customerData.pagamento,
      itens: cart.map(item => ({ produto: { id: item.id } }))
    };

    try {
      const res = await fetch(`${API_BASE}/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const savedOrder = await res.json();
      
      // Atualiza a cozinha manualmente logo após criar
      fetchOrders();
      
      return savedOrder;
    } catch (e) {
      console.error("Erro ao criar pedido", e);
      throw e;
    }
  };

  const clearCart = () => {
    setCart([]);
    setSelectedSize('P');
  };

  const fetchOrderHistory = async () => {
    try {
      const res = await fetch(`${API_BASE}/pedidos/historico`);
      if (res.ok) {
        return await res.json();
      }
      return [];
    } catch (e) {
      console.error("Erro ao buscar historico", e);
      return [];
    }
  };

  const clearAllHistory = async () => {
    try {
      const res = await fetch(`${API_BASE}/pedidos/historico/todos`, { method: 'DELETE' });
      return res.ok;
    } catch (e) {
      console.error("Erro ao limpar todo histórico", e);
      return false;
    }
  };

  const clearRecentHistory = async () => {
    try {
      const res = await fetch(`${API_BASE}/pedidos/historico/recentes`, { method: 'DELETE' });
      return res.ok;
    } catch (e) {
      console.error("Erro ao limpar histórico recente", e);
      return false;
    }
  };

  return (
    <OrderContext.Provider value={{
      products,
      cart,
      prices,
      kitchenOrders,
      selectedSize,
      setSelectedSize,
      toggleProductActive,
      updatePrices,
      createProduct,
      updateProduct,
      deleteProduct,
      addToCart,
      removeFromCart,
      isProductInCart,
      getCartTotal,
      placeOrder,
      updateOrderStatus,
      clearCart,
      fetchOrderHistory,
      clearAllHistory,
      clearRecentHistory
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
