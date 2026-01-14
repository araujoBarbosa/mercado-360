import React, { useEffect, useState } from 'react';
import { Timer, ArrowRight, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryRail } from '../components/home/CategoryRail';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { useProductStore } from '../lib/store';
import { delay } from '../lib/utils';
import { useSeo } from '../lib/hooks';
import { APP_CONFIG } from '../lib/config';

export const Home = () => {
  useSeo('Início', 'As melhores ofertas em tecnologia, moda e casa você encontra aqui.');
  
  const { products } = useProductStore(); // Use global store
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API fetch just for loading effect
  useEffect(() => {
    const fetchProducts = async () => {
      await delay(1000); 
      setIsLoading(false);
    };
    fetchProducts();
  }, []);

  // Filter active products only
  const activeProducts = products.filter(p => p.active !== false && p.status !== 'archived');
  const flashDeals = activeProducts.filter(p => !!p.discountPrice).slice(0, 4);
  const recommended = activeProducts.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroBanner />
      
      <CategoryRail />

      <main className="container mx-auto px-4 space-y-12 pb-16">
        
        {/* Value Props */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-gray-100">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-3 rounded-full bg-white text-primary-600 shadow-sm">
                    <Truck size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Frete Grátis</h4>
                    <p className="text-sm text-gray-500">Em compras acima de R$ 99</p>
                </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-3 rounded-full bg-white text-primary-600 shadow-sm">
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Garantia {APP_CONFIG.shortName}</h4>
                    <p className="text-sm text-gray-500">30 dias para devolução</p>
                </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-3 rounded-full bg-white text-primary-600 shadow-sm">
                    <CreditCard size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Até 12x Sem Juros</h4>
                    <p className="text-sm text-gray-500">Cartão de crédito</p>
                </div>
            </div>
        </div>

        {/* Flash Deals Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-heading font-bold text-gray-900">Ofertas Relâmpago</h2>
              <div className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                <Timer size={16} />
                <span>05:23:12</span>
              </div>
            </div>
            <Button variant="ghost" className="hidden sm:flex gap-1 text-primary-600">
              Ver todas <ArrowRight size={16} />
            </Button>
          </div>
          
          <ProductGrid products={flashDeals} isLoading={isLoading} />
        </section>

        {/* Banner Middle */}
        <section className="relative rounded-3xl overflow-hidden bg-gray-900 h-[200px] md:h-[300px] flex items-center">
            <img 
                src="https://images.unsplash.com/photo-1555529733-149c7a00e61c?w=1600&q=80" 
                alt="Ad" 
                className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="relative z-10 p-8 md:p-12 max-w-xl">
                <h3 className="text-3xl font-heading font-bold text-white mb-4">Mês da Tecnologia</h3>
                <p className="text-gray-200 mb-6">Descontos de até 40% em notebooks, periféricos e smart home.</p>
                <Button className="bg-white text-gray-900 hover:bg-gray-100 border-none">
                    Conferir Ofertas
                </Button>
            </div>
        </section>

        {/* Recommended Section */}
        <section>
             <ProductGrid 
                title="Recomendados para você" 
                subtitle="Baseado nas suas últimas pesquisas"
                products={recommended} 
                isLoading={isLoading} 
             />
             <div className="mt-8 flex justify-center">
                <Button variant="outline" size="lg" className="w-full md:w-auto">
                    Carregar mais produtos
                </Button>
             </div>
        </section>

      </main>
    </div>
  );
};