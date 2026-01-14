import React, { useState } from 'react';
import { User, MapPin, Settings, LogOut, Plus, Trash2, Edit2, Shield } from 'lucide-react';
import { useAuthStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Address } from '../../types';

export const Profile = () => {
  const { user, logout, addAddress, removeAddress, setDefaultAddress } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'info' | 'addresses' | 'security'>('info');
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  // Address Form State
  const [addressForm, setAddressForm] = useState<Partial<Address>>({});

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.street || !addressForm.zipCode) return;
    
    addAddress({
      id: Math.random().toString(36).substr(2, 9),
      fullName: addressForm.fullName,
      street: addressForm.street!,
      number: addressForm.number || '',
      neighborhood: addressForm.neighborhood || '',
      city: addressForm.city || '',
      state: addressForm.state || '',
      zipCode: addressForm.zipCode!,
      isDefault: false
    } as Address);

    setIsAddingAddress(false);
    setAddressForm({});
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 bg-slate-50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-8">Meu Perfil</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="md:w-64 flex-shrink-0">
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 text-center">
                <div className="h-20 w-20 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold mx-auto mb-4">
                  {user?.name.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-900">{user?.name}</h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
             </div>

             <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => setActiveTab('info')}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'info' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <User size={18} /> Dados Pessoais
                </button>
                <button 
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'addresses' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <MapPin size={18} /> Endereços
                </button>
                <button 
                   onClick={() => setActiveTab('security')}
                   className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'security' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <Shield size={18} /> Segurança
                </button>
                <div className="h-px bg-gray-100 my-2"></div>
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={18} /> Sair
                </button>
             </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
             {activeTab === 'info' && (
                <div className="animate-fade-in space-y-6">
                   <div className="border-b border-gray-100 pb-4 mb-6">
                      <h2 className="text-xl font-bold text-gray-900">Dados Pessoais</h2>
                      <p className="text-gray-500 text-sm">Gerencie suas informações de conta.</p>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Nome Completo" defaultValue={user?.name} readOnly />
                      <Input label="Email" defaultValue={user?.email} readOnly />
                      <Input label="CPF" placeholder="000.000.000-00" />
                      <Input label="Telefone" placeholder="(00) 00000-0000" />
                   </div>
                   <div className="flex justify-end mt-4">
                      <Button>Salvar Alterações</Button>
                   </div>
                </div>
             )}

             {activeTab === 'addresses' && (
                <div className="animate-fade-in">
                   <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Meus Endereços</h2>
                        <p className="text-gray-500 text-sm">Gerencie seus endereços de entrega.</p>
                      </div>
                      <Button onClick={() => setIsAddingAddress(!isAddingAddress)} size="sm" variant={isAddingAddress ? "outline" : "primary"}>
                        {isAddingAddress ? "Cancelar" : <><Plus size={16} className="mr-2" /> Novo Endereço</>}
                      </Button>
                   </div>

                   {/* Add Address Form */}
                   {isAddingAddress && (
                      <form onSubmit={handleAddAddress} className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 animate-fade-in">
                          <h3 className="font-bold text-gray-900 mb-4">Adicionar Novo Endereço</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <Input 
                                label="Nome do Destinatário" 
                                value={addressForm.fullName || ''} 
                                onChange={e => setAddressForm({...addressForm, fullName: e.target.value})} 
                                className="md:col-span-2"
                                required
                             />
                             <Input 
                                label="CEP" 
                                value={addressForm.zipCode || ''} 
                                onChange={e => setAddressForm({...addressForm, zipCode: e.target.value})} 
                                required
                             />
                             <Input 
                                label="Cidade" 
                                value={addressForm.city || ''} 
                                onChange={e => setAddressForm({...addressForm, city: e.target.value})} 
                                required
                             />
                             <Input 
                                label="Rua / Avenida" 
                                value={addressForm.street || ''} 
                                onChange={e => setAddressForm({...addressForm, street: e.target.value})} 
                                required
                             />
                             <div className="flex gap-4">
                                <Input 
                                    label="Número" 
                                    value={addressForm.number || ''} 
                                    onChange={e => setAddressForm({...addressForm, number: e.target.value})} 
                                    required
                                    className="w-24"
                                />
                                <Input 
                                    label="Bairro" 
                                    value={addressForm.neighborhood || ''} 
                                    onChange={e => setAddressForm({...addressForm, neighborhood: e.target.value})} 
                                    required
                                    className="flex-1"
                                />
                             </div>
                             <Input 
                                label="Estado" 
                                value={addressForm.state || ''} 
                                onChange={e => setAddressForm({...addressForm, state: e.target.value})} 
                                required
                             />
                          </div>
                          <div className="flex justify-end mt-4">
                             <Button type="submit">Salvar Endereço</Button>
                          </div>
                      </form>
                   )}

                   {/* Address List */}
                   <div className="space-y-4">
                      {user?.addresses && user.addresses.length > 0 ? (
                        user.addresses.map((addr) => (
                           <div key={addr.id} className={`p-5 rounded-xl border transition-all ${addr.isDefault ? 'border-primary-500 bg-primary-50/20 shadow-sm' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                              <div className="flex justify-between items-start">
                                 <div>
                                    <div className="flex items-center gap-2 mb-1">
                                       <span className="font-bold text-gray-900">{addr.fullName}</span>
                                       {addr.isDefault && <Badge variant="secondary" className="bg-primary-100 text-primary-700">Padrão</Badge>}
                                    </div>
                                    <p className="text-gray-600 text-sm">{addr.street}, {addr.number} - {addr.neighborhood}</p>
                                    <p className="text-gray-600 text-sm">{addr.city} - {addr.state}, {addr.zipCode}</p>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    {!addr.isDefault && (
                                       <button 
                                          onClick={() => setDefaultAddress(addr.id)}
                                          className="text-xs font-medium text-primary-600 hover:underline mr-2"
                                       >
                                          Definir como padrão
                                       </button>
                                    )}
                                    <button onClick={() => removeAddress(addr.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                                       <Trash2 size={16} />
                                    </button>
                                 </div>
                              </div>
                           </div>
                        ))
                      ) : (
                        <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                           <MapPin className="mx-auto text-gray-300 mb-2" size={32} />
                           <p className="text-gray-500">Nenhum endereço cadastrado.</p>
                        </div>
                      )}
                   </div>
                </div>
             )}

             {activeTab === 'security' && (
                <div className="animate-fade-in">
                   <div className="border-b border-gray-100 pb-4 mb-6">
                      <h2 className="text-xl font-bold text-gray-900">Segurança</h2>
                      <p className="text-gray-500 text-sm">Altere sua senha e configurações de segurança.</p>
                   </div>
                   <form className="max-w-md space-y-4">
                      <Input type="password" label="Senha Atual" placeholder="••••••••" />
                      <Input type="password" label="Nova Senha" placeholder="••••••••" />
                      <Input type="password" label="Confirmar Nova Senha" placeholder="••••••••" />
                      <div className="pt-2">
                        <Button>Atualizar Senha</Button>
                      </div>
                   </form>
                </div>
             )}
          </main>
        </div>
      </div>
    </div>
  );
};
