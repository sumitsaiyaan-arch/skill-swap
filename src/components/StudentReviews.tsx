import React from 'react'
import { Star, CheckCircle2 } from 'lucide-react'

export const StudentReviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Aryan S.",
      grade: "Class 11",
      skillLearned: "Python Basics",
      skillTaught: "Guitar",
      review: "I never thought I could learn Python this fast. Diya explained loops using music analogies, which totally made sense! Earned enough SkillCoins teaching guitar to take 3 more coding classes.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      name: "Neha K.",
      grade: "Class 9",
      skillLearned: "Figma UI",
      skillTaught: "French",
      review: "The video calls are super crisp and lag-free. My design mentor was patient and showed me all the shortcuts. Traded my French knowledge for design skills without spending a dime.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      name: "Rishi M.",
      grade: "Class 12",
      skillLearned: "SAT Math",
      skillTaught: "Video Editing",
      review: "Being taught by someone who just took the SAT last year is a game-changer. They know the exact traps to avoid. My practice score went up 120 points in just 3 weeks of swapping.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80"
    }
  ]

  return (
    <section className="py-24 bg-[var(--canvas-soft)] text-[var(--ink-primary)] border-t border-[var(--border-subtle)]">
      <div className="shell">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink-muted)] block mb-2">
            Verified Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Swappers who leveled up
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-4">
            Hear from students who traded their existing knowledge for entirely new skillsets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="card-clean p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1 mb-4 text-emerald-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-[var(--ink-primary)] text-sm leading-relaxed mb-6">
                  &quot;{review.review}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)]"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink-primary)] flex items-center gap-1">
                      {review.name}
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </h4>
                    <span className="text-[10px] text-[var(--ink-muted)] font-mono">{review.grade}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] block text-[var(--ink-muted)] uppercase tracking-wider font-semibold">Learned</span>
                  <span className="text-xs font-bold text-emerald-600">{review.skillLearned}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
