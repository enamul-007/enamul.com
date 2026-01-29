'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'React & Next.js',
      description: 'A fully responsive e-commerce website with shopping cart, payment integration, and admin dashboard.',
      tech: ['React', 'Next.js', 'Tailwind', 'Stripe'],
      gradient: 'from-cosmic-cyan to-cosmic-blue'
    },
    {
      title: 'SaaS Dashboard',
      category: 'Web Application',
      description: 'Modern dashboard interface with real-time data visualization and interactive charts.',
      tech: ['React', 'Chart.js', 'TypeScript'],
      gradient: 'from-cosmic-purple to-cosmic-violet'
    },
    {
      title: 'Portfolio Website',
      category: 'Frontend Design',
      description: 'Creative portfolio with smooth animations, parallax effects, and engaging interactions.',
      tech: ['Next.js', 'Framer Motion', 'Three.js'],
      gradient: 'from-cosmic-blue to-cosmic-purple'
    },
    {
      title: 'Restaurant Landing',
      category: 'UI/UX Design',
      description: 'Elegant landing page with menu showcase, online ordering, and reservation system.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      gradient: 'from-cosmic-violet to-cosmic-cyan'
    },
    {
      title: 'Fitness Tracker App',
      category: 'Progressive Web App',
      description: 'Mobile-first fitness tracking application with workout plans and progress monitoring.',
      tech: ['React', 'PWA', 'Firebase'],
      gradient: 'from-cosmic-cyan to-cosmic-purple'
    },
    {
      title: 'Blog Platform',
      category: 'Content Management',
      description: 'Dynamic blog with markdown support, categories, and search functionality.',
      tech: ['Next.js', 'MDX', 'Prisma'],
      gradient: 'from-cosmic-purple to-cosmic-blue'
    }
  ]

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="portfolio" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-white mb-3 sm:mb-4">
            Portfolio
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto px-4">
            Exploring galaxies of creative possibilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
              
              {/* Glass effect */}
              <div className="glass relative p-4 sm:p-6 h-full">
                {/* Category badge */}
                <div className="mb-3 sm:mb-4">
                  <span className="inline-block px-2.5 sm:px-3 py-1 text-xs font-body font-semibold rounded-full bg-cosmic-cyan/20 text-cosmic-cyan">
                    {project.category}
                  </span>
                </div>

                {/* Project icon/image placeholder */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-cosmic-cyan/30 to-cosmic-violet/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl">🚀</span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-heading text-white mb-2 sm:mb-3 group-hover:text-cosmic-cyan transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/70 font-body mb-4 sm:mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-body px-2 py-0.5 sm:py-1 rounded-full bg-white/5 text-white/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View project link */}
                <div className="flex items-center text-cosmic-cyan font-body font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm sm:text-base">
                  <span>View Project</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>

              {/* Cosmic glow border on hover */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-cosmic-cyan/0 group-hover:border-cosmic-cyan/50 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* View all projects button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10 sm:mt-12"
        >
          <a
            href="#"
            className="inline-block px-6 sm:px-8 py-3 glass rounded-full font-body font-semibold text-white hover:bg-white/10 transition-all duration-300 text-sm sm:text-base"
          >
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  )
}
