import React from 'react';
import { CheckCircle, XCircle, MoreVertical, Store, AlertTriangle } from 'lucide-react';
import { useAdminStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { UserStatus } from '../../types';

export const AdminSellers = () => {
  const { users, updateUserStatus } = useAdminStore();
  const sellers = users.filter(u => u.role === 'seller');

  const handleStatusChange = (id: string, currentStatus: UserStatus) => {
    let newStatus: UserStatus = 'active';
    if (currentStatus === 'active') newStatus = 'suspended';
    else if (currentStatus === 'suspended') newStatus = 'active';
    else if (currentStatus === 'pending') newStatus = 'active';
    
    if (confirm(`Deseja alterar o status para ${newStatus}?`)) {
      updateUserStatus(id, newStatus);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Gerenciar Sellers</h1>
            <p className="text-gray-500">Aprovação e moderação de contas de vendedores.</p>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                     <th className="px-6 py-4 font-semibold">Seller / Loja</th>
                     <th className="px-6 py-4 font-semibold">Email</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">Ações</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {sellers.map((seller) => (
                     <tr key={seller.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                                 {seller.name.charAt(0)}
                              </div>
                              <div>
                                 <p className="font-bold text-gray-900">{seller.storeName || 'Loja sem nome'}</p>
                                 <p className="text-xs text-gray-500">{seller.name}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                           {seller.email}
                        </td>
                        <td className="px-6 py-4">
                           <Badge variant={
                               seller.status === 'active' ? 'default' : 
                               seller.status === 'pending' ? 'secondary' : 'destructive'
                           } className={
                               seller.status === 'active' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                               seller.status === 'pending' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : ''
                           }>
                               {seller.status === 'active' ? 'Ativo' : seller.status === 'pending' ? 'Pendente' : 'Suspenso'}
                           </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                               {seller.status === 'pending' && (
                                   <Button 
                                    size="sm" 
                                    className="bg-green-600 hover:bg-green-700 h-8"
                                    onClick={() => handleStatusChange(seller.id, 'pending')}
                                   >
                                       <CheckCircle size={14} className="mr-1" /> Aprovar
                                   </Button>
                               )}
                               
                               {seller.status === 'active' && (
                                   <Button 
                                    size="sm" 
                                    variant="outline"
                                    className="text-red-600 border-red-200 hover:bg-red-50 h-8"
                                    onClick={() => handleStatusChange(seller.id, 'active')}
                                   >
                                       <XCircle size={14} className="mr-1" /> Suspender
                                   </Button>
                               )}

                               {seller.status === 'suspended' && (
                                   <Button 
                                    size="sm" 
                                    variant="outline"
                                    className="text-green-600 border-green-200 hover:bg-green-50 h-8"
                                    onClick={() => handleStatusChange(seller.id, 'suspended')}
                                   >
                                       <CheckCircle size={14} className="mr-1" /> Reativar
                                   </Button>
                               )}
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
