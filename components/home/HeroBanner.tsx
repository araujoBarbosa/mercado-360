import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '../ui/Button';

export const HeroBanner = () => {
  return (
    <div className="relative overflow-hidden bg-gray-900 text-white">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop"
          alt="Banner" 
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-2xl animate-fade-in">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent backdrop-blur-sm border border-accent/20">
            <Zap size={14} className="fill-accent" />
            <span>Nova coleção de Verão</span>
          </div>
          
          <h1 className="mb-6 text-4xl font-heading font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Tecnologia que <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">
              muda o seu dia
            </span>
          </h1>
          
          <p className="mb-8 text-lg text-gray-300 leading-relaxed max-w-lg">
            Encontre os gadgets mais recentes com preços imbatíveis. 
            Entrega flash para todo o Brasil em até 24 horas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gap-2 shadow-lg shadow-primary-500/25">
              Comprar Agora <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm">
              Ver Ofertas
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
