import React, { useState } from 'react'
import { Coins, Clock, Sparkles } from 'lucide-react'

export const SkillCoinCalculator: React.FC = () => {
  const [hoursTaught, setHoursTaught] = useState(4)

  const coinsEarned = hoursTaught * 25
  const sessionsUnlocked = hoursTaught

  return (
    <section id="calculator" className="py-24 bg-white text-zinc-900 border-t border-zinc-200">
      <div className="shell">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
            SkillCoin Economics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Calculate your learning power
          </h2>
          <p className="text-zinc-600 text-sm mt-2">
            Nobody pays with money on Skill Swap. Teaching earns SkillCoins that fund your video masterclasses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Slider */}
          <div className="lg:col-span-7 card-clean p-8 space-y-8">
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="flex items-center text-sm font-semibold text-zinc-800">
                  <Clock className="w-4 h-4 mr-2 text-zinc-500" />
                  Teaching Commitment Per Week
                </span>
                <span className="font-mono text-zinc-900 font-bold text-lg">{hoursTaught} Hours / Week</span>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={hoursTaught}
                onChange={(e) => setHoursTaught(Number(e.target.value))}
                className="w-full h-2.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-900"
              />

              <div className="flex justify-between text-[11px] text-zinc-500 font-mono">
                <span>1 Hour (Casual)</span>
                <span>5 Hours (Regular)</span>
                <span>10 Hours (Master Swapper)</span>
              </div>
            </div>

            {/* Unlocked Masterclasses Grid */}
            <div className="space-y-3 pt-6 border-t border-zinc-100">
              <span className="text-xs uppercase font-mono tracking-wider text-zinc-500 block">
                Unlocked Video Masterclasses ({sessionsUnlocked} Sessions)
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: "Python AI Coding", icon: "💻" },
                  { name: "Acoustic Guitar", icon: "🎸" },
                  { name: "Figma UI/UX Design", icon: "🎨" },
                  { name: "SAT Math Prep", icon: "📐" },
                  { name: "Spanish Conversation", icon: "🗣️" },
                  { name: "Time Management", icon: "🧭" }
                ].slice(0, sessionsUnlocked + 1).map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center space-x-2">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <span className="text-xs font-bold text-zinc-900 block line-clamp-1">{item.name}</span>
                      <span className="text-[10px] text-emerald-600 font-mono font-semibold">Unlocked</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Earnings HUD Card */}
          <div className="lg:col-span-5 rounded-2xl bg-zinc-900 text-white p-8 space-y-6 shadow-xl">
            
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block">
                Weekly SkillCoin Revenue
              </span>
              <div className="flex items-baseline space-x-2 mt-2">
                <span className="text-5xl font-extrabold text-white">
                  +{coinsEarned}
                </span>
                <span className="text-lg font-bold text-emerald-400 font-mono">COINS</span>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-zinc-800 text-xs text-zinc-300">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Teaching Value:</span>
                <span className="font-bold text-white font-mono">{hoursTaught} x 45-min Video Sessions</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Learning Power:</span>
                <span className="font-bold text-emerald-400 font-mono">{sessionsUnlocked} Classes Unlocked</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Monetary Cost:</span>
                <span className="font-bold text-zinc-100 font-mono">$0.00 (100% Free)</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-800 text-xs text-zinc-300 flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Teaching just 1 hour per week earns enough SkillCoins to learn any skill completely free.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
