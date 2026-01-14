import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Shirt, Home, Sparkles, Dumbbell, Gamepad2, MoreHorizontal, Tag } from 'lucide-react';
import { useAdminStore } from '../../lib/store';
import { cn } from '../../lib/utils';

// Map string icon names to Lucide components
const IconMap: Record<string, any> = {
  Smartphone, Shirt, Home, Sparkles, Dumbbell, Gamepad2, Tag
};

export const CategoryRail = () => {
  const { categories } = useAdminStore();

  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <h3 className="text-lg font-heading font-bold text-gray-900 mb-6">Categorias</h3>
        
        {/* Horizontal Scroll Container */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => {
            // Fallback to Tag icon if not found
            const Icon = IconMap[category.icon] || Tag;
            return (
              <Link 
                key={category.id} 
                to={`/category/${category.id}`}
                className="group flex flex-col items-center gap-3 min-w-[80px] sm:min-w-[100px] cursor-pointer"
              >
                <div className={cn(
                  "h-16 w-16 sm:h-20 sm:w-20 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm group-hover:shadow-md",
                  category.color
                )}>
                  <Icon size={28} className="sm:w-8 sm:h-8" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-600 group-hover:text-primary-600 text-center">
                  {category.name}
                </span>
              </Link>
            );
          })}
          
           {/* 'Ver todas' fake item */}
           <Link 
                to="/search"
                className="group flex flex-col items-center gap-3 min-w-[80px] sm:min-w-[100px] cursor-pointer"
              >
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl flex items-center justify-center bg-gray-100 text-gray-500 transition-all duration-300 group-hover:bg-gray-200 shadow-sm">
                  <MoreHorizontal size={28} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-600 text-center">
                  Ver todas
                </span>
              </Link>
        </div>
      </div>
    </section>
  );
};
