'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState('hard')

  const hardSkills = [
    { name: 'HTML5 & CSS3', level: 95 },
    { name: 'JavaScript (React.js)', level: 90 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'Bootstrap', level: 85 },
    { name: 'Git & GitHub', level: 88 },
    { name: 'Adobe Photoshop', level: 80 },
    { name: 'MS Office', level: 85 }
  ]

  const softSkills = [
    { name: 'Communication', level: 90 },
    { name: 'Team Collaboration', level: 92 },
    { name: 'Time Management', level: 88 },
    { name: 'Problem Solving', level: 93 },
    { name: 'Organization', level: 87 }
  ]

  const currentSkills = activeTab === 'hard' ? hardSkills : softSkills

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="skills" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-white mb-3 sm:mb-4">
            Skills
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto px-4">
            A constellation of abilities orbiting around creativity
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 px-4"
        >
          <button
            onClick={() => setActiveTab('hard')}
            className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-body font-semibold transition-all duration-300 text-sm sm:text-base ${
              activeTab === 'hard'
                ? 'bg-cosmic-cyan text-cosmic-black cosmic-glow'
                : 'glass text-white hover:bg-white/10'
            }`}
          >
            Technical Skills
          </button>
          <button
            onClick={() => setActiveTab('soft')}
            className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-body font-semibold transition-all duration-300 text-sm sm:text-base ${
              activeTab === 'soft'
                ? 'bg-cosmic-cyan text-cosmic-black cosmic-glow'
                : 'glass text-white hover:bg-white/10'
            }`}
          >
            Soft Skills
          </button>
        </motion.div>

        {/* Skills Display */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="space-y-4 sm:space-y-6 lg:space-y-8"
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {currentSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-lg sm:rounded-xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 gap-2">
                  <h3 className="text-base sm:text-lg lg:text-xl font-body font-semibold text-white">
                    {skill.name}
                  </h3>
                  <span className="text-cosmic-cyan font-body font-bold text-sm sm:text-base">
                    {skill.level}%
                  </span>
                </div>
                
                <div className="skill-progress">
                  <motion.div
                    className="skill-progress-fill"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Orbital Decoration - Hidden on Mobile */}
        <div className="relative mt-16 sm:mt-20 h-48 sm:h-64 hidden lg:block">
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative w-64 h-64">
              {/* Center */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-cosmic-cyan/20 cosmic-glow" />
              
              {/* Orbiting elements */}
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-8 h-8"
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 20 + i * 5,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{
                    transformOrigin: `${60 + i * 20}px 0px`
                  }}
                >
                  <div className="w-full h-full rounded-full bg-cosmic-violet/50 cosmic-glow" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
