import React from 'react'
import { Sparkles, ArrowRight } from 'lucide-react'

interface NavbarProps {
  onOpenSignup: () => void
  onNavigateSection: (sectionId: string) => void
  onOpenVideoDemo: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSignup, onNavigateSection, onOpenVideoDemo }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="shell h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigateSection('hero')} 
          className="cursor-pointer flex items-center space-x-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold shadow-sm group-hover:bg-black transition-colors">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-zinc-900">
            SkillSwap
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-600">
          <button 
            onClick={() => onNavigateSection('how-it-works')} 
            className="hover:text-zinc-900 transition-colors"
          >
            How it works
          </button>

          <button 
            onClick={() => onNavigateSection('calculator')} 
            className="hover:text-zinc-900 transition-colors"
          >
            SkillCoin Economy
          </button>

          <button 
            onClick={() => onNavigateSection('showroom')} 
            className="hover:text-zinc-900 transition-colors"
          >
            Teachers
          </button>

          <button 
            onClick={() => onNavigateSection('trust')} 
            className="hover:text-zinc-900 transition-colors"
          >
            Safety
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenVideoDemo}
            className="hidden sm:inline-flex px-3.5 py-2 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            Live Demo
          </button>

          <button
            onClick={onOpenSignup}
            className="px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-black rounded-full transition-all shadow-sm active:scale-95 flex items-center space-x-1.5"
          >
            <span>Start Free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </header>
  )
}
