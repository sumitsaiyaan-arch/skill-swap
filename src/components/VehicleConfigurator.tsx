import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { VehicleModel } from '../lib/api'
import { Check, Shield, Zap, Sparkles, ArrowRight } from 'lucide-react'

interface VehicleConfiguratorProps {
  models: VehicleModel[]
  onReserveConfigured: (customPayload: {
    modelId: string
    modelName: string
    paintName: string
    wheelName: string
    interiorName: string
    totalPrice: number
  }) => void
}

export const VehicleConfigurator: React.FC<VehicleConfiguratorProps> = ({
  models,
  onReserveConfigured,
}) => {
  const selectedModel = models[0] || {
    id: "air-sapphire",
    name: "Lucid Air Sapphire",
    basePrice: 249000,
    hp: 1230,
    epaRange: 427,
    acceleration: "1.89s",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85",
    exteriorPaints: [
      { id: "sapphire-blue", name: "Sapphire Blue Metallic", colorHex: "#0c4a6e", priceDelta: 0, image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85" },
      { id: "stellar-white", name: "Stellar White Metallic", colorHex: "#f8fafc", priceDelta: 1000, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=85" },
      { id: "infinite-black", name: "Infinite Black Metallic", colorHex: "#09090b", priceDelta: 1000, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85" },
      { id: "quantum-grey", name: "Quantum Grey Stealth", colorHex: "#475569", priceDelta: 1500, image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=85" }
    ],
    wheels: [
      { id: "aero-20", name: "20\"/21\" Sapphire Track Package", size: "20/21 inch", priceDelta: 0, rangeImpact: 0 },
      { id: "stealth-21", name: "21\" Stealth Blade Carbon", size: "21 inch", priceDelta: 2500, rangeImpact: -12 }
    ],
    interiors: [
      { id: "alcantara", name: "Sapphire Midnight Alcantara", description: "Dark Baltic leather with Sapphire blue contrast stitching.", colorHex: "#1e293b", priceDelta: 0 },
      { id: "mojave", name: "Mojave Full-Grain Leather", description: "Sustainably sourced full-grain Nappa leather.", colorHex: "#78350f", priceDelta: 2000 }
    ]
  }

  const [activePaintIndex, setActivePaintIndex] = useState(0)
  const [activeWheelIndex, setActiveWheelIndex] = useState(0)
  const [activeInteriorIndex, setActiveInteriorIndex] = useState(0)

  const activePaint = selectedModel.exteriorPaints[activePaintIndex] || selectedModel.exteriorPaints[0]
  const activeWheel = selectedModel.wheels[activeWheelIndex] || selectedModel.wheels[0]
  const activeInterior = selectedModel.interiors[activeInteriorIndex] || selectedModel.interiors[0]

  const totalPrice = selectedModel.basePrice + activePaint.priceDelta + activeWheel.priceDelta + activeInterior.priceDelta
  const effectiveRange = selectedModel.epaRange + activeWheel.rangeImpact

  const handleCheckout = () => {
    onReserveConfigured({
      modelId: selectedModel.id,
      modelName: selectedModel.name,
      paintName: activePaint.name,
      wheelName: activeWheel.name,
      interiorName: activeInterior.name,
      totalPrice,
    })
  }

  return (
    <section id="configurator" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs uppercase font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Customizer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Design Your <span className="text-cyan-400 font-sans">{selectedModel.name}</span>
          </h2>
          <p className="text-zinc-400 text-base font-light">
            Tailor every specification to your exact desire. Preview paints, wheels, and interior materials in real time.
          </p>
        </div>

        {/* Configurator Main Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Canvas */}
          <div className="lg:col-span-7 sticky top-28 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950 p-4 shadow-2xl">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePaint.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900"
                >
                  <img
                    src={activePaint.image}
                    alt={activePaint.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                  
                  {/* Selected Color Badge */}
                  <div className="absolute bottom-4 left-4 bg-zinc-950/90 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 text-xs">
                    <span className="text-zinc-400 block font-mono text-[10px] uppercase">Finish</span>
                    <span className="font-bold text-white">{activePaint.name}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Telemetry Footer */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center">
                <div className="bg-zinc-900/60 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase font-mono block">Peak Power</span>
                  <span className="text-lg font-bold text-cyan-400">{selectedModel.hp} HP</span>
                </div>
                <div className="bg-zinc-900/60 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase font-mono block">Est. Range</span>
                  <span className="text-lg font-bold text-sky-400">{effectiveRange} MI</span>
                </div>
                <div className="bg-zinc-900/60 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase font-mono block">0-60 MPH</span>
                  <span className="text-lg font-bold text-amber-400">{selectedModel.acceleration}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div className="lg:col-span-5 space-y-8 bg-zinc-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
            
            {/* 1. Exterior Paint Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase font-mono tracking-widest text-zinc-400">
                  1. Exterior Paint Finish
                </label>
                <span className="text-xs font-semibold text-cyan-400">
                  {activePaint.priceDelta > 0 ? `+$${activePaint.priceDelta.toLocaleString()}` : "Included"}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {selectedModel.exteriorPaints.map((paint, index) => (
                  <button
                    key={paint.id}
                    onClick={() => setActivePaintIndex(index)}
                    className={`relative p-3 rounded-2xl border transition-all flex flex-col items-center justify-center space-y-2 ${
                      activePaintIndex === index
                        ? "border-cyan-400 bg-cyan-950/40 shadow-lg shadow-cyan-500/20"
                        : "border-white/10 bg-zinc-900/80 hover:border-white/30"
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full border border-white/20 shadow-md"
                      style={{ backgroundColor: paint.colorHex }}
                    />
                    <span className="text-[10px] text-zinc-300 font-medium text-center line-clamp-1">
                      {paint.name.split(' ')[0]}
                    </span>
                    {activePaintIndex === index && (
                      <div className="absolute top-1 right-1 w-4 h-4 bg-cyan-400 rounded-full flex items-center justify-center text-zinc-950">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Wheel Package Selector */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase font-mono tracking-widest text-zinc-400">
                  2. Wheel Package
                </label>
                <span className="text-xs font-semibold text-cyan-400">
                  {activeWheel.priceDelta > 0 ? `+$${activeWheel.priceDelta.toLocaleString()}` : "Included"}
                </span>
              </div>

              <div className="space-y-2">
                {selectedModel.wheels.map((wheel, index) => (
                  <button
                    key={wheel.id}
                    onClick={() => setActiveWheelIndex(index)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      activeWheelIndex === index
                        ? "border-cyan-400 bg-cyan-950/30"
                        : "border-white/10 bg-zinc-900/60 hover:border-white/20"
                    }`}
                  >
                    <div>
                      <span className="font-semibold text-sm block text-white">{wheel.name}</span>
                      <span className="text-xs text-zinc-400 block font-mono">
                        {wheel.size} • Range Impact: {wheel.rangeImpact === 0 ? "Optimal" : `${wheel.rangeImpact} mi`}
                      </span>
                    </div>
                    {activeWheelIndex === index && <Check className="w-5 h-5 text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Interior Leather Trim Selector */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase font-mono tracking-widest text-zinc-400">
                  3. Interior Atmosphere
                </label>
                <span className="text-xs font-semibold text-cyan-400">
                  {activeInterior.priceDelta > 0 ? `+$${activeInterior.priceDelta.toLocaleString()}` : "Included"}
                </span>
              </div>

              <div className="space-y-2">
                {selectedModel.interiors.map((interior, index) => (
                  <button
                    key={interior.id}
                    onClick={() => setActiveInteriorIndex(index)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                      activeInteriorIndex === index
                        ? "border-cyan-400 bg-cyan-950/30"
                        : "border-white/10 bg-zinc-900/60 hover:border-white/20"
                    }`}
                  >
                    <div
                      className="w-6 h-6 rounded-full border border-white/20 mt-0.5 shrink-0"
                      style={{ backgroundColor: interior.colorHex }}
                    />
                    <div className="flex-1">
                      <span className="font-semibold text-sm block text-white">{interior.name}</span>
                      <span className="text-xs text-zinc-400 leading-tight block mt-0.5 font-light">
                        {interior.description}
                      </span>
                    </div>
                    {activeInteriorIndex === index && <Check className="w-5 h-5 text-cyan-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Summary & Checkout Action */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-xs uppercase font-mono text-zinc-400 block">Total Configured Price</span>
                  <span className="text-3xl font-black text-white font-mono">
                    ${totalPrice.toLocaleString()}
                  </span>
                </div>
                <span className="text-xs text-zinc-400 font-mono">Est. Delivery: Q4 2026</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 text-zinc-950 font-bold text-sm uppercase tracking-wider rounded-full shadow-xl shadow-cyan-500/20 hover:shadow-cyan-400/40 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Reserve This Specification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
