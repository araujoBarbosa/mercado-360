import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, Truck, Package } from 'lucide-react';
import { useOrderStore } from '../lib/store';
import { formatCurrency, cn } from '../lib/utils';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrderStore();
  const order = getOrder(id || '');

  if (!order) {
    return (
        <div className="container mx-auto px-4 py-20 text-center">
            <h2 className="text-xl font-bold mb-4">Pedido não encontrado</h2>
            <Link to="/orders"><Button>Voltar para Meus Pedidos</Button></Link>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 min-h-screen">
      <Link to="/orders" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors">
        <ArrowLeft size={18} className="mr-2" /> Voltar para Meus Pedidos
      </Link>
      
      <div className="flex flex-col lg:flex-row gap-8 items-start">
         <div className="flex-1 space-y-6 w-full">
            
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                   <h1 className="text-2xl font-heading font-bold text-gray-900">Pedido #{order.id}</h1>
                   <p className="text-gray-500 text-sm mt-1">
                     Realizado em {new Date(order.date).toLocaleString('pt-BR')}
                   </p>
                </div>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 self-start sm:self-auto text-sm px-3 py-1">
                   {order.status === 'processing' ? 'Processando' : order.status}
                </Badge>
            </div>

            {/* Items */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Package size={18} /> Itens do Pedido
                    </h3>
                </div>
                <div className="divide-y divide-gray-100">
                    {order.items.map((item) => (
                        <div key={item.id} className="p-4 flex gap-4">
                            <div className="h-20 w-20 bg-gray-100 rounded-lg shrink-0 overflow-hidden border border-gray-200">
                                <img src={item.images[0]} alt="" className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-900 line-clamp-2">{item.name}</h4>
                                <div className="text-sm text-gray-500 mt-1">Quantidade: {item.quantity}</div>
                                <div className="text-primary-600 font-bold mt-2">
                                    {formatCurrency((item.discountPrice || item.price) * item.quantity)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
         </div>

         {/* Sidebar */}
         <div className="lg:w-96 space-y-6 w-full shrink-0">
             
             {/* Summary */}
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                 <h3 className="font-bold text-gray-900 mb-4">Resumo Financeiro</h3>
                 <div className="space-y-3 text-sm">
                     <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>{formatCurrency(order.total - order.shippingCost)}</span>
                     </div>
                     <div className="flex justify-between text-gray-600">
                        <span>Frete</span>
                        <span>{formatCurrency(order.shippingCost)}</span>
                     </div>
                     <div className="h-px bg-gray-100 my-2"></div>
                     <div className="flex justify-between text-lg font-bold text-gray-900">
                        <span>Total Pago</span>
                        <span>{formatCurrency(order.total)}</span>
                     </div>
                 </div>
             </div>

             {/* Shipping Info */}
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                 <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                     <MapPin size={18} /> Endereço de Entrega
                 </h3>
                 <div className="text-sm text-gray-600 leading-relaxed">
                     <p className="font-medium text-gray-900">{order.shippingAddress.fullName}</p>
                     <p>{order.shippingAddress.street}, {order.shippingAddress.number}</p>
                     <p>{order.shippingAddress.neighborhood}</p>
                     <p>{order.shippingAddress.city} - {order.shippingAddress.state}</p>
                     <p>{order.shippingAddress.zipCode}</p>
                 </div>
             </div>

             {/* Payment Info */}
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                 <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                     <CreditCard size={18} /> Pagamento
                 </h3>
                 <div className="text-sm text-gray-600">
                     <p className="capitalize">Método: {order.paymentMethod.replace('_', ' ')}</p>
                     <p className="text-green-600 font-medium mt-1">Pagamento Aprovado</p>
                 </div>
             </div>

             <Button variant="outline" className="w-full">
                Precisa de ajuda?
             </Button>

         </div>
      </div>
    </div>
  );
};
