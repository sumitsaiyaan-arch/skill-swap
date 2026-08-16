// Web Audio API Futuristic EV Sound Engine
class FuturisticAudioEngine {
  private ctx: AudioContext | null = null
  private osc: OscillatorNode | null = null
  private gain: GainNode | null = null
  public isMuted: boolean = false

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
    }
  }

  public playEnginePulse(freq = 180, duration = 0.3) {
    if (this.isMuted) return
    try {
      this.init()
      if (!this.ctx) return

      if (this.ctx.state === 'suspended') {
        this.ctx.resume()
      }

      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(freq * 1.8, this.ctx.currentTime + duration)

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + duration)
    } catch (_e) {
      // Ignore audio restriction errors
    }
  }

  public playClick() {
    this.playEnginePulse(340, 0.08)
  }

  public playBoost() {
    this.playEnginePulse(120, 0.6)
  }
}

export const soundEngine = new FuturisticAudioEngine()
