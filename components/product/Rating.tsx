import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
  showCount?: boolean;
}

export const Rating: React.FC<RatingProps> = ({ 
  value, 
  count, 
  size = 14, 
  className,
  showCount = true 
}) => {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            fill={i < Math.floor(value) ? "currentColor" : "none"}
            className={cn(
              i < Math.floor(value) ? "text-yellow-400" : "text-gray-300"
            )}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-gray-400 font-medium">({count})</span>
      )}
    </div>
  );
};
