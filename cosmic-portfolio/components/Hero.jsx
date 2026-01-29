'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import porfile_image  from '../public/images/1705833412892.jpg'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  const roles = ['Designer', 'Developer']
  const prefix = 'I am a Web '

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[loopNum % roles.length]

      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
        setTypingSpeed(150)

        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
        setTypingSpeed(75)

        if (displayText === '') {
          setIsDeleting(false)
          setLoopNum(loopNum + 1)
        }
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, loopNum, typingSpeed])

  return (
    <section className="flex items-center justify-center min-h-screen px-4 pt-20 pb-10 sm:px-6 lg:px-8" id="home">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row sm:gap-10 lg:gap-16">

          {/* Profile Image - Shows First on Mobile */}
          <motion.div
            className="flex items-center justify-center order-1 w-full lg:w-1/2 lg:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              {/* Galaxy spinner rings */}
              <div className="absolute inset-0 hidden -m-8 sm:-m-10 lg:-m-12 sm:block">
                <div className="w-full h-full border-2 rounded-full border-cosmic-cyan/30 animate-spin-slow" />
              </div>
              <div className="absolute inset-0 hidden -m-12 sm:-m-16 lg:-m-20 sm:block">
                <div className="w-full h-full border-2 rounded-full border-cosmic-violet/20 animate-spin-slower" style={{ animationDirection: 'reverse' }} />
              </div>

              {/* Profile image */}
              <div className="relative z-10 w-48 h-48 overflow-hidden rounded-full sm:w-56 sm:h-56 lg:w-72 lg:h-72 cosmic-glow">
                <div className="relative flex items-center justify-center w-full h-full bg-gradient-to-br from-cosmic-purple to-cosmic-blue">

                  <Image
                    src={porfile_image}
                    alt="MD Enamul Haque - Web Designer & Frontend Developer"
                    fill
                    priority
                    className="object-cover rounded-full"
                  />

                </div>
              </div>

              {/* Floating particles */}
              <motion.div
                className="absolute w-2 h-2 rounded-full -top-2 sm:-top-4 -right-2 sm:-right-4 sm:w-3 sm:h-3 bg-cosmic-cyan"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
              <motion.div
                className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cosmic-violet"
                animate={{
                  y: [0, 20, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            </div>
          </motion.div>

          {/* Text Content - Shows After Image on Mobile */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 w-full space-y-4 text-center lg:w-1/2 sm:space-y-6 lg:text-left lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="mb-2 text-sm text-cosmic-cyan sm:text-base lg:text-lg xl:text-xl font-body">
                Hello, I'm
              </h2>
              <h1 className="mb-2 text-3xl leading-tight text-white break-words sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading sm:mb-4">
                Enamul Houque
              </h1>
            </motion.div>

            <motion.div
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-body text-white min-h-[2em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <span className="block sm:inline">{prefix}</span>
              <span className="text-cosmic-cyan">{displayText}</span>
              <span className="typing-cursor" />
            </motion.div>

            <motion.p
              className="max-w-xl mx-auto text-sm leading-relaxed sm:text-base lg:text-lg text-white/70 lg:mx-0 font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              A passionate frontend developer crafting beautiful, responsive web experiences.
              I specialize in transforming ideas into elegant, user-friendly interfaces with
              smooth animations and modern design principles. Every pixel matters, every
              interaction tells a story.
            </motion.p>

            <motion.div
              className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row sm:gap-4 lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <a
                href="#portfolio"
                className="w-full px-6 py-3 text-sm font-semibold text-center transition-all duration-300 rounded-full sm:w-auto sm:px-8 bg-cosmic-cyan text-cosmic-black font-body hover:bg-cosmic-violet cosmic-glow sm:text-base"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="w-full px-6 py-3 text-sm font-semibold text-center text-white transition-all duration-300 rounded-full sm:w-auto sm:px-8 glass font-body hover:bg-white/10 sm:text-base"
              >
                Let's Talk
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
