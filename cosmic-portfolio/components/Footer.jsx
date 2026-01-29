'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-8 sm:py-12 px-4 sm:px-6 overflow-hidden">
      {/* Cosmic fade background */}
      <div className="absolute inset-0 bg-gradient-to-t from-cosmic-purple/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-4 sm:space-y-6"
        >
          {/* Logo */}
          <div className="font-heading text-xl sm:text-2xl text-shadow-glow">
            <span className="text-white">Enamul</span>
            <span className="text-cosmic-cyan mx-1">•</span>
            <span className="text-cosmic-cyan">dev</span>
          </div>

          {/* Tagline */}
          <p className="text-white/60 font-body text-xs sm:text-sm max-w-md mx-auto px-4">
            Crafting digital experiences from across the cosmos
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 py-3 sm:py-4">
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-cosmic-cyan" />
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cosmic-cyan animate-pulse" />
            <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-cosmic-cyan" />
          </div>

          {/* Copyright */}
          <p className="text-white/40 font-body text-xs sm:text-sm px-4">
            © {currentYear} Enamul Houque. Designed & Built with 💜 in the digital universe
          </p>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-body px-4">
            <a href="#about" className="text-white/50 hover:text-cosmic-cyan transition-colors">
              About
            </a>
            <span className="text-white/30">•</span>
            <a href="#portfolio" className="text-white/50 hover:text-cosmic-cyan transition-colors">
              Portfolio
            </a>
            <span className="text-white/30">•</span>
            <a href="#services" className="text-white/50 hover:text-cosmic-cyan transition-colors">
              Services
            </a>
            <span className="text-white/30">•</span>
            <a href="#contact" className="text-white/50 hover:text-cosmic-cyan transition-colors">
              Contact
            </a>
          </div>

          {/* Floating stars decoration */}
          <div className="absolute top-0 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse opacity-50" />
          <div className="absolute bottom-0 right-1/3 w-1 h-1 bg-cosmic-cyan rounded-full animate-pulse opacity-50" style={{ animationDelay: '1s' }} />
        </motion.div>
      </div>
    </footer>
  )
}
