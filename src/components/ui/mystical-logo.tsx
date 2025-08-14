'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

const MysticalLogo: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-mystic-purple to-mystic-indigo animate-pulse blur-md opacity-70" />
      
      {/* Middle ring */}
      <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-mystic-purple via-mystic-indigo to-mystic-teal p-0.5 animate-spin-slow">
        <div className="w-full h-full rounded-full bg-transparent flex items-center justify-center">
          {/* Inner sparkle */}
          <Sparkles className="w-8 h-8 text-mystic-purple animate-pulse" />
        </div>
      </div>
      
      {/* Floating particles around the logo */}
      <div className="absolute -top-2 -right-2 w-2 h-2 bg-mystic-teal rounded-full animate-ping opacity-75" />
      <div className="absolute -bottom-1 -left-2 w-1.5 h-1.5 bg-mystic-emerald rounded-full animate-ping opacity-60 animate-delay-300" />
      <div className="absolute top-1/2 -right-3 w-1 h-1 bg-mystic-indigo rounded-full animate-ping opacity-50 animate-delay-600" />
    </div>
  );
};

export default MysticalLogo;
