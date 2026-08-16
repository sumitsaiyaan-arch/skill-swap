import React from 'react'
import { Sparkles } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 text-zinc-900 py-16">
      <div className="shell">
        
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-zinc-900">SkillSwap</span>
            </div>
            
            <p className="mt-4 max-w-sm text-sm text-zinc-600 leading-relaxed font-normal">
              A safe, student-run skill exchange platform. Teach what you know, learn what you don&apos;t — backed by video-only calls and guardian verification.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">Platform</p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li><a className="hover:text-zinc-900 transition-colors" href="#how-it-works">How it works</a></li>
              <li><a className="hover:text-zinc-900 transition-colors" href="#categories">Explore Categories</a></li>
              <li><a className="hover:text-zinc-900 transition-colors" href="#showroom">Browse Teachers</a></li>
              <li><a className="hover:text-zinc-900 transition-colors" href="#trust">Safety & Trust</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">Support</p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li><a href="mailto:support@skillswap.edu" className="hover:text-zinc-900 transition-colors">support@skillswap.edu</a></li>
              <li className="text-zinc-500">Guardian Verification Portal</li>
              <li className="text-zinc-500">Privacy Policy & Terms</li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-14 pt-8 border-t border-zinc-200 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} SkillSwap Platform. All rights reserved.</p>
          <p>Built for students everywhere</p>
        </div>

      </div>
    </footer>
  )
}
