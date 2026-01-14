import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../lib/store';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Rating } from './Rating';
import { Price } from './Price';
import { cn } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const { addItem } = useCartStore();
  
  const discountPercentage = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if clicking the button
    e.stopPropagation();
    addItem({ ...product, quantity: 1 });
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className={cn(
        "group relative flex flex-col rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1",
        featured ? "border-2 border-primary-100 shadow-lg" : "border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-900/5"
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-t-2xl bg-gray-50">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Badges Overlay */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {discountPercentage > 0 && (
            <Badge variant="sale">-{discountPercentage}%</Badge>
          )}
          {product.stock < 10 && (
            <Badge variant="destructive">Últimas unidades</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute right-3 top-3 rounded-full bg-white/80 p-2 text-gray-400 backdrop-blur-sm transition-colors hover:bg-white hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <Heart size={18} />
        </button>

        {/* Overlay CTA (Desktop) */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden lg:block bg-gradient-to-t from-black/20 to-transparent pt-12">
            <Button 
                onClick={handleAddToCart}
                className="w-full shadow-lg" 
                size="sm"
            >
                Adicionar ao Carrinho
            </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Title */}
        <h3 className="line-clamp-2 text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors min-h-[40px]">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-2 mb-3">
          <Rating value={product.rating} count={product.reviewsCount} />
        </div>

        {/* Footer: Price + Mobile CTA */}
        <div className="mt-auto flex items-end justify-between gap-2">
          <Price price={product.price} discountPrice={product.discountPrice} />
          
          <button 
            onClick={handleAddToCart}
            className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600 active:scale-95 transition-transform"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
};
