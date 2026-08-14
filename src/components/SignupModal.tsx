import React, { useState } from 'react'
import { X, CheckCircle2, ArrowRight } from 'lucide-react'

interface SignupModalProps {
  isOpen: boolean
  onClose: () => void
}

export const SignupModal: React.FC<SignupModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [teachSkill, setTeachSkill] = useState('')
  const [learnSkill, setLearnSkill] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) return
    setIsSuccess(true)
  }

  const handleReset = () => {
    setIsSuccess(false)
    setName('')
    setEmail('')
    setTeachSkill('')
    setLearnSkill('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-8 shadow-2xl text-zinc-900">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div className="space-y-5">
            <div>
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-block mb-2">
                25 Free SkillCoins Included
              </span>
              <h3 className="text-2xl font-extrabold text-zinc-900">Create Account</h3>
              <p className="text-xs text-zinc-500 mt-1">
                List what you can teach and what you want to learn to get matched.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs uppercase font-mono font-semibold text-zinc-500 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Diya Sharma"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono font-semibold text-zinc-500 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="diya@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-mono font-semibold text-zinc-500 mb-1">
                    Can Teach
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Guitar"
                    value={teachSkill}
                    onChange={e => setTeachSkill(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs text-zinc-900 focus:outline-none focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-mono font-semibold text-zinc-500 mb-1">
                    Wants to Learn
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Python"
                    value={learnSkill}
                    onChange={e => setLearnSkill(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs text-zinc-900 focus:outline-none focus:border-zinc-900"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-2 bg-zinc-900 hover:bg-black text-white rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">Welcome, {name}!</h3>
              <p className="text-xs text-zinc-500 mt-1">
                25 SkillCoins have been credited to your wallet balance.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-zinc-900 text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-black transition-colors"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
