'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: "Let's Talk", href: '#contact' }
  ]

  const handleMenuClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'py-3 sm:py-4' : 'py-4 sm:py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="container px-4 mx-auto sm:px-6">
          {/* 
            FIX: justify-between and justify-center were both present simultaneously.
            Now using a clean conditional so only one applies at a time.
          */}
          <div className={`glass rounded-full px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center transition-all duration-500 ${
            isScrolled ? 'justify-center' : 'justify-between'
          }`}>

            {/* Logo/Name — now clickable, scrolls to top */}
            <motion.a
              href="#"
              aria-label="Go to top"
              className="text-xl transition-opacity duration-300 cursor-pointer font-heading sm:text-2xl lg:text-3xl text-shadow-glow hover:opacity-80"
              layout
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <span className="text-white">Enamul</span>
              <span className="mx-1 text-cosmic-cyan">•</span>
              <span className="text-cosmic-cyan">dev</span>
            </motion.a>

            {/* Desktop Menu Items — hidden when scrolled */}
            <AnimatePresence>
              {!isScrolled && (
                <motion.div
                  className="items-center hidden gap-6 md:flex lg:gap-8"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3 }}
                >
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="relative text-sm transition-colors font-body lg:text-base text-white/80 hover:text-cosmic-cyan group whitespace-nowrap"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cosmic-cyan transition-all duration-300 group-hover:w-full" />
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile menu button — hidden when scrolled */}
            <AnimatePresence>
              {!isScrolled && (
                <motion.button
                  className="p-2 text-white md:hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Toggle menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isMobileMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </motion.button>
              )}
            </AnimatePresence>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && !isScrolled && (
          <motion.div
            className="fixed left-0 right-0 z-40 px-4 top-20 sm:top-24 sm:px-6 md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-6 space-y-4 glass rounded-2xl">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={handleMenuClick}
                  className="block py-2 text-base transition-colors border-b font-body text-white/80 hover:text-cosmic-cyan border-white/10 last:border-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}