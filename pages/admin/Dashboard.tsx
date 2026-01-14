import React from 'react';
import { DollarSign, Package, ShoppingBag, Users, TrendingUp, Store } from 'lucide-react';
import { useOrderStore, useProductStore, useAdminStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';

export const AdminDashboard = () => {
  const { orders } = useOrderStore();
  const { products } = useProductStore();
  const { users } = useAdminStore();

  const totalGMV = orders.reduce((acc, order) => acc + order.total, 0);
  const totalOrders = orders.length;
  const activeProducts = products.filter(p => p.active).length;
  const totalSellers = users.filter(u => u.role === 'seller').length;
  const activeSellers = users.filter(u => u.role === 'seller' && u.status === 'active').length;

  const stats = [
    { label: 'GMV Total', value: formatCurrency(totalGMV), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Pedidos Totais', value: totalOrders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Sellers Ativos', value: `${activeSellers}/${totalSellers}`, icon: Store, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Produtos Ativos', value: activeProducts, icon: Package, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-gray-900">Visão Geral</h1>
        <p className="text-gray-500">Métricas globais da plataforma Mercado 360°.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
             <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
             </div>
             <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Platform Growth */}
         <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp size={20} className="text-primary-600" /> Crescimento da Plataforma
            </h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400">
               [Gráfico de Novos Usuários/Vendas]
            </div>
         </div>
         
         {/* Recent Sellers */}
         <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Users size={20} className="text-primary-600" /> Novos Sellers
            </h3>
            <div className="space-y-4">
               {users.filter(u => u.role === 'seller').slice(0, 5).map((seller) => (
                 <div key={seller.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                            {seller.name.charAt(0)}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">{seller.storeName || seller.name}</p>
                            <p className="text-xs text-gray-500">{seller.email}</p>
                        </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        seller.status === 'active' ? 'bg-green-100 text-green-700' :
                        seller.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                    }`}>
                        {seller.status === 'active' ? 'Ativo' : seller.status === 'pending' ? 'Pendente' : 'Suspenso'}
                    </span>
                 </div>
               ))}
               {users.filter(u => u.role === 'seller').length === 0 && (
                   <p className="text-gray-500 text-sm">Nenhum seller cadastrado.</p>
               )}
            </div>
         </div>
      </div>
    </div>
  );
};
