import React from 'react'
import { ShieldCheck, Video, UserCheck, Flag, Coins } from 'lucide-react'

export const TrustGlassGrid: React.FC = () => {
  const cards = [
    {
      icon: Video,
      title: "Encrypted Video Only",
      desc: "Skill Swap never arranges in-person meetings. Every session takes place over encrypted in-browser video calls."
    },
    {
      icon: UserCheck,
      title: "Guardian Verification First",
      desc: "Students under 18 require parental sign-off before unlocking messaging or video session booking."
    },
    {
      icon: Flag,
      title: "1-Click Safety Moderation",
      desc: "Every profile, message, and active video call includes an instant report trigger routed directly to priority moderators."
    },
    {
      icon: Coins,
      title: "Zero Money Economy",
      desc: "No credit cards or hidden payments. Teaching earns SkillCoins that cover learning sessions 100% free."
    }
  ]

  return (
    <section id="trust" className="py-24 bg-white text-zinc-900 border-t border-zinc-200">
      <div className="shell">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
            Safety & Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Built for student safety first
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, idx) => {
            const IconComp = c.icon
            return (
              <div
                key={idx}
                className="card-clean p-7 flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center mb-5 text-zinc-800">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 mb-2">
                    {c.title}
                  </h3>
                  
                  <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                    {c.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 text-[10px] uppercase font-mono text-zinc-500 font-medium flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Protocol Active</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
