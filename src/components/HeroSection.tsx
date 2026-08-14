import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Video, CheckCircle2, UserCheck } from 'lucide-react'

interface HeroSectionProps {
  onOpenSignup: () => void
  onOpenVideoDemo: () => void
  onExploreTeachers: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenSignup,
  onOpenVideoDemo,
  onExploreTeachers,
}) => {
  return (
    <section id="hero" className="relative pt-16 pb-20 bg-white text-zinc-900 overflow-hidden">
      
      <div className="shell relative z-10 text-center">
        
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          <span>Teach what you know · Learn what you don't · Free Video Calls</span>
        </div>

        {/* Clean, Crisp, High-Contrast Typography Headline (No WebGL warp) */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 leading-[1.08] max-w-4xl mx-auto font-display">
          Teach what you know. <br />
          <span className="text-zinc-500">
            Learn what you don't.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto font-normal leading-relaxed">
          A safe, student-run skill exchange. Nobody pays with money — teaching earns SkillCoins that cover your 1-on-1 video masterclasses.
        </p>

        {/* Action CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenSignup}
            className="btn-polish px-7 py-3 bg-zinc-900 text-white font-semibold text-sm rounded-full shadow-sm hover:bg-black flex items-center space-x-2"
          >
            <span>Start Swapping Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenVideoDemo}
            className="btn-polish px-7 py-3 bg-white text-zinc-900 font-medium text-sm rounded-full border border-zinc-300 hover:bg-zinc-50 flex items-center space-x-2"
          >
            <Video className="w-4 h-4 text-zinc-500" />
            <span>Watch Live Video Demo</span>
          </button>
        </div>

        {/* Live Match Preview Card */}
        <div className="mt-14 max-w-2xl mx-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl text-left hover:shadow-2xl transition-shadow duration-300">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="text-xs font-semibold text-zinc-900">Live 2-Way Skill Match</span>
            </div>
            <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              No Money Charged
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1 hover:border-zinc-300 transition-colors">
              <span className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">Teacher</span>
              <div className="text-sm font-bold text-zinc-900">Diya (Class 12) ➔ Guitar</div>
              <span className="text-xs text-emerald-600 font-mono font-semibold">+25 SkillCoins</span>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1 hover:border-zinc-300 transition-colors">
              <span className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">Student</span>
              <div className="text-sm font-bold text-zinc-900">Aarav (Class 11) ➔ Python</div>
              <span className="text-xs text-zinc-600 font-mono font-semibold">-25 SkillCoins</span>
            </div>
          </div>

        </div>

        {/* Micro Trust Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-xs text-zinc-500 font-medium">
          <span className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>25 Free SkillCoins Initialized</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <UserCheck className="w-4 h-4 text-indigo-600" />
            <span>Guardian Signed-Off Verification</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Video className="w-4 h-4 text-sky-600" />
            <span>In-Browser Encrypted Video Calls</span>
          </span>
        </div>

      </div>
    </section>
  )
}
