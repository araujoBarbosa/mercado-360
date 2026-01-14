import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Package, ShoppingBag, Layers, LogOut, Menu, X, Shield } from 'lucide-react';
import { useAuthStore } from '../../lib/store';
import { cn } from '../../lib/utils';

export const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const { logout, user } = useAuthStore();

  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Sellers', href: '/admin/sellers', icon: Users },
    { label: 'Produtos', href: '/admin/products', icon: Package },
    { label: 'Categorias', href: '/admin/categories', icon: Layers },
    { label: 'Pedidos', href: '/admin/orders', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar - Desktop (Dark Theme for Admin) */}
      <aside className="hidden lg:flex w-64 flex-col bg-slate-900 text-white fixed h-full z-30">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
           <div className="h-8 w-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold">
             <Shield size={18} />
           </div>
           <span className="font-heading font-bold text-lg">Admin Panel</span>
        </div>
        
        <div className="p-4 flex-1">
           <div className="mb-6 px-4">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Logado como</p>
              <p className="font-medium text-white truncate">{user?.name}</p>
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
                        ? "bg-red-600 text-white shadow-lg shadow-red-900/20" 
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    )}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
           </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
           <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:text-white transition-colors">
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
        "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white shadow-xl transform transition-transform duration-300 lg:hidden",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
         <div className="p-4 flex items-center justify-between border-b border-slate-800">
            <span className="font-bold text-lg flex items-center gap-2">
                <Shield size={18} className="text-red-500" /> Admin
            </span>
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
                        ? "bg-red-600 text-white" 
                        : "text-slate-400 hover:bg-slate-800"
                 )}
               >
                 <item.icon size={18} />
                 {item.label}
               </Link>
            ))}
            <div className="h-px bg-slate-800 my-4"></div>
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:text-white">
               <LogOut size={18} /> Voltar ao Site
            </Link>
         </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-20 shadow-sm">
            <button className="lg:hidden p-2 text-gray-600" onClick={() => setIsSidebarOpen(true)}>
               <Menu size={24} />
            </button>
            <div className="flex-1"></div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-red-600 font-bold uppercase">{user?.role}</p>
               </div>
               <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold border border-red-200">
                  {user?.name.charAt(0)}
               </div>
            </div>
         </header>
         <div className="p-4 lg:p-8 flex-1 overflow-x-hidden">
            <Outlet />
         </div>
      </main>
    </div>
  );
};
