import React from 'react';
import { Button } from './ui/button';
import { LogOut } from 'lucide-react';

interface ExitButtonProps {
  onExit: () => void;
  isDemoMode?: boolean;
}

export function ExitButton({ onExit, isDemoMode = false }: ExitButtonProps) {
  return (
    <Button
      onClick={onExit}
      variant="outline"
      className="fixed top-4 right-4 z-50 flex items-center gap-2 border-2 border-red-300 text-red-700 hover:bg-red-50 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-lg shadow-lg bg-white"
    >
      <LogOut className="h-4 w-4 md:h-5 md:w-5" />
      <span className="hidden sm:inline">{isDemoMode ? 'Exit to Login' : 'Sign Out'}</span>
      <span className="sm:hidden">Exit</span>
    </Button>
  );
}
