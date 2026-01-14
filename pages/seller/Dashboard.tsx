import React from 'react';
import { DollarSign, Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { useOrderStore, useProductStore, useAuthStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';

export const SellerDashboard = () => {
  const { user } = useAuthStore();
  const { orders } = useOrderStore(); // In real app, filter by sellerId
  const { getSellerProducts } = useProductStore();

  // Mock data simulation - Filtering data for the "current seller"
  // Assuming the user.id is the sellerId for simplicity or using a fixed mock sellerId 's1'
  const sellerId = user?.id || 's1'; 
  const products = getSellerProducts(sellerId);
  const totalSales = orders.reduce((acc, order) => acc + order.total, 0); // Simplified total
  const totalOrders = orders.length;
  
  const stats = [
    { label: 'Vendas Totais', value: formatCurrency(totalSales), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Pedidos', value: totalOrders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Produtos Ativos', value: products.filter(p => p.active).length, icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Ticket Médio', value: formatCurrency(totalOrders > 0 ? totalSales / totalOrders : 0), icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-gray-900">Visão Geral</h1>
        <p className="text-gray-500">Acompanhe o desempenho da sua loja em tempo real.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
             <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
             </div>
             <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
             </div>
          </div>
        ))}
      </div>

      {/* Recent Activity / Chart Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Desempenho de Vendas</h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400">
               [Gráfico de Vendas Semanal Mock]
            </div>
         </div>
         
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Produtos Mais Vendidos</h3>
            <div className="space-y-4">
               {products.slice(0, 4).map((product, i) => (
                 <div key={i} className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                       <img src={product.images[0]} className="h-full w-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 min-w-0">
                       <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                       <p className="text-xs text-gray-500">{formatCurrency(product.price)}</p>
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                       Top {i + 1}
                    </span>
                 </div>
               ))}
               {products.length === 0 && <p className="text-sm text-gray-500 text-center">Nenhum produto cadastrado.</p>}
            </div>
         </div>
      </div>
    </div>
  );
};
