import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useSeo } from '../lib/hooks';

export const NotFound = () => {
  useSeo('Página não encontrada');

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
        <AlertCircle size={48} />
      </div>
      
      <h1 className="text-4xl font-heading font-extrabold text-gray-900 mb-2">404</h1>
      <h2 className="text-xl font-medium text-gray-700 mb-4">Página não encontrada</h2>
      
      <p className="text-gray-500 max-w-md mb-8">
        Ops! A página que você está procurando pode ter sido removida ou o link está incorreto.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/">
          <Button size="lg" className="gap-2">
            <Home size={18} /> Ir para Home
          </Button>
        </Link>
        <Link to="/search">
          <Button variant="outline" size="lg" className="gap-2">
            <Search size={18} /> Buscar Produtos
          </Button>
        </Link>
      </div>
    </div>
  );
};