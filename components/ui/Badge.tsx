import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "sale";
}

export const Badge: React.FC<BadgeProps> = ({ 
  className, 
  variant = "default", 
  children,
  ...props 
}) => {
  const variants = {
    default: "border-transparent bg-primary-600 text-white shadow hover:bg-primary-700",
    secondary: "border-transparent bg-secondary text-white hover:bg-secondary/80",
    destructive: "border-transparent bg-red-500 text-white shadow hover:bg-red-600",
    outline: "text-foreground border-gray-200",
    sale: "border-transparent bg-red-100 text-red-600 font-bold uppercase tracking-wider",
  };

  return (
    <div className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      variants[variant],
      className
    )} {...props}>
      {children}
    </div>
  );
};
