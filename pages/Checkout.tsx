import React, { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Truck, CreditCard, MapPin, ShieldCheck, Lock, QrCode, Plus } from 'lucide-react';
import { useCartStore, useOrderStore, useAuthStore } from '../lib/store';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { RadioCard } from '../components/ui/RadioCard';
import { formatCurrency, delay } from '../lib/utils';
import { Address, Order, PaymentMethod } from '../types';

export const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  const { user, isAuthenticated } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);

  // Address State
  const [selectedAddressId, setSelectedAddressId] = useState<string>('new');
  const [newAddress, setNewAddress] = useState<Address>({
    id: 'temp',
    fullName: '',
    zipCode: '',
    street: '',
    number: '',
    neighborhood: '',
    city: '',
    state: ''
  });

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');

  // Initialize with default address if exists
  useEffect(() => {
    if (user?.addresses && user.addresses.length > 0) {
      const defaultAddr = user.addresses.find(a => a.isDefault);
      if (defaultAddr) setSelectedAddressId(defaultAddr.id);
      else setSelectedAddressId(user.addresses[0].id);
    }
  }, [user]);

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  // Redirect to login if not authenticated (Requirement)
  if (!isAuthenticated) {
     return <Navigate to="/login" state={{ from: { pathname: '/checkout' } }} replace />;
  }

  // Costs
  const shippingCost = shippingMethod === 'standard' ? (total > 99 ? 0 : 25) : 45;
  const finalTotal = total + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalAddress: Address;

    if (selectedAddressId === 'new') {
        if (!newAddress.fullName || !newAddress.street || !newAddress.zipCode) {
            alert("Por favor, preencha o endereço de entrega.");
            return;
        }
        finalAddress = newAddress;
    } else {
        const found = user?.addresses.find(a => a.id === selectedAddressId);
        if (!found) return;
        finalAddress = found;
    }

    setIsProcessing(true);
    await delay(2000); // Simulate processing

    const newOrder: Order = {
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      items: [...items],
      total: finalTotal,
      shippingCost,
      status: 'processing',
      shippingAddress: finalAddress,
      paymentMethod,
      userId: user?.id
    };

    addOrder(newOrder);
    clearCart();
    setIsProcessing(false);
    navigate(`/order/success/${newOrder.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-slate-50 min-h-screen">
      <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-8">Finalizar Compra</h1>

      <form onSubmit={handleCheckout} className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        
        {/* Left Column: Forms */}
        <div className="flex-1 space-y-8">
          
          {/* 1. Address */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">1</div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <MapPin size={20} /> Endereço de Entrega
              </h2>
            </div>
            
            <div className="space-y-4 mb-4">
                {user?.addresses.map(addr => (
                    <RadioCard 
                        key={addr.id}
                        selected={selectedAddressId === addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                    >
                        <div>
                            <span className="font-bold text-gray-900 block">{addr.fullName}</span>
                            <span className="text-sm text-gray-600">
                                {addr.street}, {addr.number} - {addr.neighborhood}, {addr.city}/{addr.state}
                            </span>
                        </div>
                    </RadioCard>
                ))}
                
                <RadioCard 
                    selected={selectedAddressId === 'new'}
                    onClick={() => setSelectedAddressId('new')}
                >
                    <div className="flex items-center gap-2 font-medium text-gray-900">
                        <Plus size={18} /> Usar outro endereço
                    </div>
                </RadioCard>
            </div>

            {selectedAddressId === 'new' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-accordion-down p-4 border border-gray-200 rounded-xl bg-gray-50/50">
                <Input 
                    name="fullName" 
                    placeholder="Nome Completo" 
                    label="Nome do Destinatário" 
                    value={newAddress.fullName} 
                    onChange={handleInputChange} 
                    required={selectedAddressId === 'new'}
                    className="md:col-span-2"
                />
                <Input 
                    name="zipCode" 
                    placeholder="00000-000" 
                    label="CEP" 
                    value={newAddress.zipCode} 
                    onChange={handleInputChange} 
                    required={selectedAddressId === 'new'}
                />
                <Input 
                    name="city" 
                    placeholder="Cidade" 
                    label="Cidade" 
                    value={newAddress.city} 
                    onChange={handleInputChange} 
                    required={selectedAddressId === 'new'} 
                />
                <Input 
                    name="street" 
                    placeholder="Rua / Avenida" 
                    label="Logradouro" 
                    value={newAddress.street} 
                    onChange={handleInputChange} 
                    required={selectedAddressId === 'new'}
                    className="md:col-span-1"
                />
                <div className="flex gap-4">
                    <Input 
                        name="number" 
                        placeholder="123" 
                        label="Número" 
                        value={newAddress.number} 
                        onChange={handleInputChange} 
                        required={selectedAddressId === 'new'} 
                        className="w-24"
                    />
                    <Input 
                        name="neighborhood" 
                        placeholder="Bairro" 
                        label="Bairro" 
                        value={newAddress.neighborhood} 
                        onChange={handleInputChange} 
                        required={selectedAddressId === 'new'} 
                        className="flex-1"
                    />
                </div>
                <Input 
                    name="state" 
                    placeholder="UF" 
                    label="Estado" 
                    value={newAddress.state} 
                    onChange={handleInputChange} 
                    required={selectedAddressId === 'new'} 
                />
                </div>
            )}
          </section>

          {/* 2. Shipping */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">2</div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Truck size={20} /> Opção de Envio
              </h2>
            </div>

            <div className="space-y-3">
              <RadioCard selected={shippingMethod === 'standard'} onClick={() => setShippingMethod('standard')}>
                <div className="flex justify-between items-center">
                   <div>
                      <span className="font-bold text-gray-900 block">Entrega Padrão</span>
                      <span className="text-sm text-gray-500">5 a 7 dias úteis</span>
                   </div>
                   <span className="font-medium text-green-600">{total > 99 ? 'Grátis' : 'R$ 25,00'}</span>
                </div>
              </RadioCard>

              <RadioCard selected={shippingMethod === 'express'} onClick={() => setShippingMethod('express')}>
                <div className="flex justify-between items-center">
                   <div>
                      <span className="font-bold text-gray-900 block">Entrega Expressa</span>
                      <span className="text-sm text-gray-500">1 a 2 dias úteis</span>
                   </div>
                   <span className="font-medium text-gray-900">R$ 45,00</span>
                </div>
              </RadioCard>
            </div>
          </section>

          {/* 3. Payment */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center gap-3 mb-6">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">3</div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <CreditCard size={20} /> Pagamento
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <RadioCard selected={paymentMethod === 'credit_card'} onClick={() => setPaymentMethod('credit_card')}>
                 <div className="flex flex-col items-center py-2 text-center">
                    <CreditCard className="mb-2 text-gray-700" />
                    <span className="font-medium text-sm">Cartão de Crédito</span>
                 </div>
              </RadioCard>
              <RadioCard selected={paymentMethod === 'pix'} onClick={() => setPaymentMethod('pix')}>
                 <div className="flex flex-col items-center py-2 text-center">
                    <QrCode className="mb-2 text-gray-700" />
                    <span className="font-medium text-sm">Pix (Aprovação imediata)</span>
                 </div>
              </RadioCard>
            </div>

            {paymentMethod === 'credit_card' && (
              <div className="space-y-4 animate-fade-in p-4 bg-gray-50 rounded-lg border border-gray-100">
                <Input placeholder="0000 0000 0000 0000" label="Número do Cartão" icon={<CreditCard size={16} />} />
                <div className="flex gap-4">
                  <Input placeholder="Nome impresso" label="Nome no Cartão" className="flex-1" />
                  <Input placeholder="MM/AA" label="Validade" className="w-24" />
                  <Input placeholder="123" label="CVV" className="w-20" />
                </div>
              </div>
            )}
            
            {paymentMethod === 'pix' && (
                <div className="text-center p-6 bg-green-50 rounded-lg border border-green-100 animate-fade-in">
                    <p className="text-green-800 font-medium mb-2">Desconto de 5% aplicado no Pix!</p>
                    <p className="text-sm text-green-700">O código QR será gerado na próxima etapa.</p>
                </div>
            )}
          </section>
        </div>

        {/* Right Column: Summary */}
        <div className="lg:w-96 shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-6">Resumo do Pedido</h3>

            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 text-sm">
                  <div className="flex gap-3">
                     <span className="font-medium text-gray-500">{item.quantity}x</span>
                     <span className="text-gray-900 line-clamp-2">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900 whitespace-nowrap">
                    {formatCurrency((item.discountPrice || item.price) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3 mb-6">
                 <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                 </div>
                 <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600 font-medium">Grátis</span>
                    ) : (
                      <span>{formatCurrency(shippingCost)}</span>
                    )}
                 </div>
                 {paymentMethod === 'pix' && (
                    <div className="flex justify-between text-green-600">
                        <span>Desconto Pix (5%)</span>
                        <span>-{formatCurrency(total * 0.05)}</span>
                    </div>
                 )}
                 <div className="h-px bg-gray-100 my-2"></div>
                 <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>{formatCurrency(paymentMethod === 'pix' ? finalTotal - (total * 0.05) : finalTotal)}</span>
                 </div>
            </div>

            <Button 
                type="submit" 
                isLoading={isProcessing}
                className="w-full h-12 text-lg shadow-lg shadow-primary-500/20"
            >
                Confirmar Compra
            </Button>

            <div className="mt-6 flex flex-col items-center gap-2 text-xs text-gray-400 text-center">
                 <div className="flex items-center gap-2">
                    <Lock size={12} />
                    <span>Ambiente criptografado e 100% seguro</span>
                 </div>
                 <p>Ao confirmar, você concorda com nossos Termos de Uso.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
