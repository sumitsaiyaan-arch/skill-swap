import React, { useState } from 'react'
import { soundEngine } from './AudioEngine'
import { Trophy, Zap, Gauge, Flame, Check } from 'lucide-react'

export const PerformanceBenchmark: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'hp' | 'acceleration' | 'quarterMile' | 'range'>('acceleration')

  const competitors = [
    {
      name: "Lucid Air Sapphire",
      badge: "CROWN VICTOR",
      isLucid: true,
      hp: 1230,
      hpBar: 100,
      acceleration: 1.89, // seconds
      accBar: 100,
      quarterMile: 8.95, // seconds
      qmBar: 100,
      range: 427, // miles
      rangeBar: 100,
      architecture: "900V+ Ultra-Fast",
      image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Tesla Model S Plaid",
      badge: "COMPETITOR",
      isLucid: false,
      hp: 1020,
      hpBar: 83,
      acceleration: 1.99,
      accBar: 92,
      quarterMile: 9.23,
      qmBar: 88,
      range: 359,
      rangeBar: 84,
      architecture: "400V Architecture",
      image: "https://images.unsplash.com/photo-1538370965046-79c0d6907d47?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Porsche Taycan Turbo S",
      badge: "COMPETITOR",
      isLucid: false,
      hp: 938,
      hpBar: 76,
      acceleration: 2.30,
      accBar: 78,
      quarterMile: 9.80,
      qmBar: 75,
      range: 291,
      rangeBar: 68,
      architecture: "800V Architecture",
      image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80"
    }
  ]

  const handleSelectMetric = (m: 'hp' | 'acceleration' | 'quarterMile' | 'range') => {
    soundEngine.playClick()
    setActiveMetric(m)
  }

  return (
    <section id="benchmark" className="py-28 bg-[#050507] text-white border-t border-white/10 relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Head-to-Head Supercar Benchmark</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Dominance <span className="text-gradient-cyan font-sans">Quantified</span>
          </h2>
          <p className="text-zinc-400 text-base font-light">
            Compare Lucid Air Sapphire directly against the world's highest performing production super-sedans.
          </p>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl glass-panel border border-white/10 space-x-2">
            <button
              onClick={() => handleSelectMetric('acceleration')}
              className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeMetric === 'acceleration'
                  ? 'bg-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              0-60 MPH Acceleration
            </button>

            <button
              onClick={() => handleSelectMetric('hp')}
              className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeMetric === 'hp'
                  ? 'bg-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Horsepower (HP)
            </button>

            <button
              onClick={() => handleSelectMetric('quarterMile')}
              className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeMetric === 'quarterMile'
                  ? 'bg-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              1/4 Mile Elapsed Time
            </button>

            <button
              onClick={() => handleSelectMetric('range')}
              className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                activeMetric === 'range'
                  ? 'bg-cyan-400 text-black font-bold shadow-lg shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              EPA Estimated Range
            </button>
          </div>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {competitors.map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl overflow-hidden p-6 transition-all duration-500 flex flex-col justify-between ${
                item.isLucid
                  ? 'glass-panel-glow border-cyan-400/50 shadow-2xl shadow-cyan-500/20 scale-[1.02]'
                  : 'glass-panel border-white/10 opacity-90 hover:opacity-100'
              }`}
            >
              {/* Top Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className={`text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded-full border ${
                  item.isLucid 
                    ? 'bg-cyan-950 border-cyan-400 text-cyan-300 font-bold' 
                    : 'bg-zinc-900 border-white/10 text-zinc-400'
                }`}>
                  {item.badge}
                </span>
                <span className="text-xs text-zinc-400 font-mono">{item.architecture}</span>
              </div>

              {/* Car Image & Title */}
              <div className="space-y-4 mb-6">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <h3 className={`text-xl font-black ${item.isLucid ? 'text-white' : 'text-zinc-300'}`}>
                  {item.name}
                </h3>
              </div>

              {/* Active Metric Value & Animated Bar */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase font-mono text-zinc-400">
                    {activeMetric === 'acceleration' && "0-60 MPH Time"}
                    {activeMetric === 'hp' && "Peak Power Output"}
                    {activeMetric === 'quarterMile' && "1/4 Mile Time"}
                    {activeMetric === 'range' && "Driving Range"}
                  </span>
                  <span className={`text-2xl font-black font-mono ${item.isLucid ? 'text-cyan-400' : 'text-zinc-200'}`}>
                    {activeMetric === 'acceleration' && `${item.acceleration}s`}
                    {activeMetric === 'hp' && `${item.hp} HP`}
                    {activeMetric === 'quarterMile' && `${item.quarterMile}s`}
                    {activeMetric === 'range' && `${item.range} mi`}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      item.isLucid
                        ? 'bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300'
                        : 'bg-zinc-700'
                    }`}
                    style={{
                      width: `${
                        activeMetric === 'acceleration' ? item.accBar :
                        activeMetric === 'hp' ? item.hpBar :
                        activeMetric === 'quarterMile' ? item.qmBar : item.rangeBar
                      }%`
                    }}
                  />
                </div>
              </div>

              {item.isLucid && (
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-cyan-300 font-mono">
                  <span className="flex items-center">
                    <Check className="w-4 h-4 mr-1 text-cyan-400" />
                    #1 Rated Production EV
                  </span>
                  <span>Unmatched Efficiency</span>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
