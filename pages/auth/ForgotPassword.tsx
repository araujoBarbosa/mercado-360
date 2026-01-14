import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { delay } from '../../lib/utils';

export const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await delay(1500);
    setIsSent(true);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden p-8 md:p-10">
        
        {!isSent ? (
          <>
            <div className="mb-8">
               <Link to="/login" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-6">
                 <ArrowLeft size={16} className="mr-2" /> Voltar para Login
               </Link>
               <h1 className="text-2xl font-heading font-bold text-gray-900">Recuperar senha</h1>
               <p className="text-gray-500 mt-2">Digite seu email para receber o link de redefinição.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input 
                label="Email"
                type="email"
                placeholder="seu@email.com"
                icon={<Mail size={18} />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button type="submit" className="w-full h-12" isLoading={isLoading}>
                Enviar Link
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
              <Check size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Email enviado!</h2>
            <p className="text-gray-500 mb-8">
              Verifique sua caixa de entrada (e spam) para redefinir sua senha.
            </p>
            <Link to="/login">
               <Button variant="outline" className="w-full">Voltar para Login</Button>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
