import React from 'react';
import { Package, Search } from 'lucide-react';
import { useOrderStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';
import { Badge } from '../../components/ui/Badge';
import { OrderStatus } from '../../types';

export const AdminOrders = () => {
  const { orders } = useOrderStore();

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
       case 'pending': return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">Pendente</Badge>;
       case 'processing': return <Badge variant="secondary" className="bg-blue-100 text-blue-700">Processando</Badge>;
       case 'shipped': return <Badge variant="secondary" className="bg-purple-100 text-purple-700">Enviado</Badge>;
       case 'delivered': return <Badge variant="secondary" className="bg-green-100 text-green-700">Entregue</Badge>;
       default: return <Badge variant="secondary">Cancelado</Badge>;
    }
 };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
         <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Todos os Pedidos</h1>
            <p className="text-gray-500">Visão global das transações da plataforma.</p>
         </div>
         <div className="relative w-full sm:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
             <input 
                type="text" 
                placeholder="Buscar por ID ou Cliente" 
                className="w-full pl-10 h-10 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
             />
         </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                     <th className="px-6 py-4 font-semibold">ID</th>
                     <th className="px-6 py-4 font-semibold">Data</th>
                     <th className="px-6 py-4 font-semibold">Cliente</th>
                     <th className="px-6 py-4 font-semibold">Itens</th>
                     <th className="px-6 py-4 font-semibold">Total</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                     <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-mono text-sm text-gray-900">#{order.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                           {new Date(order.date).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                           <div>
                               <p className="font-medium">{order.shippingAddress.fullName}</p>
                               <p className="text-xs text-gray-500">{order.shippingAddress.city} - {order.shippingAddress.state}</p>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                           {order.items.length}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                           {formatCurrency(order.total)}
                        </td>
                        <td className="px-6 py-4">
                           {getStatusBadge(order.status)}
                        </td>
                     </tr>
                  ))}
                  {orders.length === 0 && (
                      <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-gray-500">Nenhum pedido encontrado.</td>
                      </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
