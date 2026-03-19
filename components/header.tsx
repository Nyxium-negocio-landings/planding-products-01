'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">ST</span>
            </div>
            <span className="text-lg font-bold text-primary hidden sm:inline">SANDEROTABS</span>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#modelos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Modelos
            </a>
            <a href="#beneficios" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Beneficios
            </a>
            <a href="#empresa" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Acerca de
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex gap-4">
            <Button
              size="sm"
              className="rounded-full px-6 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Explorar
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="#modelos" className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted rounded-lg">
              Modelos
            </a>
            <a href="#beneficios" className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted rounded-lg">
              Beneficios
            </a>
            <a href="#empresa" className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted rounded-lg">
              Acerca de
            </a>
            <Button size="sm" className="w-full rounded-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
              Explorar colección
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
