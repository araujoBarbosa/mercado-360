import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import { useProductStore, useAdminStore } from '../lib/store';
import { Product } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating';

export const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category');
  const { products } = useProductStore();
  const { categories } = useAdminStore();
  
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState<SortOption>('relevance');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    // Simulate API search
    setTimeout(() => {
      let filtered = products.filter(p => {
        // Only show active/published products
        if (p.active === false || p.status === 'archived') return false;

        const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || 
                             p.description.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = categoryFilter ? p.category === categoryFilter : true;
        return matchesQuery && matchesCategory;
      });

      // Sort Logic
      if (sort === 'price-asc') {
        filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
      } else if (sort === 'price-desc') {
        filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
      } else if (sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      setResults(filtered);
      setIsLoading(false);
    }, 500);
  }, [query, categoryFilter, sort, products]);

  const handleCategoryClick = (catId: string) => {
    if (categoryFilter === catId) {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            {query ? `Resultados para "${query}"` : 'Todos os Produtos'}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {results.length} produtos encontrados
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="relevance">Relevância</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
              <option value="rating">Melhor Avaliação</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
               <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="md:hidden"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <SlidersHorizontal size={16} />
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className={cn(
          "md:w-64 flex-shrink-0 space-y-8",
          showMobileFilters ? "block" : "hidden md:block"
        )}>
          {/* Categories */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Categorias</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <div key={cat.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`cat-${cat.id}`}
                    checked={categoryFilter === cat.id}
                    onChange={() => handleCategoryClick(cat.id)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <label htmlFor={`cat-${cat.id}`} className="ml-2 text-sm text-gray-600 cursor-pointer select-none">
                    {cat.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range Mock */}
          <div>
             <h3 className="font-bold text-gray-900 mb-4">Preço</h3>
             <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full border border-gray-200 rounded px-2 py-1 text-sm" />
                <span className="text-gray-400">-</span>
                <input type="number" placeholder="Max" className="w-full border border-gray-200 rounded px-2 py-1 text-sm" />
             </div>
             <Button variant="ghost" size="sm" className="w-full mt-2 text-primary-600">Aplicar</Button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          {categoryFilter && (
             <div className="flex items-center gap-2 mb-4">
               <span className="text-sm text-gray-500">Filtrado por:</span>
               <Badge variant="secondary" className="flex items-center gap-1 pl-2">
                 {categories.find(c => c.id === categoryFilter)?.name}
                 <button onClick={() => handleCategoryClick(categoryFilter)} className="ml-1 hover:text-red-500">×</button>
               </Badge>
             </div>
          )}

          {results.length === 0 && !isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
               <div className="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-4">
                  <SearchX size={32} />
               </div>
               <h3 className="text-lg font-bold text-gray-900">Nenhum resultado encontrado</h3>
               <p className="text-gray-500 mt-1">Tente usar termos mais genéricos ou verifique a ortografia.</p>
               <Button variant="outline" className="mt-6" onClick={() => { setSearchParams({}); }}>
                 Limpar Filtros
               </Button>
            </div>
          ) : (
            <ProductGrid products={results} isLoading={isLoading} />
          )}
        </div>
      </div>
    </div>
  );
};
