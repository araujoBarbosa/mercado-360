import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { delay } from '../../lib/utils';
import { User } from '../../types';

export const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("As senhas não coincidem.");
      return;
    }

    setIsLoading(true);
    await delay(1500); // Mock API

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      role: 'buyer',
      status: 'active',
      addresses: []
    };
    
    login(newUser);
    setIsLoading(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-heading font-bold text-gray-900">Crie sua conta</h1>
            <p className="text-gray-500 mt-2">Comece a comprar e vender hoje mesmo.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input 
              label="Nome Completo"
              placeholder="Seu nome"
              icon={<UserIcon size={18} />}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            
            <Input 
              label="Email"
              type="email"
              placeholder="seu@email.com"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            
            <Input 
              label="Senha"
              type="password"
              placeholder="Mínimo 6 caracteres"
              icon={<Lock size={18} />}
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              minLength={6}
              required
            />

            <Input 
              label="Confirmar Senha"
              type="password"
              placeholder="Repita a senha"
              icon={<CheckCircle size={18} />}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              minLength={6}
              required
            />

            <Button type="submit" className="w-full h-12 text-lg shadow-lg shadow-primary-500/20" isLoading={isLoading}>
              Criar Conta <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            Já tem uma conta?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700">
              Entrar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};