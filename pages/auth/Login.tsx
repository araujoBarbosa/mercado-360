import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { delay } from '../../lib/utils';
import { User } from '../../types';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock API Call
    await delay(1500);

    if (formData.email && formData.password.length >= 6) {
      // Mock User
      const mockUser: User = {
        id: 'u1',
        name: 'Usuário Demo',
        email: formData.email,
        role: 'buyer',
        status: 'active',
        addresses: [] // In a real app this comes from DB
      };
      
      login(mockUser);
      setIsLoading(false);
      navigate(from, { replace: true });
    } else {
      setError('Credenciais inválidas. Tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-2xl">
                M
              </div>
            </Link>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Bem-vindo de volta</h1>
            <p className="text-gray-500 mt-2">Entre para acessar seus pedidos e ofertas.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input 
              label="Email"
              type="email"
              placeholder="seu@email.com"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            
            <div>
              <Input 
                label="Senha"
                type="password"
                placeholder="••••••••"
                icon={<Lock size={18} />}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
              <div className="flex justify-end mt-1">
                <Link to="/forgot-password" className="text-xs font-medium text-primary-600 hover:text-primary-700">
                  Esqueceu a senha?
                </Link>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full h-12 text-lg shadow-lg shadow-primary-500/20" isLoading={isLoading}>
              Entrar <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            Não tem uma conta?{' '}
            <Link to="/register" className="font-bold text-primary-600 hover:text-primary-700">
              Cadastre-se grátis
            </Link>
          </div>
        </div>
        
        {/* Footer / Social Proof Mock */}
        <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
          <p className="text-xs text-gray-400">Protegido por reCAPTCHA e sujeito à Política de Privacidade.</p>
        </div>
      </div>
    </div>
  );
};