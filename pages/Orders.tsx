import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Clock, CheckCircle2, Truck, XCircle } from 'lucide-react';
import { useOrderStore } from '../lib/store';
import { formatCurrency, cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { OrderStatus } from '../types';

const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const styles = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const labels = {
    pending: "Pendente",
    processing: "Processando",
    shipped: "Enviado",
    delivered: "Entregue",
    cancelled: "Cancelado",
  };

  const icons = {
    pending: Clock,
    processing: Package,
    shipped: Truck,
    delivered: CheckCircle2,
    cancelled: XCircle,
  };

  const Icon = icons[status];

  return (
    <Badge className={cn("gap-1.5 py-1 px-3", styles[status])} variant="secondary">
      <Icon size={14} />
      {labels[status]}
    </Badge>
  );
};

export const Orders = () => {
  const { orders } = useOrderStore();

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
          <Package size={48} />
        </div>
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Sem pedidos ainda</h2>
        <p className="text-gray-500 max-w-md mb-8">
          Você ainda não fez nenhuma compra. Aproveite nossas ofertas e faça seu primeiro pedido!
        </p>
        <Link to="/">
          <Button>Ir para a Loja</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 min-h-screen bg-slate-50">
      <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-8">Meus Pedidos</h1>

      <div className="space-y-4 max-w-4xl mx-auto">
        {orders.map((order) => (
          <Link 
            key={order.id} 
            to={`/order/${order.id}`}
            className="block bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
          >
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="space-y-1">
                   <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-gray-900">#{order.id}</span>
                      <span className="text-gray-400 text-sm">•</span>
                      <span className="text-sm text-gray-500">
                        {new Date(order.date).toLocaleDateString('pt-BR', { 
                            day: '2-digit', month: 'long', year: 'numeric' 
                        })}
                      </span>
                   </div>
                   <div className="text-sm text-gray-500">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <span className="font-bold text-gray-900 text-lg">{formatCurrency(order.total)}</span>
                   <StatusBadge status={order.status} />
                </div>
              </div>

              {/* Items Preview */}
              <div className="flex items-center gap-4 py-4 border-t border-gray-50 overflow-x-auto scrollbar-hide">
                  {order.items.slice(0, 5).map((item) => (
                      <div key={item.id} className="h-16 w-16 bg-gray-50 rounded-lg border border-gray-100 shrink-0 overflow-hidden">
                          <img src={item.images[0]} alt="" className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                      </div>
                  ))}
                  {order.items.length > 5 && (
                      <div className="h-16 w-16 bg-gray-50 rounded-lg border border-gray-100 shrink-0 flex items-center justify-center text-gray-500 font-medium text-sm">
                          +{order.items.length - 5}
                      </div>
                  )}
              </div>
              
              <div className="flex items-center text-primary-600 font-medium text-sm mt-2 group-hover:underline">
                 Ver detalhes do pedido <ChevronRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
