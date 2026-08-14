import React, { useState, useEffect } from 'react'
import { calculateRange } from '../lib/api'
import { Gauge, Thermometer, Disc, Wind, RefreshCw, Cpu } from 'lucide-react'

export const RangeCalculator: React.FC = () => {
  const [speed, setSpeed] = useState(65)
  const [temperature, setTemperature] = useState(72)
  const [wheelSize, setWheelSize] = useState(19)
  const [acOn, setAcOn] = useState(true)

  const [rangeData, setRangeData] = useState<{
    calculatedRange: number
    efficiencyMilesPerKWh: string
    modelName: string
  }>({
    calculatedRange: 516,
    efficiencyMilesPerKWh: "4.37",
    modelName: "Lucid Air Grand Touring"
  })

  const [loading, setLoading] = useState(false)

  // Fetch real-time range from Express REST API
  useEffect(() => {
    let isMounted = true
    setLoading(true)

    const timer = setTimeout(() => {
      calculateRange({
        modelId: 'air-grand-touring',
        speed,
        temperature,
        wheelSize,
        acOn
      }).then(data => {
        if (isMounted && data) {
          setRangeData(data)
          setLoading(false)
        }
      })
    }, 250)

    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [speed, temperature, wheelSize, acOn])

  return (
    <section id="range-calculator" className="py-24 bg-zinc-950 text-white border-t border-white/10 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            <span>Express REST API Calculation Engine</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Real-Time <span className="text-cyan-400 font-sans">Range Matrix</span>
          </h2>
          <p className="text-zinc-400 text-base font-light">
            Adjust driving conditions to calculate your projected driving range in real time via our proprietary efficiency algorithm.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Sliders & Controls */}
          <div className="lg:col-span-7 bg-zinc-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-xl space-y-8">
            
            {/* Speed Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center text-zinc-300 font-medium">
                  <Gauge className="w-4 h-4 mr-2 text-cyan-400" />
                  Cruising Speed
                </span>
                <span className="font-mono text-cyan-400 font-bold">{speed} MPH</span>
              </div>
              <input
                type="range"
                min="45"
                max="90"
                value={speed}
                onChange={e => setSpeed(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                <span>45 MPH</span>
                <span>65 MPH</span>
                <span>90 MPH</span>
              </div>
            </div>

            {/* Outdoor Temperature Slider */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center text-zinc-300 font-medium">
                  <Thermometer className="w-4 h-4 mr-2 text-amber-400" />
                  Outside Temperature
                </span>
                <span className="font-mono text-amber-400 font-bold">{temperature}°F</span>
              </div>
              <input
                type="range"
                min="10"
                max="105"
                value={temperature}
                onChange={e => setTemperature(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                <span>10°F (Freezing)</span>
                <span>72°F (Optimal)</span>
                <span>105°F (Extreme Heat)</span>
              </div>
            </div>

            {/* Wheel Size Selector */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between items-center text-sm">
                <span className="flex items-center text-zinc-300 font-medium">
                  <Disc className="w-4 h-4 mr-2 text-sky-400" />
                  Wheel Diameter
                </span>
                <span className="font-mono text-sky-400 font-bold">{wheelSize} Inch</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[19, 20, 21].map(size => (
                  <button
                    key={size}
                    onClick={() => setWheelSize(size)}
                    className={`py-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                      wheelSize === size
                        ? "border-cyan-400 bg-cyan-950/40 text-cyan-300"
                        : "border-white/10 bg-zinc-900 text-zinc-400 hover:border-white/20"
                    }`}
                  >
                    {size}" Wheel
                  </button>
                ))}
              </div>
            </div>

            {/* Climate Control Toggle */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center space-x-3">
                <Wind className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="text-sm font-semibold text-white block">Climate Control (AC/Heat)</span>
                  <span className="text-xs text-zinc-400 block font-light">Active cabin temperature stabilization</span>
                </div>
              </div>

              <button
                onClick={() => setAcOn(!acOn)}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${
                  acOn ? "bg-cyan-500" : "bg-zinc-800"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white transition-transform ${
                    acOn ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

          </div>

          {/* Right Column: Calculated Results HUD */}
          <div className="lg:col-span-5 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950 p-8 rounded-3xl border border-cyan-500/30 shadow-2xl relative">
            
            {/* Loading Indicator */}
            {loading && (
              <div className="absolute top-4 right-4 flex items-center space-x-1.5 text-xs text-cyan-400 font-mono">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>API Computing...</span>
              </div>
            )}

            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 block">
                  Projected EPA Range
                </span>
                <div className="flex items-baseline space-x-2 mt-2">
                  <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 font-mono">
                    {rangeData.calculatedRange}
                  </span>
                  <span className="text-2xl font-bold text-zinc-400 uppercase font-mono">MILES</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div className="bg-zinc-900/80 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] uppercase font-mono text-zinc-400 block">Efficiency Rating</span>
                  <span className="text-xl font-bold text-white font-mono mt-1 block">
                    {rangeData.efficiencyMilesPerKWh} mi/kWh
                  </span>
                </div>

                <div className="bg-zinc-900/80 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] uppercase font-mono text-zinc-400 block">Battery Capacity</span>
                  <span className="text-xl font-bold text-cyan-400 font-mono mt-1 block">
                    118 kWh
                  </span>
                </div>
              </div>

              <div className="bg-cyan-950/40 p-4 rounded-2xl border border-cyan-500/20 text-xs text-cyan-200 leading-relaxed font-light">
                ⚡ Powered by Lucid's 900V+ Architecture & proprietary Wonderbox charger. Recharges 300 miles of range in just 20 minutes at DC fast-charging locations.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
