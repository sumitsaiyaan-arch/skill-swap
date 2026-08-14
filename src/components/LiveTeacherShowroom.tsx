import React from 'react'
import DriftWall from './DriftWall'
import { Video, Star, Sparkles } from 'lucide-react'

interface LiveTeacherShowroomProps {
  onOpenVideoDemo: () => void
  onOpenSignup: () => void
}

export const LiveTeacherShowroom: React.FC<LiveTeacherShowroomProps> = ({
  onOpenVideoDemo,
  onOpenSignup,
}) => {
  const driftItems = [
    { image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80", title: "Diya Sharma", subtitle: "Guitar ➔ Python", badge: "Music" },
    { image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80", title: "Aarav Mehta", subtitle: "Python ➔ Guitar", badge: "Code" },
    { image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80", title: "Meera Kapoor", subtitle: "Figma UI ➔ Spanish", badge: "Art" },
    { image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80", title: "Rohan Verma", subtitle: "SAT Math ➔ Video Editing", badge: "Academics" },
    { image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80", title: "Ananya Roy", subtitle: "Spanish ➔ Web Dev", badge: "Languages" },
    { image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80", title: "Kabir Das", subtitle: "Blender 3D ➔ Piano", badge: "Art" },
  ]

  return (
    <section id="showroom" className="py-24 bg-zinc-50 text-zinc-900 border-t border-zinc-200">
      <div className="shell">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
              3D Drifting Student Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
              Meet verified student swappers
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Hover over tiles to lift student profiles in 3D perspective.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenVideoDemo}
              className="py-2.5 px-5 rounded-full bg-white hover:bg-zinc-100 text-zinc-900 font-semibold text-xs border border-zinc-300 flex items-center space-x-1.5 transition-colors shadow-sm"
            >
              <Video className="w-3.5 h-3.5 text-zinc-600" />
              <span>Watch Live Call Demo</span>
            </button>

            <button
              onClick={onOpenSignup}
              className="py-2.5 px-5 rounded-full bg-zinc-900 hover:bg-black text-white font-semibold text-xs transition-colors shadow-sm"
            >
              Start Free Swap
            </button>
          </div>
        </div>

        {/* 3D DriftWall Component from React Bits */}
        <div className="h-[480px] w-full rounded-3xl border border-zinc-200 bg-white overflow-hidden shadow-sm relative">
          <DriftWall
            items={driftItems}
            columns={4}
            tileWidth={230}
            tileHeight={145}
            gap={16}
            tilt={10}
            turn={-8}
            depth={60}
            speed={25}
            lift={35}
            pauseOnHover={true}
          />
        </div>

      </div>
    </section>
  )
}
