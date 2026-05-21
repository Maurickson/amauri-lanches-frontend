import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storagedToken = localStorage.getItem('@AmauriLanches:token');

    if (storagedToken) {
      setToken(storagedToken);
      api.defaults.headers.Authorization = `Bearer ${storagedToken}`;
    }
    setLoading(false);
  }, []);

  async function login(loginStr, senha) {
    try {
      const response = await api.post('/auth/login', { login: loginStr, senha });
      const newToken = response.data.token;
      
      setToken(newToken);
      api.defaults.headers.Authorization = `Bearer ${newToken}`;
      localStorage.setItem('@AmauriLanches:token', newToken);
      return true;
    } catch (error) {
      console.error('Erro no login:', error);
      return false;
    }
  }

  function logout() {
    setToken(null);
    delete api.defaults.headers.Authorization;
    localStorage.removeItem('@AmauriLanches:token');
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
