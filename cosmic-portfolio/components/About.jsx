'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const timeline = [
    {
      period: '2024 – 2027',
      title: 'BSc in Computer Science & Engineering',
      organization: 'Northern University Bangladesh',
      type: 'education',
      description: 'Currently pursuing Bachelor of Science degree, building strong foundation in computer science fundamentals.'
    },
    {
      period: 'Aug 2023 – Present',
      title: 'Executive – Professional Web Designer',
      organization: 'Creative IT Ltd.',
      type: 'experience',
      description: 'Leading frontend development projects with focus on user-centered design, responsive interfaces, and performance optimization.'
    },
    {
      period: '2019 – 2023',
      title: 'Diploma in Computer Technology',
      organization: 'Patuakhali Polytechnic Institute',
      type: 'education',
      description: 'Graduated with CGPA 3.27, specialized in software development and web technologies.'
    }
  ]

  const expertise = [
    'User-Centered Design',
    'Responsive Development',
    'Cross-Browser Compatibility',
    'Interactive UI Animations',
    'Performance Optimization',
    'Accessibility Standards',
    'Team Collaboration'
  ]

  const languages = [
    { name: 'English', proficiency: 'Intermediate' },
    { name: 'Bangla', proficiency: 'Native' }
  ]

  const certifications = [
    'MERN Stack Development (In Progress)',
    'Professional Web Design (Completed)',
    'Diploma in Software Application (Completed)'
  ]

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="about" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-white mb-3 sm:mb-4">
            About Me
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto px-4">
            Journeying through the cosmos of web development
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 mb-8 sm:mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-heading text-cosmic-cyan mb-4 sm:mb-6">
              MD. Enamul Houque
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-white/80 font-body leading-relaxed mb-4 sm:mb-6">
              I'm a Professional Web Designer and Frontend Developer passionate about creating 
              exceptional digital experiences. With a strong foundation in modern web technologies 
              and a keen eye for design, I transform ideas into beautiful, functional interfaces 
              that users love.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-white/80 font-body leading-relaxed">
              My approach combines technical expertise with creative problem-solving, ensuring 
              every project is responsive, accessible, and optimized for peak performance. I believe 
              in clean code, smooth animations, and interfaces that tell a story.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="mb-8 sm:mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-heading text-white mb-6 sm:mb-8 text-center">
              Experience & Education
            </h3>
            
            <div className="space-y-4 sm:space-y-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.15 + 0.5 }}
                  className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 hover:bg-white/10 transition-all duration-300 relative overflow-hidden group"
                >
                  {/* Gradient accent */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${
                    item.type === 'experience' ? 'from-cosmic-cyan to-cosmic-blue' : 'from-cosmic-purple to-cosmic-violet'
                  }`} />
                  
                  <div className="ml-4 sm:ml-6">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <span className="text-cosmic-cyan font-body font-semibold text-xs sm:text-sm lg:text-base">
                        {item.period}
                      </span>
                      <span className={`px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-body rounded-full ${
                        item.type === 'experience' 
                          ? 'bg-cosmic-cyan/20 text-cosmic-cyan' 
                          : 'bg-cosmic-violet/20 text-cosmic-violet'
                      }`}>
                        {item.type === 'experience' ? '💼 Work' : '🎓 Education'}
                      </span>
                    </div>
                    
                    <h4 className="text-lg sm:text-xl lg:text-2xl font-heading text-white mb-2 group-hover:text-cosmic-cyan transition-colors">
                      {item.title}
                    </h4>
                    
                    <p className="text-sm sm:text-base text-white/70 font-body mb-2 sm:mb-3">
                      {item.organization}
                    </p>
                    
                    <p className="text-xs sm:text-sm lg:text-base text-white/60 font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {/* Expertise */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8"
            >
              <h4 className="text-xl sm:text-2xl font-heading text-white mb-4 sm:mb-6">
                Core Expertise
              </h4>
              <div className="space-y-2 sm:space-y-3">
                {expertise.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 + 0.7 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-cosmic-cyan group-hover:scale-150 transition-transform flex-shrink-0" />
                    <span className="text-sm sm:text-base text-white/80 font-body group-hover:text-white group-hover:translate-x-2 transition-all">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Languages & Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Languages */}
              <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-heading text-white mb-4 sm:mb-6">
                  Languages
                </h4>
                <div className="space-y-3 sm:space-y-4">
                  {languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center gap-4">
                      <span className="text-sm sm:text-base text-white/80 font-body">{lang.name}</span>
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-cosmic-cyan/20 text-cosmic-cyan text-xs sm:text-sm font-body font-semibold whitespace-nowrap">
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h4 className="text-xl sm:text-2xl font-heading text-white mb-4 sm:mb-6">
                  Training & Certifications
                </h4>
                <div className="space-y-2 sm:space-y-3">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3">
                      <span className="text-cosmic-cyan text-lg sm:text-xl flex-shrink-0">✓</span>
                      <span className="text-xs sm:text-sm lg:text-base text-white/80 font-body">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
