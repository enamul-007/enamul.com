'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const contactInfo = [
    {
      icon: '📱',
      label: 'Phone',
      value: '+880 1316 907695',
      href: 'tel:+8801316907695'
    },
    {
      icon: '💬',
      label: 'WhatsApp',
      value: '+880 1938 777269',
      href: 'https://wa.me/8801938777269'
    },
    {
      icon: '✉️',
      label: 'Email',
      value: 'anamulkhan523@gmail.com',
      href: 'mailto:anamulkhan523@gmail.com'
    },
    {
      icon: '💻',
      label: 'GitHub',
      value: 'github.com/enamul007',
      href: 'https://github.com/enamul007'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Dhanmondi 15, Dhaka',
      href: '#'
    }
  ]

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Dribbble', icon: '🏀', href: '#' },
    { name: 'Behance', icon: '🎨', href: '#' }
  ]

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8" id="contact" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-white mb-3 sm:mb-4">
            Let's Connect
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/70 font-body max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            Ready to build something from another universe?
          </p>
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, type: 'spring' }}
            className="inline-block text-4xl sm:text-5xl lg:text-6xl"
          >
            🚀
          </motion.div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : '_self'}
                rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 group block"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform inline-block">
                  {info.icon}
                </div>
                <h4 className="text-base sm:text-lg font-body font-semibold text-cosmic-cyan mb-1.5 sm:mb-2">
                  {info.label}
                </h4>
                <p className="text-xs sm:text-sm lg:text-base text-white/80 font-body break-words">
                  {info.value}
                </p>
              </motion.a>
            ))}
          </div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center mb-8 sm:mb-12 cosmic-glow-hover"
          >
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-white mb-4 sm:mb-6">
              Have a project in mind?
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-white/70 font-body mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              I'm always excited to collaborate on new projects. Whether you need a complete 
              website, a stunning landing page, or just want to chat about web development, 
              I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="mailto:anamulkhan523@gmail.com"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-cosmic-cyan text-cosmic-black rounded-full font-body font-semibold hover:bg-cosmic-violet transition-all duration-300 cosmic-glow text-sm sm:text-base"
              >
                Send a Message
              </a>
              <a
                href="https://wa.me/8801938777269"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 glass rounded-full font-body font-semibold text-white hover:bg-white/10 transition-all duration-300 text-sm sm:text-base"
              >
                WhatsApp Me
              </a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <h4 className="text-lg sm:text-xl font-heading text-white mb-4 sm:mb-6">
              Find me on
            </h4>
            <div className="flex justify-center gap-3 sm:gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-full flex items-center justify-center text-xl sm:text-2xl hover:bg-white/10 transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
