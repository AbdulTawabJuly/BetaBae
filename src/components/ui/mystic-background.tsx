'use client';

import React from 'react';

const MysticBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-storm-dark via-mystic-purple/20 to-storm-slate" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mystic-purple/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-mystic-indigo/25 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-mystic-teal/20 rounded-full blur-3xl animate-pulse delay-2000" />
      
      {/* Floating elements */}
      <div className="absolute top-10 right-10 w-4 h-4 bg-mystic-purple rounded-full animate-float" />
      <div className="absolute bottom-20 left-20 w-3 h-3 bg-mystic-indigo rounded-full animate-float delay-500" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-mystic-teal rounded-full animate-float delay-1000" />
      <div className="absolute bottom-1/3 left-1/3 w-5 h-5 bg-mystic-emerald/70 rounded-full animate-float delay-1500" />
      
      {/* Lightning effect lines */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-mystic-purple to-transparent animate-glow" />
      <div className="absolute bottom-0 right-1/3 w-px h-24 bg-gradient-to-t from-mystic-indigo to-transparent animate-glow delay-700" />
      <div className="absolute top-1/2 left-0 h-px w-20 bg-gradient-to-r from-transparent to-mystic-teal animate-glow delay-1400" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(107, 70, 193, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(107, 70, 193, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-storm-dark/50 to-storm-dark" />
    </div>
  );
};

export default MysticBackground;
