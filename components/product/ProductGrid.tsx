import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../../types';
import { Skeleton } from '../ui/Skeleton';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ 
  products, 
  isLoading = false,
  title,
  subtitle
}) => {
  return (
    <section className="py-8">
        {(title || subtitle) && (
            <div className="mb-6 flex flex-col gap-1">
                {title && <h2 className="text-2xl font-heading font-bold text-gray-900">{title}</h2>}
                {subtitle && <p className="text-gray-500">{subtitle}</p>}
            </div>
        )}
      
      <div className="grid grid-cols-2 gap-4 md:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {isLoading
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <div className="mt-auto flex justify-between">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
              </div>
            ))
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </section>
  );
};
