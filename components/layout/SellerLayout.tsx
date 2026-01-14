import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Settings, LogOut, Menu, X, Store } from 'lucide-react';
import { useAuthStore, useSellerStore } from '../../lib/store';
import { cn } from '../../lib/utils';

export const SellerLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const { storeProfile } = useSellerStore();

  const navItems = [
    { label: 'Visão Geral', href: '/seller', icon: LayoutDashboard },
    { label: 'Produtos', href: '/seller/products', icon: Package },
    { label: 'Pedidos', href: '/seller/orders', icon: ShoppingBag },
    { label: 'Minha Loja', href: '/seller/store', icon: Store },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-gray-200 fixed h-full z-30">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
           <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold">M</div>
           <span className="font-heading font-bold text-lg text-gray-900">Seller Center</span>
        </div>
        
        <div className="p-6">
           <div className="mb-6 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Loja</p>
              <p className="font-medium text-gray-900 truncate">{storeProfile?.name}</p>
           </div>

           <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                      isActive 
                        ? "bg-primary-50 text-primary-700" 
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
           </nav>
        </div>

        <div className="mt-auto p-6 border-t border-gray-100">
           <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <LogOut size={18} /> Voltar ao Site
           </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar - Mobile */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 lg:hidden",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
         <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <span className="font-bold text-lg">Menu Vendedor</span>
            <button onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
         </div>
         <nav className="p-4 space-y-2">
            {navItems.map((item) => (
               <Link
                 key={item.href}
                 to={item.href}
                 onClick={() => setIsSidebarOpen(false)}
                 className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium",
                    location.pathname === item.href 
                        ? "bg-primary-50 text-primary-700" 
                        : "text-gray-600 hover:bg-gray-50"
                 )}
               >
                 <item.icon size={18} />
                 {item.label}
               </Link>
            ))}
            <div className="h-px bg-gray-100 my-4"></div>
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-500">
               <LogOut size={18} /> Voltar ao Site
            </Link>
         </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-20">
            <button className="lg:hidden p-2 text-gray-600" onClick={() => setIsSidebarOpen(true)}>
               <Menu size={24} />
            </button>
            <div className="flex-1"></div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">Vendedor</p>
               </div>
               <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                  {user?.name.charAt(0)}
               </div>
            </div>
         </header>
         <div className="p-4 lg:p-8 flex-1">
            <Outlet />
         </div>
      </main>
    </div>
  );
};