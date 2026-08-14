import React, { useState } from 'react'
import { VehicleModel } from '../lib/api'
import { Zap, Gauge, BatteryCharging, ArrowUpRight, CheckCircle2 } from 'lucide-react'

interface ShowroomGridProps {
  models: VehicleModel[]
  onSelectModelToConfigure: (model: VehicleModel) => void
  onReserveModel: (modelId: string) => void
}

export const ShowroomGrid: React.FC<ShowroomGridProps> = ({
  models,
  onSelectModelToConfigure,
  onReserveModel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'sedan' | 'suv'>('all')
  const [activeDetailModel, setActiveDetailModel] = useState<VehicleModel | null>(null)

  const filteredModels = models.filter(m => {
    if (selectedCategory === 'suv') return m.id === 'lucid-gravity'
    if (selectedCategory === 'sedan') return m.id !== 'lucid-gravity'
    return true
  })

  return (
    <section id="showroom" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span>Full Lineup Fleet</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              The <span className="text-cyan-400 font-sans">Lucid Lineup</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 bg-zinc-900/80 p-1.5 rounded-full border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === 'all'
                  ? 'bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All Vehicles ({models.length})
            </button>

            <button
              onClick={() => setSelectedCategory('sedan')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === 'sedan'
                  ? 'bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Sedans
            </button>

            <button
              onClick={() => setSelectedCategory('suv')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === 'suv'
                  ? 'bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              SUVs
            </button>
          </div>
        </div>

        {/* Vehicle Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredModels.map(model => (
            <div
              key={model.id}
              className="group relative bg-gradient-to-b from-zinc-900/80 to-zinc-950/90 rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-500 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Vehicle Image Header */}
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  
                  {/* Model Price Tag */}
                  <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 text-xs font-mono">
                    <span className="text-zinc-400 block text-[10px] uppercase">Starting MSRP</span>
                    <span className="font-extrabold text-white text-sm">
                      ${model.basePrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                      {model.name}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 mt-1 uppercase tracking-wider">
                      {model.subtitle}
                    </p>
                    <p className="text-zinc-400 text-sm mt-3 leading-relaxed font-light">
                      {model.description}
                    </p>
                  </div>

                  {/* Tech Spec Badges Grid */}
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-zinc-950/80 border border-white/5 text-center">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400 block">Horsepower</span>
                      <span className="text-base font-bold text-white font-mono mt-0.5 block">{model.hp} HP</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400 block">0-60 MPH</span>
                      <span className="text-base font-bold text-amber-400 font-mono mt-0.5 block">{model.acceleration}</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-400 block">EPA Range</span>
                      <span className="text-base font-bold text-sky-400 font-mono mt-0.5 block">{model.epaRange} MI</span>
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 text-xs text-zinc-300">
                    {model.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-8 pt-0 grid grid-cols-2 gap-4">
                <button
                  onClick={() => onSelectModelToConfigure(model)}
                  className="py-3 px-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs uppercase tracking-wider border border-white/10 hover:border-cyan-400/50 transition-all flex items-center justify-center space-x-1"
                >
                  <span>Configurator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onReserveModel(model.id)}
                  className="py-3 px-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 text-zinc-950 font-bold text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-cyan-500/20"
                >
                  Reserve Now
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
