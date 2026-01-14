import React from 'react';
import { Eye, Trash2, Ban, CheckCircle } from 'lucide-react';
import { useProductStore } from '../../lib/store';
import { formatCurrency } from '../../lib/utils';
import { Badge } from '../../components/ui/Badge';

export const AdminProducts = () => {
  const { products, updateProduct, deleteProduct } = useProductStore();

  const toggleActive = (id: string, currentStatus: boolean) => {
    updateProduct(id, { active: !currentStatus });
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir permanentemente este produto?')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="space-y-6">
      <div>
         <h1 className="text-2xl font-heading font-bold text-gray-900">Moderação de Produtos</h1>
         <p className="text-gray-500">Gerencie todos os produtos cadastrados na plataforma.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                     <th className="px-6 py-4 font-semibold">Produto</th>
                     <th className="px-6 py-4 font-semibold">Vendedor</th>
                     <th className="px-6 py-4 font-semibold">Preço</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">Ações</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {products.map((product) => (
                     <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="h-12 w-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                                 <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                              </div>
                              <div className="min-w-0 max-w-xs">
                                 <p className="font-medium text-gray-900 truncate">{product.name}</p>
                                 <p className="text-xs text-gray-500 capitalize">{product.category}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                           <span className="font-mono text-xs text-gray-400">ID: {product.sellerId}</span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                           {formatCurrency(product.price)}
                        </td>
                        <td className="px-6 py-4">
                            <Badge variant={product.active ? 'default' : 'secondary'} className={product.active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                                {product.active ? 'Ativo' : 'Inativo'}
                            </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => toggleActive(product.id, product.active)}
                                className={`p-2 rounded-lg transition-colors ${product.active ? 'text-orange-500 hover:bg-orange-50' : 'text-green-600 hover:bg-green-50'}`}
                                title={product.active ? "Desativar" : "Ativar"}
                              >
                                 {product.active ? <Ban size={16} /> : <CheckCircle size={16} />}
                              </button>
                              <button 
                                onClick={() => handleDelete(product.id)}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Excluir"
                              >
                                 <Trash2 size={16} />
                              </button>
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
