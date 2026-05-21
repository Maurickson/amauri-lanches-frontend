import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { LockKeyhole } from 'lucide-react';

export function Login() {
  const [loginStr, setLoginStr] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErro(false);

    const success = await login(loginStr, senha);

    if (success) {
      const origin = location.state?.from?.pathname || '/admin';
      navigate(origin, { replace: true });
    } else {
      setErro(true);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
            <LockKeyhole className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Acesso Restrito</h1>
          <p className="text-gray-500 text-center">Informe suas credenciais para acessar os painéis de gestão.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input 
            label="Usuário" 
            placeholder="Digite seu usuário" 
            value={loginStr} 
            onChange={(e) => setLoginStr(e.target.value)} 
            required 
          />
          <Input 
            label="Senha" 
            type="password" 
            placeholder="Digite sua senha" 
            value={senha} 
            onChange={(e) => setSenha(e.target.value)} 
            required 
          />
          
          {erro && (
            <p className="text-red-600 text-sm font-medium text-center bg-red-50 py-2 rounded">
              Usuário ou senha incorretos.
            </p>
          )}

          <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
            {loading ? 'Autenticando...' : 'Entrar'}
          </Button>
        </form>
      </div>
    </div>
  );
}
