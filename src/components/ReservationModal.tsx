import React, { useState } from 'react'
import { submitReservation, ReservationResult } from '../lib/api'
import { X, CheckCircle, Shield, Loader2, ArrowRight } from 'lucide-react'

interface ReservationModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedModelId?: string
  configuredDetails?: {
    modelName: string
    paintName: string
    wheelName: string
    interiorName: string
    totalPrice: number
  } | null
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  preselectedModelId = 'air-sapphire',
  configuredDetails,
}) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [reservationResult, setReservationResult] = useState<ReservationResult | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) return

    setLoading(true)
    const res = await submitReservation({
      name,
      email,
      phone,
      modelId: preselectedModelId,
      exteriorColor: configuredDetails?.paintName,
      interiorColor: configuredDetails?.interiorName,
    })

    setLoading(false)
    if (res) {
      setReservationResult(res)
    }
  }

  const handleReset = () => {
    setReservationResult(null)
    setName('')
    setEmail('')
    setPhone('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      
      <div className="relative w-full max-w-lg bg-zinc-900 border border-white/15 rounded-3xl p-8 shadow-2xl overflow-hidden text-white">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-6 right-6 p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!reservationResult ? (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-2">
                <Shield className="w-3.5 h-3.5" />
                <span>Priority Deposit Checkout</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                Reserve Your {configuredDetails ? configuredDetails.modelName : 'Lucid Vehicle'}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Fully refundable $1,000 priority reservation deposit connected to Express REST API.
              </p>
            </div>

            {configuredDetails && (
              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/10 text-xs space-y-1 font-mono">
                <div className="flex justify-between text-zinc-300">
                  <span>Specification:</span>
                  <span className="text-white font-bold">{configuredDetails.modelName}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Exterior Finish:</span>
                  <span className="text-cyan-300">{configuredDetails.paintName}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Wheel Package:</span>
                  <span className="text-sky-300">{configuredDetails.wheelName}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Interior Atmosphere:</span>
                  <span className="text-amber-300">{configuredDetails.interiorName}</span>
                </div>
                <div className="flex justify-between text-white font-bold pt-2 border-t border-white/10 text-sm">
                  <span>Total MSRP:</span>
                  <span>${configuredDetails.totalPrice.toLocaleString()}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-mono text-zinc-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Sumit Sharma"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono text-zinc-400 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="sumit@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono text-zinc-400 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 019-2834"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-white/10 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-2 bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 text-zinc-950 font-bold text-xs uppercase tracking-wider rounded-full shadow-xl shadow-cyan-500/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Express API Submission...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Priority Deposit ($1,000)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Receipt view */
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">Reservation Confirmed!</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Thank you {reservationResult.name}. Your priority reservation has been recorded in the Express database.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/10 text-left text-xs font-mono space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-400">Reservation Code:</span>
                <span className="text-cyan-400 font-bold">{reservationResult.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Model:</span>
                <span className="text-white">{reservationResult.modelId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Estimated Delivery:</span>
                <span className="text-amber-300">{reservationResult.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Deposit Status:</span>
                <span className="text-emerald-400">Paid ($1,000)</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs uppercase tracking-wider rounded-full transition-colors"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
