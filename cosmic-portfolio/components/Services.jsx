'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: '🎨',
      title: 'Frontend Web Design',
      description: 'Creating stunning, pixel-perfect interfaces that bring your vision to life with modern design principles and attention to detail.'
    },
    {
      icon: '📱',
      title: 'Responsive UI Development',
      description: 'Building fluid, mobile-first experiences that work flawlessly across all devices and screen sizes.'
    },
    {
      icon: '⚛️',
      title: 'React & Next.js Websites',
      description: 'Developing high-performance web applications using cutting-edge React and Next.js technologies for optimal user experience.'
    },
    {
      icon: '✨',
      title: 'UI Animation & Interaction Design',
      description: 'Crafting smooth, delightful animations and micro-interactions that make interfaces feel alive and engaging.'
    },
    {
      icon: '⚡',
      title: 'Performance Optimization',
      description: 'Ensuring lightning-fast load times and smooth interactions through code optimization and best practices.'
    }
  ]

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="services" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-white mb-3 sm:mb-4">
            Services
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto px-4">
            Bringing cosmic-level creativity to every project
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 cosmic-glow-hover group cursor-pointer"
            >
              <motion.div
                className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              
              <h3 className="text-lg sm:text-xl lg:text-2xl font-heading text-white mb-3 sm:mb-4 group-hover:text-cosmic-cyan transition-colors">
                {service.title}
              </h3>
              
              <p className="text-sm sm:text-base text-white/70 font-body leading-relaxed">
                {service.description}
              </p>

              <div className="mt-4 sm:mt-6 flex items-center text-cosmic-cyan group-hover:translate-x-2 transition-transform">
                <span className="font-body font-semibold text-sm sm:text-base">Learn more</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
