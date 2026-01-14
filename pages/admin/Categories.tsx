import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useAdminStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Category } from '../../types';

export const AdminCategories = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useAdminStore();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Category>>({});
  const [isCreating, setIsCreating] = useState(false);

  const startEdit = (cat: Category) => {
    setIsEditing(cat.id);
    setFormData(cat);
    setIsCreating(false);
  };

  const startCreate = () => {
    setIsCreating(true);
    setIsEditing(null);
    setFormData({ name: '', icon: 'Tag', color: 'bg-gray-100 text-gray-600' });
  };

  const cancel = () => {
    setIsEditing(null);
    setIsCreating(false);
    setFormData({});
  };

  const handleSave = () => {
    if (!formData.name) return;

    if (isEditing && formData.id) {
        updateCategory(formData.id, formData);
    } else if (isCreating) {
        addCategory({
            ...formData,
            id: formData.name.toLowerCase().replace(/\s+/g, '-'),
            icon: formData.icon || 'Tag',
            color: formData.color || 'bg-gray-100 text-gray-600'
        } as Category);
    }
    cancel();
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza? Isso pode afetar produtos vinculados.')) {
        deleteCategory(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Categorias</h1>
            <p className="text-gray-500">Gerencie a estrutura de categorias da loja.</p>
         </div>
         <Button onClick={startCreate} disabled={isCreating} className="gap-2 bg-slate-900 hover:bg-slate-800">
            <Plus size={18} /> Nova Categoria
         </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Creating Card */}
         {isCreating && (
             <div className="bg-white p-6 rounded-xl border-2 border-primary-500 shadow-lg space-y-4">
                 <h3 className="font-bold text-gray-900">Nova Categoria</h3>
                 <Input 
                    placeholder="Nome da Categoria" 
                    value={formData.name || ''} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    autoFocus
                 />
                 <Input 
                    placeholder="Ícone (Nome Lucide)" 
                    value={formData.icon || ''} 
                    onChange={e => setFormData({...formData, icon: e.target.value})}
                 />
                 <Input 
                    placeholder="Classes Tailwind (bg & text)" 
                    value={formData.color || ''} 
                    onChange={e => setFormData({...formData, color: e.target.value})}
                 />
                 <div className="flex justify-end gap-2 pt-2">
                    <Button size="sm" variant="ghost" onClick={cancel}>Cancelar</Button>
                    <Button size="sm" onClick={handleSave} className="bg-primary-600">Salvar</Button>
                 </div>
             </div>
         )}

         {categories.map((cat) => (
             <div key={cat.id} className={`bg-white p-6 rounded-xl border shadow-sm transition-all ${isEditing === cat.id ? 'border-primary-500 ring-2 ring-primary-100' : 'border-gray-200 hover:shadow-md'}`}>
                 {isEditing === cat.id ? (
                     <div className="space-y-4">
                        <Input 
                            placeholder="Nome" 
                            value={formData.name || ''} 
                            onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                        <Input 
                            placeholder="Ícone" 
                            value={formData.icon || ''} 
                            onChange={e => setFormData({...formData, icon: e.target.value})}
                        />
                         <Input 
                            placeholder="Cores" 
                            value={formData.color || ''} 
                            onChange={e => setFormData({...formData, color: e.target.value})}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <Button size="sm" variant="ghost" onClick={cancel}>Cancelar</Button>
                            <Button size="sm" onClick={handleSave} className="bg-primary-600">Salvar</Button>
                        </div>
                     </div>
                 ) : (
                     <div className="flex items-start justify-between">
                         <div className="flex items-center gap-4">
                             <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${cat.color}`}>
                                {/* Note: Dynamic Icon rendering would require a map or lazy load, for admin simplify to generic or name */}
                                <span className="font-bold text-lg">{cat.name[0]}</span>
                             </div>
                             <div>
                                 <h3 className="font-bold text-gray-900">{cat.name}</h3>
                                 <p className="text-xs text-gray-500 font-mono">ID: {cat.id}</p>
                             </div>
                         </div>
                         <div className="flex gap-1">
                             <button onClick={() => startEdit(cat)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                <Edit2 size={16} />
                             </button>
                             <button onClick={() => handleDelete(cat.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                <Trash2 size={16} />
                             </button>
                         </div>
                     </div>
                 )}
             </div>
         ))}
      </div>
    </div>
  );
};
