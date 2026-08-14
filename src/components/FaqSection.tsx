import React, { useState } from 'react'
import { Plus } from 'lucide-react'

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: "Is Skill Swap really free to use?",
      a: "Yes! Skill Swap operates on a SkillCoin balance. You earn SkillCoins by teaching a 45-minute video session (25 coins), and you spend SkillCoins to learn from someone else (25 coins). No real money ever changes hands."
    },
    {
      q: "How does the guardian consent requirement work?",
      a: "When creating an account, students under 18 enter their parent or guardian's email address. An automated verification link is sent for sign-off. Once approved, the student unlocks session booking and chat."
    },
    {
      q: "What if I don't feel confident enough to teach?",
      a: "Most students underrate their knowledge! If you can explain how to solve a math problem, play three songs on guitar, build a simple HTML page, or speak conversational Spanish, you are qualified to teach someone just getting started."
    },
    {
      q: "Are the video calls recorded or monitored?",
      a: "Calls are strictly private between the student and teacher. However, our automated safety monitor checks for inappropriate language, and students can click 'Report' at any moment to summon an administrator."
    },
    {
      q: "What happens if a student cancels a session?",
      a: "Sessions cancelled 24 hours in advance refund your 25 SkillCoins automatically. If a teacher fails to show up, the student is refunded instantly and the teacher receives a reliability flag."
    }
  ]

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="py-24 bg-zinc-50 border-t border-zinc-200 text-zinc-900">
      <div className="shell">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 block mb-2">
            Questions & Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Frequently asked questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="px-7 py-5 transition-colors">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-semibold text-base text-zinc-900 hover:text-black transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`h-6 w-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed animate-in fade-in duration-200">
                    {faq.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
