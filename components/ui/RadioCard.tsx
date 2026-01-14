import React from 'react';
import { cn } from '../../lib/utils';
import { CheckCircle2 } from 'lucide-react';

interface RadioCardProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

export const RadioCard: React.FC<RadioCardProps> = ({ selected, onClick, children, className }) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "relative cursor-pointer rounded-xl border p-4 transition-all duration-200 flex items-start gap-3",
        selected 
          ? "border-primary-600 bg-primary-50/30 ring-1 ring-primary-600 shadow-sm" 
          : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm",
        className
      )}
    >
      <div className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors mt-0.5",
        selected ? "border-primary-600 bg-primary-600 text-white" : "border-gray-300 bg-white"
      )}>
        {selected && <CheckCircle2 size={14} />}
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};
