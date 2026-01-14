import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Save, X } from 'lucide-react';
import { useProductStore, useAuthStore, useAdminStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Product } from '../../types';

export const SellerProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuthStore();
  const { addProduct, updateProduct, products } = useProductStore();
  const { categories } = useAdminStore();
  const isEditing = !!id;

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    images: [],
    active: true,
    sellerId: user?.id || 's1'
  });

  useEffect(() => {
    if (isEditing && id) {
      const product = products.find(p => p.id === id);
      if (product) {
        setFormData(product);
      }
    }
  }, [isEditing, id, products]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleImageAdd = () => {
    // Mock image for demo
    const mockImage = `https://images.unsplash.com/photo-1555529733-149c7a00e61c?w=800&q=80`;
    setFormData(prev => ({
      ...prev,
      images: [...(prev.images || []), mockImage]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditing && id) {
      updateProduct(id, formData);
    } else {
      addProduct({
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        rating: 0,
        reviewsCount: 0,
        status: 'published'
      } as Product);
    }
    navigate('/seller/products');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <div className="flex items-center gap-4 mb-6">
          <Link to="/seller/products" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
             <ArrowLeft size={20} className="text-gray-600" />
          </Link>
          <div>
             <h1 className="text-2xl font-heading font-bold text-gray-900">
                {isEditing ? 'Editar Produto' : 'Novo Produto'}
             </h1>
             <p className="text-gray-500">Preencha as informações do seu produto.</p>
          </div>
       </div>

       <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Left Column - Basic Info */}
             <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                   <h3 className="font-bold text-gray-900">Informações Básicas</h3>
                   <Input 
                      label="Nome do Produto" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ex: Fone de Ouvido Bluetooth"
                      required
                   />
                   <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Descrição</label>
                      <textarea 
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={5}
                        className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Descreva as características principais..."
                        required
                      />
                   </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                   <h3 className="font-bold text-gray-900">Preço e Estoque</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input 
                         type="number"
                         label="Preço (R$)" 
                         name="price"
                         value={formData.price}
                         onChange={handleInputChange}
                         required
                         min={0}
                         step="0.01"
                      />
                      <Input 
                         type="number"
                         label="Preço Promocional (Opcional)" 
                         name="discountPrice"
                         value={formData.discountPrice || ''}
                         onChange={handleInputChange}
                         min={0}
                         step="0.01"
                      />
                      <Input 
                         type="number"
                         label="Estoque" 
                         name="stock"
                         value={formData.stock}
                         onChange={handleInputChange}
                         required
                         min={0}
                      />
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Categoria</label>
                        <select 
                           name="category"
                           value={formData.category}
                           onChange={handleInputChange}
                           className="w-full h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                           required
                        >
                           <option value="">Selecione uma categoria</option>
                           {categories.map(cat => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                           ))}
                        </select>
                      </div>
                   </div>
                </div>
             </div>

             {/* Right Column - Media & Status */}
             <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                   <h3 className="font-bold text-gray-900">Imagens</h3>
                   <div className="grid grid-cols-2 gap-2">
                      {formData.images?.map((img, idx) => (
                         <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                            <img src={img} className="w-full h-full object-cover" alt="" />
                            <button 
                               type="button"
                               onClick={() => setFormData(prev => ({...prev, images: prev.images?.filter((_, i) => i !== idx)}))}
                               className="absolute top-1 right-1 bg-white/90 p-1 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                               <X size={14} />
                            </button>
                         </div>
                      ))}
                      <button 
                         type="button"
                         onClick={handleImageAdd}
                         className="aspect-square rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:text-primary-600 transition-colors bg-gray-50 hover:bg-primary-50"
                      >
                         <Upload size={24} />
                         <span className="text-xs font-medium mt-1">Upload</span>
                      </button>
                   </div>
                   <p className="text-xs text-gray-500">
                     Recomendado: 800x800px ou maior.
                   </p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                   <h3 className="font-bold text-gray-900">Status</h3>
                   <div className="flex items-center gap-2">
                      <input 
                         type="checkbox" 
                         id="active"
                         checked={formData.active}
                         onChange={(e) => setFormData(prev => ({...prev, active: e.target.checked}))}
                         className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4"
                      />
                      <label htmlFor="active" className="text-sm font-medium text-gray-700 select-none">Produto Ativo</label>
                   </div>
                </div>
             </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-200">
             <Link to="/seller/products">
                <Button variant="ghost" className="mr-4">Cancelar</Button>
             </Link>
             <Button type="submit" className="gap-2">
                <Save size={18} /> Salvar Produto
             </Button>
          </div>
       </form>
    </div>
  );
};
