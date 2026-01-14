import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loading = () => {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center animate-fade-in">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
        <p className="text-sm font-medium text-gray-500">Carregando...</p>
      </div>
    </div>
  );
};