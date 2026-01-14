import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, MoreHorizontal } from 'lucide-react';
import { useProductStore, useAuthStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { formatCurrency } from '../../lib/utils';
import { Badge } from '../../components/ui/Badge';

export const SellerProducts = () => {
  const { user } = useAuthStore();
  const { getSellerProducts, deleteProduct } = useProductStore();
  const sellerId = user?.id || 's1';
  const products = getSellerProducts(sellerId);

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-heading font-bold text-gray-900">Meus Produtos</h1>
           <p className="text-gray-500">Gerencie seu catálogo de produtos.</p>
        </div>
        <Link to="/seller/products/new">
           <Button className="gap-2">
             <Plus size={18} /> Novo Produto
           </Button>
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-4">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar produtos por nome, SKU..." 
              className="w-full pl-10 h-10 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
         </div>
         <div className="flex gap-2">
             <select className="h-10 px-3 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none">
                <option>Todos os Status</option>
                <option>Ativos</option>
                <option>Rascunhos</option>
             </select>
             <select className="h-10 px-3 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none">
                <option>Categoria</option>
             </select>
         </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                     <th className="px-6 py-4 font-semibold">Produto</th>
                     <th className="px-6 py-4 font-semibold">Preço</th>
                     <th className="px-6 py-4 font-semibold">Estoque</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">Ações</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {products.length === 0 ? (
                     <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                           Você ainda não cadastrou nenhum produto.
                        </td>
                     </tr>
                  ) : (
                     products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <div className="h-12 w-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                                    <img src={product.images[0]} alt="" className="h-full w-full object-cover" />
                                 </div>
                                 <div className="min-w-0 max-w-xs">
                                    <p className="font-medium text-gray-900 truncate">{product.name}</p>
                                    <p className="text-xs text-gray-500">{product.category}</p>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-sm text-gray-600">
                              {product.discountPrice ? (
                                 <div>
                                    <span className="text-gray-900 font-medium">{formatCurrency(product.discountPrice)}</span>
                                    <span className="text-xs text-gray-400 line-through ml-2">{formatCurrency(product.price)}</span>
                                 </div>
                              ) : (
                                 formatCurrency(product.price)
                              )}
                           </td>
                           <td className="px-6 py-4 text-sm text-gray-600">
                              {product.stock} un.
                           </td>
                           <td className="px-6 py-4">
                              <Badge variant={product.active ? 'default' : 'secondary'} className={product.active ? "bg-green-100 text-green-700 hover:bg-green-200 border-green-200" : "bg-gray-100 text-gray-600"}>
                                 {product.active ? 'Ativo' : 'Inativo'}
                              </Badge>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 <Link to={`/seller/products/edit/${product.id}`}>
                                    <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                                       <Edit size={16} />
                                    </button>
                                 </Link>
                                 <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 size={16} />
                                 </button>
                              </div>
                           </td>
                        </tr>
                     ))
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
