'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface GlowTextProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'purple' | 'indigo' | 'teal' | 'emerald' | 'blue' | 'red';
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
  const getColorClass = () => {
    switch (glowColor) {
      case 'purple':
        return 'text-purple-300';
      case 'indigo':
        return 'text-indigo-300';
      case 'teal':
        return 'text-teal-300';
      case 'emerald':
        return 'text-emerald-300';
      case 'blue':
        return 'text-blue-300';
      case 'red':
        return 'text-red-300';
      default:
        return 'text-purple-300';
    }
  };

  const getTextShadow = () => {
    const shadowColors = {
      purple: '#8b5cf6', // purple-500
      indigo: '#6366f1', // indigo-500
      teal: '#14b8a6',   // teal-500
      emerald: '#10b981', // emerald-500
      blue: '#3b82f6',   // blue-500
      red: '#ef4444'     // red-500
    };

    const color = shadowColors[glowColor];

    switch (intensity) {
      case 'low':
        return `0 0 8px ${color}80`; // 50% opacity
      case 'medium':
        return `0 0 12px ${color}cc, 0 0 24px ${color}66`; // 80% and 40% opacity
      case 'high':
        return `0 0 16px ${color}ff, 0 0 32px ${color}99, 0 0 48px ${color}4d`; // 100%, 60%, 30% opacity
      default:
        return `0 0 12px ${color}cc, 0 0 24px ${color}66`;
    }
  };

  return (
    <span
      className={cn(
        getColorClass(),
        'font-bold',
        animated && 'animate-glow',
        className
      )}
      style={{
        textShadow: getTextShadow(),
      }}
    >
      {children}
    </span>
  );
};

export default GlowText;
