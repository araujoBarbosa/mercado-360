import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Package, ArrowRight, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useOrderStore } from '../lib/store';

export const OrderSuccess = () => {
  const { id } = useParams<{ id: string }>();
  // In a real app we might fetch details here, but for success page visuals usually just ID is enough
  // or we pass state. For now we assume success.

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-lg w-full text-center border border-gray-100 animate-fade-in">
        <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-sm">
          <Check size={40} strokeWidth={3} />
        </div>
        
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">Pedido Confirmado!</h1>
        <p className="text-gray-500 mb-8">
          Obrigado pela sua compra. Enviamos um e-mail de confirmação para você.
        </p>

        <div className="bg-gray-50 rounded-xl p-4 mb-8 border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Número do Pedido</p>
          <p className="text-xl font-mono font-bold text-gray-900 tracking-wider">#{id}</p>
        </div>

        <div className="space-y-3">
          <Link to="/orders" className="block">
            <Button className="w-full h-12 text-lg gap-2">
              <Package size={20} /> Acompanhar Pedido
            </Button>
          </Link>
          <Link to="/" className="block">
            <Button variant="outline" className="w-full h-12 border-gray-200">
              <Home size={18} className="mr-2" /> Voltar para a Loja
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
