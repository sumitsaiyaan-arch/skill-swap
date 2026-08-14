import React from 'react'
import { ShieldCheck, Video, UserCheck, Flag, Lock, Sparkles } from 'lucide-react'

export const SafetyTrustSection: React.FC = () => {
  return (
    <section id="safety" className="py-20 border-t border-[var(--color-line)] bg-[var(--color-surface-soft)]">
      <div className="shell">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-2">Safety & Trust</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
            Built for students, so safety is not optional
          </h2>
          <p className="mt-3 text-base text-[var(--color-slate)]">
            We designed every feature from day one to ensure a secure, respectful, and verified learning environment.
          </p>
        </div>

        {/* 3 Column Cards */}
        <div className="grid gap-8 sm:grid-cols-3">
          
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
              <Video className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--color-ink)] mb-2">Video only, always</h3>
            <p className="text-sm text-[var(--color-slate)] leading-relaxed">
              Skill Swap never arranges meetings in person. Every session happens on an encrypted video call inside the platform.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--color-ink)] mb-2">Guardian consent first</h3>
            <p className="text-sm text-[var(--color-slate)] leading-relaxed">
              No student can book or message anyone until a parent or guardian has signed off, and that record is securely preserved.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[var(--color-primary)] flex items-center justify-center mb-5">
              <Flag className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[var(--color-ink)] mb-2">Report from anywhere</h3>
            <p className="text-sm text-[var(--color-slate)] leading-relaxed">
              Every profile, video call, and chat has an instant report button. Safety reports go directly to the top of our moderation queue.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
