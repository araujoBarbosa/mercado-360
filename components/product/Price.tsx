import React from 'react';
import { formatCurrency, cn } from '../../lib/utils';

interface PriceProps {
  price: number;
  discountPrice?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Price: React.FC<PriceProps> = ({ 
  price, 
  discountPrice, 
  className,
  size = 'md' 
}) => {
  const hasDiscount = !!discountPrice;
  const currentPrice = hasDiscount ? discountPrice : price;
  
  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl md:text-2xl",
  };

  return (
    <div className={cn("flex flex-col items-start", className)}>
      <div className="flex items-baseline gap-2 flex-wrap">
        <span className={cn("font-heading font-bold text-primary-700", sizeClasses[size])}>
          {formatCurrency(currentPrice)}
        </span>
        {hasDiscount && (
          <span className="text-xs text-gray-400 line-through decoration-gray-400">
            {formatCurrency(price)}
          </span>
        )}
      </div>
    </div>
  );
};
