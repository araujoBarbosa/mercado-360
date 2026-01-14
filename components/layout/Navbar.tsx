import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X, Bell, LogOut, Package, Settings, ChevronDown, Store } from "lucide-react";
import { useAuthStore, useCartStore } from "../../lib/store";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";
import { APP_CONFIG } from "../../lib/config";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();
  const navigate = useNavigate();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button 
              className="lg:hidden p-2 -ml-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold text-xl">
                M
              </div>
              <span className="text-xl font-heading font-bold tracking-tight text-gray-900 hidden sm:block">
                {APP_CONFIG.name}
              </span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden flex-1 max-w-xl lg:block">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar produtos, marcas e mais..."
                className="w-full h-10 rounded-full border border-gray-200 bg-gray-50 pl-4 pr-10 text-sm focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors"
              >
                <Search size={14} />
              </button>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Toggle (Mobile) */}
            <button 
                onClick={() => navigate('/search')}
                className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full"
            >
               <Search size={20} />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors group">
              <ShoppingCart size={20} className="group-hover:text-primary-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Actions */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3 relative">
                 <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
                 </button>
                 
                 <div className="relative">
                    <button 
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 hover:bg-gray-50 rounded-full p-1 pl-2 border border-transparent hover:border-gray-200 transition-all"
                    >
                      <span className="text-sm font-medium text-gray-700 hidden sm:block max-w-[100px] truncate">
                        {user?.name.split(' ')[0]}
                      </span>
                      <div className="h-8 w-8 rounded-full bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-700 font-bold">
                          {user?.name.charAt(0)}
                      </div>
                      <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
                    </button>

                    {/* Dropdown Menu */}
                    {isUserMenuOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={() => setIsUserMenuOpen(false)}
                        ></div>
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fade-in">
                          <div className="px-4 py-3 border-b border-gray-50 mb-1">
                            <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                          </div>
                          
                          <Link 
                            to="/profile" 
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <User size={16} /> Meu Perfil
                          </Link>
                          <Link 
                            to="/orders" 
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Package size={16} /> Meus Pedidos
                          </Link>
                          
                          <div className="h-px bg-gray-100 my-1"></div>
                          
                          <Link 
                            to="/seller" 
                            className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-primary-700 bg-primary-50 hover:bg-primary-100"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Store size={16} /> Painel Vendedor
                          </Link>

                          <div className="h-px bg-gray-100 my-1"></div>
                          
                          <button 
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <LogOut size={16} /> Sair
                          </button>
                        </div>
                      </>
                    )}
                 </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Entrar</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Criar conta</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-[80%] max-w-sm bg-white h-full shadow-xl flex flex-col p-6 animate-fade-in">
             <div className="flex items-center justify-between mb-8">
                <span className="font-heading font-bold text-xl">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
             </div>
             
             <div className="mb-6">
                <form onSubmit={handleSearch} className="relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar..."
                        className="w-full h-10 rounded-lg border border-gray-200 bg-gray-50 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                    <button type="submit" className="absolute right-2 top-2 text-gray-500">
                        <Search size={16} />
                    </button>
                </form>
             </div>

             <div className="flex flex-col gap-4">
                <Link to="/" className="text-lg font-medium text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                <Link to="/search" className="text-lg font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Produtos</Link>
                <Link to="/cart" className="text-lg font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Meu Carrinho</Link>
                
                {isAuthenticated && (
                  <>
                     <div className="h-px bg-gray-100 my-2"></div>
                     <Link to="/profile" className="text-lg font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Meu Perfil</Link>
                     <Link to="/orders" className="text-lg font-medium text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Meus Pedidos</Link>
                     <Link to="/seller" className="text-lg font-bold text-primary-600" onClick={() => setIsMobileMenuOpen(false)}>Painel Vendedor</Link>
                     <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-lg font-medium text-red-600 text-left">Sair</button>
                  </>
                )}
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};