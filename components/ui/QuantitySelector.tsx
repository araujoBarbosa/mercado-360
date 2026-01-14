import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  className?: string;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  className,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: "h-8 px-2",
    md: "h-10 px-3",
  };

  const iconSizes = {
    sm: 14,
    md: 16,
  };

  return (
    <div className={cn("flex items-center rounded-lg border border-gray-200 bg-white", className)}>
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className={cn(
          "flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors",
          sizeClasses[size]
        )}
        aria-label="Decrease quantity"
      >
        <Minus size={iconSizes[size]} />
      </button>
      
      <div className={cn(
        "flex min-w-[2.5rem] items-center justify-center border-x border-gray-100 font-medium text-gray-900",
        size === 'sm' ? "text-sm h-8" : "text-base h-10"
      )}>
        {quantity}
      </div>

      <button
        onClick={onIncrease}
        disabled={quantity >= max}
        className={cn(
          "flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors",
          sizeClasses[size]
        )}
        aria-label="Increase quantity"
      >
        <Plus size={iconSizes[size]} />
      </button>
    </div>
  );
};
