import React, { useState, useEffect } from 'react'
import { Sparkles, ArrowRight, Sun, Moon } from 'lucide-react'

interface NavbarProps {
  onOpenSignup: () => void
  onNavigateSection: (sectionId: string) => void
  onOpenVideoDemo: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSignup, onNavigateSection, onOpenVideoDemo }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--canvas-bg)] backdrop-blur-md">
      <div className="shell h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigateSection('hero')} 
          className="cursor-pointer flex items-center space-x-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--ink-primary)] text-[var(--canvas-bg)] flex items-center justify-center font-bold shadow-sm transition-colors">
            <Sparkles className="w-4 h-4 text-[var(--canvas-bg)]" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[var(--ink-primary)]">
            SkillSwap
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-[var(--ink-secondary)]">
          <button 
            onClick={() => onNavigateSection('how-it-works')} 
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            How it works
          </button>

          <button 
            onClick={() => onNavigateSection('calculator')} 
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            SkillCoin Economy
          </button>

          <button 
            onClick={() => onNavigateSection('showroom')} 
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            Teachers
          </button>

          <button 
            onClick={() => onNavigateSection('trust')} 
            className="hover:text-[var(--ink-primary)] transition-colors"
          >
            Safety
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenVideoDemo}
            className="hidden sm:inline-flex px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
          >
            Live Demo
          </button>

          <button
            onClick={onOpenSignup}
            className="px-4 py-2 text-xs font-semibold text-[var(--canvas-bg)] bg-[var(--ink-primary)] rounded-full transition-all shadow-sm active:scale-95 flex items-center space-x-1.5"
          >
            <span>Start Free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </header>
  )
}
