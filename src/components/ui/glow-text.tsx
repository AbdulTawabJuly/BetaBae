'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface GlowTextProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'purple' | 'indigo' | 'teal' | 'emerald' | 'blue';
  intensity?: 'low' | 'medium' | 'high';
  animated?: boolean;
}

const GlowText: React.FC<GlowTextProps> = ({
  children,
  className,
  glowColor = 'purple',
  intensity = 'medium',
  animated = false
}) => {
  const glowColors = {
    purple: 'drop-shadow-[0_0_10px_rgba(107,70,193,0.7)]',
    indigo: 'drop-shadow-[0_0_10px_rgba(67,56,202,0.7)]',
    teal: 'drop-shadow-[0_0_10px_rgba(15,118,110,0.7)]',
    emerald: 'drop-shadow-[0_0_10px_rgba(4,120,87,0.7)]',
    blue: 'drop-shadow-[0_0_10px_rgba(30,64,175,0.7)]'
  };

  const intensityStyles = {
    low: 'drop-shadow-[0_0_5px_currentColor]',
    medium: 'drop-shadow-[0_0_10px_currentColor] drop-shadow-[0_0_20px_currentColor]',
    high: 'drop-shadow-[0_0_10px_currentColor] drop-shadow-[0_0_20px_currentColor] drop-shadow-[0_0_40px_currentColor]'
  };

  return (
    <span
      className={cn(
        'text-transparent bg-gradient-to-r bg-clip-text',
        glowColor === 'purple' && 'from-mystic-purple via-mystic-indigo to-mystic-purple',
        glowColor === 'indigo' && 'from-mystic-indigo via-mystic-blue to-mystic-indigo',
        glowColor === 'teal' && 'from-mystic-teal via-mystic-emerald to-mystic-teal',
        glowColor === 'emerald' && 'from-mystic-emerald via-mystic-teal to-mystic-emerald',
        glowColor === 'blue' && 'from-mystic-blue via-mystic-indigo to-mystic-blue',
        intensityStyles[intensity],
        animated && 'animate-glow',
        className
      )}
      style={{
        filter: `${glowColors[glowColor]} ${intensityStyles[intensity]}`
      }}
    >
      {children}
    </span>
  );
};

export default GlowText;
