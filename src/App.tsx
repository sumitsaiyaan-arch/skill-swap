import React, { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { HowItWorks } from './components/HowItWorks'
import { SkillCoinCalculator } from './components/SkillCoinCalculator'
import { SkillExchangeGrid } from './components/SkillExchangeGrid'
import { LiveTeacherShowroom } from './components/LiveTeacherShowroom'
import { TrustGlassGrid } from './components/TrustGlassGrid'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { StudentReviews } from './components/StudentReviews'
import { SignupModal } from './components/SignupModal'
import { VideoCallModal } from './components/VideoCallModal'

export function App() {
  const [isSignupOpen, setIsSignupOpen] = useState(false)
  const [isVideoDemoOpen, setIsVideoDemoOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-[var(--canvas-bg)] text-[var(--ink-primary)] min-h-screen font-sans selection:bg-[var(--ink-primary)] selection:text-[var(--canvas-bg)]">
      
      {/* Navigation Bar */}
      <Navbar
        onOpenSignup={() => setIsSignupOpen(true)}
        onNavigateSection={scrollToSection}
        onOpenVideoDemo={() => setIsVideoDemoOpen(true)}
      />

      {/* Hero Banner */}
      <HeroSection
        onOpenSignup={() => setIsSignupOpen(true)}
        onOpenVideoDemo={() => setIsVideoDemoOpen(true)}

      />

      {/* 01 / 02 / 03 How it Works */}
      <HowItWorks />

      {/* Interactive SkillCoin Calculator */}
      <SkillCoinCalculator />

      {/* Categories Grid */}
      <SkillExchangeGrid
        onSelectCategory={() => setIsSignupOpen(true)}
      />

      {/* Browse Verified Student Teachers */}
      <LiveTeacherShowroom
        onOpenVideoDemo={() => setIsVideoDemoOpen(true)}
        onOpenSignup={() => setIsSignupOpen(true)}
      />

      {/* Safety & Trust Grid */}
      <TrustGlassGrid />

      {/* FAQ Accordion Section */}
      <FaqSection />

      {/* Student Testimonials */}
      <StudentReviews />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <SignupModal
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
      />

      <VideoCallModal
        isOpen={isVideoDemoOpen}
        onClose={() => setIsVideoDemoOpen(false)}
      />

    </div>
  )
}

export default App
