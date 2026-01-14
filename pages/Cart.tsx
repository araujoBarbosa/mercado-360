import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../lib/store';
import { Button } from '../components/ui/Button';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { Price } from '../components/product/Price';
import { formatCurrency } from '../lib/utils';

export const Cart = () => {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const shippingCost = total > 99 ? 0 : 25.00;
  const finalTotal = total + shippingCost;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="h-24 w-24 bg-primary-50 rounded-full flex items-center justify-center text-primary-200 mb-6">
          <ShoppingBag size={48} className="text-primary-600" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
        <p className="text-gray-500 max-w-md mb-8">
          Parece que você ainda não adicionou nenhum item. Explore nossa loja e encontre as melhores ofertas.
        </p>
        <Link to="/">
          <Button size="lg" className="gap-2">
            Começar a Comprar <ArrowRight size={18} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 min-h-[calc(100vh-4rem)]">
      <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-8">
        Carrinho de Compras ({items.length})
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-4 p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                {/* Image */}
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <div className="h-24 w-24 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                    <img 
                      src={item.images[0]} 
                      alt={item.name} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-2">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-medium text-gray-900 hover:text-primary-600 line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 capitalize">{item.category}</p>
                    </Link>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                    <QuantitySelector 
                      quantity={item.quantity} 
                      onIncrease={() => updateQuantity(item.id, Math.min(item.quantity + 1, item.stock))}
                      onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                      size="sm"
                    />
                    <div className="text-right">
                       <Price price={item.price * item.quantity} discountPrice={item.discountPrice ? item.discountPrice * item.quantity : undefined} />
                       {item.quantity > 1 && (
                         <span className="text-xs text-gray-400">
                           {formatCurrency(item.discountPrice || item.price)} cada
                         </span>
                       )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link to="/" className="inline-flex items-center text-primary-600 font-medium hover:underline mt-4">
             <ArrowRight className="rotate-180 mr-2" size={16} /> Continuar comprando
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:w-96 shrink-0">
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="font-heading font-bold text-lg text-gray-900 mb-6">Resumo do Pedido</h3>
              
              <div className="space-y-3 mb-6">
                 <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                 </div>
                 <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600 font-medium">Grátis</span>
                    ) : (
                      <span>{formatCurrency(shippingCost)}</span>
                    )}
                 </div>
                 <div className="h-px bg-gray-100 my-2"></div>
                 <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{formatCurrency(finalTotal)}</span>
                 </div>
              </div>

              <Link to="/checkout">
                 <Button className="w-full h-12 text-lg shadow-lg shadow-primary-500/20">
                    Finalizar Compra
                 </Button>
              </Link>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                 <ShieldCheck size={14} />
                 <span>Compra 100% Segura e Garantida</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
