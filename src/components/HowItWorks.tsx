import React from 'react'
import { ArrowUpRight } from 'lucide-react'

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "List both sides",
      desc: "Add what you can teach and what you want to learn. Nobody is only a teacher or only a student in our ecosystem."
    },
    {
      num: "02",
      title: "Get matched",
      desc: "We pair you with people who want what you have — and have what you want. Two-way swaps always rank first."
    },
    {
      num: "03",
      title: "Meet on video",
      desc: "Book a session, join the call right inside the platform. Teaching earns 25 SkillCoins; learning spends 25."
    }
  ]

  return (
    <section id="how-it-works" className="border-y border-zinc-200 bg-zinc-50 py-20">
      <div className="shell">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
            Process Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Three steps to start swapping skills
          </h2>
        </div>

        {/* 01 02 03 Grid */}
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="card-clean p-8 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-bold text-zinc-500 block mb-4">
                  {step.num}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900">
                <span>Step {step.num} of 03</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
