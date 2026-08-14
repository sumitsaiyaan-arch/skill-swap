import React, { useState } from 'react'
import { X, Mic, MicOff, Video, VideoOff, Monitor, MessageSquare, Coins, Send, Sparkles } from 'lucide-react'

interface VideoCallModalProps {
  isOpen: boolean
  onClose: () => void
}

export const VideoCallModal: React.FC<VideoCallModalProps> = ({ isOpen, onClose }) => {
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [messages, setMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: "Diya (Teacher)", text: "Hey Aarav! Ready to practice the acoustic chord transitions?", time: "14:02" },
    { sender: "Aarav (Student)", text: "Yes! Got my guitar tuned. Ready when you are!", time: "14:03" }
  ])
  const [chatInput, setChatInput] = useState('')
  const [sessionCompleted, setSessionCompleted] = useState(false)

  if (!isOpen) return null

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return
    setMessages(prev => [...prev, { sender: "You", text: chatInput, time: "14:05" }])
    setChatInput('')
  }

  const handleCompleteSession = () => {
    setSessionCompleted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-5xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[82vh] text-zinc-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/80 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900 border border-zinc-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Main Video Stream Stage */}
        <div className="flex-1 relative bg-zinc-900 flex flex-col justify-between p-6 overflow-hidden text-white">
          
          {/* Header HUD */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-3 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <span className="text-xs font-bold text-white block">Guitar Masterclass & Python Swap</span>
                <span className="text-[10px] text-emerald-400 font-mono">LIVE • 42:18 Elapsed</span>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-mono text-emerald-300">
              <Coins className="w-3.5 h-3.5 text-emerald-400" />
              <span>Reward: +25 SkillCoins</span>
            </div>
          </div>

          {/* Video Stream Feed */}
          <div className="relative my-auto aspect-[16/9] w-full max-w-3xl mx-auto rounded-xl overflow-hidden bg-black border border-white/10 shadow-2xl flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80"
              alt="Diya Teacher"
              className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs border border-white/10">
              <span className="font-bold text-white block">Diya (Teaching Acoustic Guitar)</span>
              <span className="text-[10px] text-emerald-400 font-mono">Audio & Video Connected</span>
            </div>

            {/* Self PIP View */}
            <div className="absolute bottom-4 right-4 w-32 aspect-[16/10] rounded-lg overflow-hidden border-2 border-white bg-zinc-800 shadow-xl">
              {isVideoOn ? (
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                  alt="Your Self View"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-500 text-[10px]">
                  Camera Off
                </div>
              )}
            </div>

            {sessionCompleted && (
              <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-white">Session Finished!</h4>
                <div className="px-5 py-2.5 rounded-xl bg-emerald-950 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
                  +25 SkillCoins Transferred to Wallet
                </div>
              </div>
            )}

          </div>

          {/* Controls */}
          <div className="relative z-10 flex items-center justify-center space-x-3 bg-black/70 backdrop-blur-md p-2.5 rounded-xl border border-white/10 max-w-md mx-auto w-full">
            <button
              onClick={() => setIsMicOn(!isMicOn)}
              className={`p-2.5 rounded-lg border transition-colors ${
                isMicOn ? "bg-zinc-800 border-white/10 text-white" : "bg-red-950 border-red-500 text-red-400"
              }`}
            >
              {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-2.5 rounded-lg border transition-colors ${
                isVideoOn ? "bg-zinc-800 border-white/10 text-white" : "bg-red-950 border-red-500 text-red-400"
              }`}
            >
              {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`p-2.5 rounded-lg border transition-colors ${
                isScreenSharing ? "bg-sky-950 border-sky-400 text-sky-300" : "bg-zinc-800 border-white/10 text-white"
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>

            <button
              onClick={handleCompleteSession}
              className="px-4 py-2 rounded-lg bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors shadow-md"
            >
              End Call & Claim
            </button>
          </div>

        </div>

        {/* Right Sidebar Chat */}
        <div className="w-full lg:w-80 bg-zinc-50 border-l border-zinc-200 flex flex-col justify-between p-4">
          <div>
            <div className="flex items-center space-x-2 border-b border-zinc-200 pb-3 mb-4">
              <MessageSquare className="w-4 h-4 text-zinc-700" />
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 font-mono">In-Call Chat</span>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[50vh] pr-1">
              {messages.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-zinc-200 space-y-1 shadow-sm">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                    <span className="font-bold text-zinc-900">{m.sender}</span>
                    <span>{m.time}</span>
                  </div>
                  <p className="text-xs text-zinc-800">{m.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendChat} className="pt-3 border-t border-zinc-200 flex gap-2">
            <input
              type="text"
              placeholder="Message Diya..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              className="flex-1 px-3 py-2 bg-white border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:border-zinc-900"
            />
            <button
              type="submit"
              className="p-2 bg-zinc-900 text-white rounded-xl hover:bg-black transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
