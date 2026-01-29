'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar.jsx'
import Hero from '@/components/Hero.jsx'
import Services from '@/components/Services.jsx'
import Skills from '@/components/Skills.jsx'
import Portfolio from '@/components/Portfolio.jsx'
import About from '@/components/About.jsx'
import Contact from '@/components/Contact.jsx'
import Footer from '@/components/Footer.jsx'

// Dynamic imports for performance
const UniverseBackground = dynamic(() => import('@/components/UniverseBackground.jsx'), {
  ssr: false,
})

const CustomCursor = dynamic(() => import('@/components/CustomCursor.jsx'), {
  ssr: false,
})

export default function Home() {
  return (
    <main className="relative">
      {/* Background */}
      <UniverseBackground />
      
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Sections */}
      <div className="scroll-snap-container">
        <div className="scroll-snap-section">
          <Hero />
        </div>
        
        <div className="scroll-snap-section">
          <About />
        </div>
        
        <div className="scroll-snap-section">
          <Services />
        </div>
        
        <div className="scroll-snap-section">
          <Skills />
        </div>
        
        <div className="scroll-snap-section">
          <Portfolio />
        </div>
        
        <div className="scroll-snap-section">
          <Contact />
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
