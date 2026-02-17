'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

// ✅ Import Lucide icons
import { Paintbrush, Monitor, Atom, Sparkles, Zap } from 'lucide-react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: <Paintbrush size={30} className="text-cosmic-cyan" />,
      title: 'Frontend Web Design',
      description:
        'Creating stunning, pixel-perfect interfaces that bring your vision to life with modern design principles and attention to detail.',
    },
    {
      icon: <Monitor size={30} className="text-cosmic-cyan" />,
      title: 'Responsive UI Development',
      description:
        'Building fluid, mobile-first experiences that work flawlessly across all devices and screen sizes.',
    },
    {
      icon: <Atom size={30} className="text-cosmic-cyan" />,
      title: 'React & Next.js Websites',
      description:
        'Developing high-performance web applications using cutting-edge React and Next.js technologies for optimal user experience.',
    },
    {
      icon: <Sparkles size={30} className="text-cosmic-cyan" />,
      title: 'UI Animation & Interaction Design',
      description:
        'Crafting smooth, delightful animations and micro-interactions that make interfaces feel alive and engaging.',
    },
    {
      icon: <Zap size={30} className="text-cosmic-cyan" />,
      title: 'Performance Optimization',
      description:
        'Ensuring lightning-fast load times and smooth interactions through code optimization and best practices.',
    },
  ]

  return (
    <section
      className="min-h-screen px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
      id="services"
      ref={ref}
    >
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-3 text-3xl text-white sm:text-4xl md:text-5xl lg:text-6xl font-heading sm:mb-4">
            Services
          </h2>
          <p className="max-w-2xl px-4 mx-auto text-base sm:text-lg lg:text-xl text-white/70 font-body">
            Bringing cosmic-level creativity to every project
          </p>
        </motion.div>

        <div className="grid max-w-6xl grid-cols-1 gap-4 mx-auto sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-6 cursor-pointer glass rounded-xl sm:rounded-2xl sm:p-8 cosmic-glow-hover group"
            >
              <motion.div
                className="mb-4 sm:mb-6"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>

              <h3 className="mb-3 text-lg text-white transition-colors sm:text-xl lg:text-2xl font-heading sm:mb-4 group-hover:text-cosmic-cyan">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed sm:text-base text-white/70 font-body">
                {service.description}
              </p>

              <div className="flex items-center mt-4 transition-transform sm:mt-6 text-cosmic-cyan group-hover:translate-x-2">
                <span className="text-sm font-semibold font-body sm:text-base">
                  Learn more
                </span>
                <svg
                  className="w-4 h-4 ml-2 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
