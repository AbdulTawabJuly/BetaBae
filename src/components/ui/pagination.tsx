'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export default function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  className 
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={cn("fixed bottom-6 right-6 flex items-center gap-3 z-50", className)}>
      <Button
        size="lg"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-mystic-purple/50 w-12 h-12 border-0"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        size="lg"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-mystic-purple/50 w-12 h-12 border-0"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>
    </div>
  );
}
