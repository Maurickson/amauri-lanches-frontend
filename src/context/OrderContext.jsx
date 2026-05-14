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
    const interval = setInterval(() => {
      fetchOrders();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchProducts, fetchPrices, fetchOrders]);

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
    // Monta o objeto para a API
    const orderData = {
      nomeCliente: customerData.nome,
      enderecoEntrega: customerData.endereco,
      observacao: customerData.observacao,
      tamanhoQuentinha: selectedSize,
      total: getCartTotal(),
      status: "RECEBIDO",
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
      addToCart,
      removeFromCart,
      isProductInCart,
      getCartTotal,
      placeOrder,
      clearCart
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
