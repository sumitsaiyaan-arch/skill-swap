import React, { useState } from 'react'
import { OptionWheel } from './OptionWheel'
import { ArrowRight, Code, Music, Palette, BookOpen, MessageSquare, Compass } from 'lucide-react'

interface SkillExchangeGridProps {
  onSelectCategory: (catId: string) => void
}

export const SkillExchangeGrid: React.FC<SkillExchangeGridProps> = ({ onSelectCategory }) => {
  const [selectedIdx, setSelectedIdx] = useState(0)

  const categories = [
    {
      id: "code-and-tech",
      icon: Code,
      emoji: "💻",
      title: "Code & Tech",
      desc: "Programming, websites, and the things you can build with a laptop and an afternoon.",
      topics: ["Python", "React & Web", "AI Prompting", "Game Dev"]
    },
    {
      id: "music",
      icon: Music,
      emoji: "🎸",
      title: "Music & Production",
      desc: "Instruments, voice, and making tracks of your own in Logic or Ableton.",
      topics: ["Guitar", "Piano", "Vocal Training", "FL Studio"]
    },
    {
      id: "art-and-design",
      icon: Palette,
      emoji: "🎨",
      title: "Art & UI/UX Design",
      desc: "Drawing by hand, drawing on screen in Figma, and making things look right.",
      topics: ["Figma UI", "Digital Illustration", "Blender 3D", "Photoshop"]
    },
    {
      id: "academics",
      icon: BookOpen,
      emoji: "📐",
      title: "Academics",
      desc: "The subjects from school, explained by someone who just sat the same paper.",
      topics: ["SAT Math", "AP Physics", "Chemistry", "Essay Writing"]
    },
    {
      id: "languages",
      icon: MessageSquare,
      emoji: "🗣️",
      title: "Languages",
      desc: "Speaking and writing more confidently in more than one language.",
      topics: ["Spanish", "Japanese", "French Basics", "ESL Practice"]
    },
    {
      id: "life-skills",
      icon: Compass,
      emoji: "🧭",
      title: "Life Skills",
      desc: "The things that are not on the syllabus but decide how the year goes.",
      topics: ["Time Management", "Public Speaking", "Personal Finance", "Chess"]
    }
  ]

  const activeCategory = categories[selectedIdx % categories.length]

  return (
    <section id="categories" className="py-24 bg-white text-zinc-900 border-t border-zinc-200">
      <div className="shell">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
            Interactive Wheel Explorer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Scroll or drag to explore categories
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Use the 3D OptionWheel below to browse live student subjects.
          </p>
        </div>

        {/* OptionWheel & Active Category Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: 3D Option Wheel Component */}
          <div className="lg:col-span-5 h-[340px] border border-zinc-200 rounded-2xl bg-zinc-50 overflow-hidden relative shadow-sm">
            <OptionWheel
              items={categories.map(c => `${c.emoji} ${c.title}`)}
              defaultSelected={0}
              onChange={(idx) => setSelectedIdx(idx)}
              textColor="#a1a1aa"
              activeColor="#09090b"
              fontSize={1.8}
              spacing={1.5}
              inset={30}
              curve={1.1}
            />
          </div>

          {/* Right: Active Category Showcase Card */}
          <div className="lg:col-span-7 card-clean p-8 space-y-6 flex flex-col justify-between h-[340px]">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-3xl">{activeCategory.emoji}</span>
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900">{activeCategory.title}</h3>
                  <span className="text-xs text-emerald-600 font-mono font-semibold">Active Category Selected</span>
                </div>
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                {activeCategory.desc}
              </p>

              <div className="mt-6">
                <span className="text-xs font-mono font-semibold uppercase text-zinc-400 block mb-2">
                  Popular Topics Taught:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeCategory.topics.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-xs font-medium text-zinc-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelectCategory(activeCategory.id)}
              className="btn-polish py-3 px-6 rounded-full bg-zinc-900 hover:bg-black text-white font-semibold text-xs uppercase tracking-wider self-start flex items-center space-x-2"
            >
              <span>Explore {activeCategory.title} Teachers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  )
}
