import React, { useState } from 'react';
import { Save, Store, Upload } from 'lucide-react';
import { useSellerStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const StoreSettings = () => {
  const { storeProfile, updateStoreProfile } = useSellerStore();
  const [formData, setFormData] = useState(storeProfile || {
     name: '',
     description: '',
     policies: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreProfile(formData);
    alert('Configurações salvas com sucesso!');
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
         <h1 className="text-2xl font-heading font-bold text-gray-900">Configurações da Loja</h1>
         <p className="text-gray-500">Personalize a aparência e informações da sua loja.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
         
         {/* Store Identity */}
         <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
               <Store size={20} /> Identidade Visual
            </h3>
            
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Banner da Loja</label>
               <div className="h-32 w-full rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer">
                  <Upload size={24} className="mb-2" />
                  <span className="text-sm font-medium">Clique para fazer upload (1200x300)</span>
               </div>
            </div>

            <Input 
               label="Nome da Loja"
               value={formData.name}
               onChange={(e) => setFormData({...formData, name: e.target.value})}
               placeholder="Ex: Minha Loja Tech"
            />

            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Descrição da Loja</label>
               <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Conte um pouco sobre sua loja..."
               />
            </div>
         </section>

         {/* Policies */}
         <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Políticas e Regras</h3>
            
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Política de Envio e Devolução</label>
               <textarea 
                  value={formData.policies}
                  onChange={(e) => setFormData({...formData, policies: e.target.value})}
                  rows={4}
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Defina seus prazos e condições..."
               />
            </div>
         </section>

         <div className="flex justify-end">
            <Button type="submit" className="gap-2">
               <Save size={18} /> Salvar Alterações
            </Button>
         </div>

      </form>
    </div>
  );
};
