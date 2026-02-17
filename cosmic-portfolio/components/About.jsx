'use client'

import { motion, useInView } from 'framer-motion'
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
      description:
        'Currently pursuing Bachelor of Science degree, building strong foundation in computer science fundamentals.'
    },
    {
      period: 'Aug 2023 – Present',
      title: 'Executive – Professional Web Designer',
      organization: 'Creative IT Ltd.',
      type: 'experience',
      description:
        'Leading frontend development projects with focus on user-centered design, responsive interfaces, and performance optimization.'
    },
    {
      period: '2019 – 2023',
      title: 'Diploma in Computer Technology',
      organization: 'Patuakhali Polytechnic Institute',
      type: 'education',
      description:
        'Graduated with CGPA 3.27, specialized in software development and web technologies.'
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
    <section
      className="min-h-screen px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
      id="about"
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
            About Me
          </h2>
          <p className="max-w-2xl px-4 mx-auto text-base sm:text-lg lg:text-xl text-white/70 font-body">
            Journeying through the cosmos of web development
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="p-6 mb-8 glass rounded-2xl sm:rounded-3xl sm:p-8 lg:p-12 sm:mb-12"
          >
            <h3 className="mb-4 text-2xl sm:text-3xl font-heading text-cosmic-cyan sm:mb-6">
              MD. Enamul Haque
            </h3>

            <p className="mb-4 text-sm leading-relaxed sm:text-base lg:text-lg text-white/80 font-body sm:mb-6">
              I&apos;m a Professional Web Designer and Frontend Developer passionate about creating
              exceptional digital experiences. With a strong foundation in modern web technologies
              and a keen eye for design, I transform ideas into beautiful, functional interfaces
              that users love.
            </p>

            <p className="text-sm leading-relaxed sm:text-base lg:text-lg text-white/80 font-body">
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
            <h3 className="mb-6 text-2xl text-center text-white sm:text-3xl font-heading sm:mb-8">
              Experience & Education
            </h3>

            <div className="space-y-4 sm:space-y-6">
              {timeline.map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay:
                      timeline.findIndex((t) => t.title === item.title) *
                        0.15 +
                      0.5
                  }}
                  className="relative p-4 overflow-hidden transition-all duration-300 glass rounded-xl sm:rounded-2xl sm:p-6 lg:p-8 hover:bg-white/10 group"
                >
                  <div
                    className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${
                      item.type === 'experience'
                        ? 'from-cosmic-cyan to-cosmic-blue'
                        : 'from-cosmic-purple to-cosmic-violet'
                    }`}
                  />

                  <div className="ml-4 sm:ml-6">
                    <div className="flex flex-wrap items-center gap-2 mb-2 sm:gap-3 sm:mb-3">
                      <span className="text-xs font-semibold text-cosmic-cyan font-body sm:text-sm lg:text-base">
                        {item.period}
                      </span>
                      <span
                        className={`px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-body rounded-full ${
                          item.type === 'experience'
                            ? 'bg-cosmic-cyan/20 text-cosmic-cyan'
                            : 'bg-cosmic-violet/20 text-cosmic-violet'
                        }`}
                      >
                        {item.type === 'experience' ? '💼 Work' : '🎓 Education'}
                      </span>
                    </div>

                    <h4 className="mb-2 text-lg text-white transition-colors sm:text-xl lg:text-2xl font-heading group-hover:text-cosmic-cyan">
                      {item.title}
                    </h4>

                    <p className="mb-2 text-sm sm:text-base text-white/70 font-body sm:mb-3">
                      {item.organization}
                    </p>

                    <p className="text-xs leading-relaxed sm:text-sm lg:text-base text-white/60 font-body">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 gap-6 mb-8 lg:grid-cols-2 sm:gap-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="p-6 glass rounded-xl sm:rounded-2xl sm:p-8"
            >
              <h4 className="mb-4 text-xl text-white sm:text-2xl font-heading sm:mb-6">
                Core Expertise
              </h4>

              <div className="space-y-2 sm:space-y-3">
                {expertise.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 + 0.7 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="flex-shrink-0 w-2 h-2 transition-transform rounded-full bg-cosmic-cyan group-hover:scale-150" />
                    <span className="text-sm transition-all sm:text-base text-white/80 font-body group-hover:text-white group-hover:translate-x-2">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="p-6 glass rounded-xl sm:rounded-2xl sm:p-8">
                <h4 className="mb-4 text-xl text-white sm:text-2xl font-heading sm:mb-6">
                  Languages
                </h4>

                <div className="space-y-3 sm:space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between gap-4">
                      <span className="text-sm sm:text-base text-white/80 font-body">
                        {lang.name}
                      </span>
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-cosmic-cyan/20 text-cosmic-cyan text-xs sm:text-sm font-body font-semibold whitespace-nowrap">
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 glass rounded-xl sm:rounded-2xl sm:p-8">
                <h4 className="mb-4 text-xl text-white sm:text-2xl font-heading sm:mb-6">
                  Training & Certifications
                </h4>

                <div className="space-y-2 sm:space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-start gap-2 sm:gap-3">
                      <span className="flex-shrink-0 text-lg text-cosmic-cyan sm:text-xl">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm lg:text-base text-white/80 font-body">
                        {cert}
                      </span>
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
