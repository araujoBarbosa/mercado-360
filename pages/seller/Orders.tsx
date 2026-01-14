import React from 'react';
import { Package, Truck, CheckCircle2, MoreHorizontal, Eye, Filter } from 'lucide-react';
import { useOrderStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';
import { Badge } from '../../components/ui/Badge';
import { OrderStatus } from '../../types';

export const SellerOrders = () => {
  const { orders, updateOrderStatus } = useOrderStore();
  // Filter only relevant orders (mock: all orders for now as we don't have multi-vendor splitting in checkout logic completely yet)
  
  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-heading font-bold text-gray-900">Pedidos Recebidos</h1>
           <p className="text-gray-500">Gerencie e atualize o status dos seus pedidos.</p>
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
               <Filter size={16} /> Filtros
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
               Exportar
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                     <th className="px-6 py-4 font-semibold">Pedido ID</th>
                     <th className="px-6 py-4 font-semibold">Data</th>
                     <th className="px-6 py-4 font-semibold">Cliente</th>
                     <th className="px-6 py-4 font-semibold">Total</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">Ação</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                     <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-mono font-medium text-gray-900">#{order.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                           {new Date(order.date).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                           {order.shippingAddress.fullName}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                           {formatCurrency(order.total)}
                        </td>
                        <td className="px-6 py-4">
                           {getStatusBadge(order.status)}
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex justify-end items-center gap-2 group relative">
                               <select 
                                 value={order.status}
                                 onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                                 className="text-xs border border-gray-200 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                               >
                                  <option value="pending">Pendente</option>
                                  <option value="processing">Processando</option>
                                  <option value="shipped">Enviado</option>
                                  <option value="delivered">Entregue</option>
                                  <option value="cancelled">Cancelar</option>
                               </select>
                           </div>
                        </td>
                     </tr>
                  ))}
                  {orders.length === 0 && (
                     <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                           Nenhum pedido encontrado.
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
