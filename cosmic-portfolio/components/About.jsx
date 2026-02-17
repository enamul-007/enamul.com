'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useMemo } from 'react'
import {
  CheckCircle2, Clock, Briefcase, GraduationCap,
  Code2, Monitor, Layers, Zap, Globe, Users, ShieldCheck,
} from 'lucide-react'

const generateStars = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    r: Math.random() * 1.8 + 0.3,
    delay: Math.random() * 8,
    dur: Math.random() * 4 + 2,
    opacity: Math.random() * 0.55 + 0.1,
  }))

const EXPERTISE_ICONS = [Code2, Monitor, Globe, Zap, Layers, ShieldCheck, Users]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const stars = useMemo(() => generateStars(200), [])

  const timeline = [
    {
      period: '2024 – 2027',
      title: 'BSc in Computer Science & Engineering',
      organization: 'Northern University Bangladesh',
      type: 'education',
      description: 'Currently pursuing Bachelor of Science, building strong foundations in CS fundamentals, algorithms, and system design.',
    },
    {
      period: 'Aug 2023 – Present',
      title: 'Executive – Professional Web Designer',
      organization: 'Creative IT Ltd.',
      type: 'experience',
      description: 'Leading frontend development projects, focused on user-centered design, responsive interfaces, and performance optimization.',
    },
    {
      period: '2019 – 2023',
      title: 'Diploma in Computer Technology',
      organization: 'Patuakhali Polytechnic Institute',
      type: 'education',
      description: 'Graduated with CGPA 3.27, specialized in software development and modern web technologies.',
    },
  ]

  const expertise = [
    'User-Centered Design', 'Responsive Development', 'Cross-Browser Compatibility',
    'Interactive UI Animations', 'Performance Optimization', 'Accessibility Standards', 'Team Collaboration',
  ]

  const languages = [
    { name: 'Bangla',  proficiency: 'Native',       level: 100 },
    { name: 'English', proficiency: 'Intermediate',  level: 62  },
  ]

  const certifications = [
    { text: 'MERN Stack Development',          status: 'In Progress' },
    { text: 'Professional Web Design',         status: 'Completed'   },
    { text: 'Diploma in Software Application', status: 'Completed'   },
  ]

  return (
    <section id="about" ref={ref} className="relative min-h-screen py-20 overflow-hidden sm:py-28">

      {/* FULL-WIDTH COSMIC BACKGROUND */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-[#030913]" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#04102a] via-[#030913] to-[#07041a]" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,90,180,0.18) 0%, transparent 70%)' }} />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 85% 80%, rgba(90,20,160,0.14) 0%, transparent 65%)' }} />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 50% 50% at 15% 60%, rgba(0,180,200,0.07) 0%, transparent 60%)' }} />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(115deg, transparent 20%, rgba(80,120,200,0.05) 40%, rgba(120,80,200,0.07) 60%, transparent 80%)' }} />

        {/* Star field + planets SVG */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <radialGradient id="pGrad1" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#2e1060"/><stop offset="55%" stopColor="#1a0842"/><stop offset="100%" stopColor="#0d0520"/>
            </radialGradient>
            <radialGradient id="pGrad2" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#1a4a8a"/><stop offset="60%" stopColor="#0a2548"/><stop offset="100%" stopColor="#050f22"/>
            </radialGradient>
            <radialGradient id="pGrad3" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#5c2a0e"/><stop offset="100%" stopColor="#1e0c04"/>
            </radialGradient>
            <radialGradient id="pGrad4" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#1a3a2a"/><stop offset="100%" stopColor="#0a1e14"/>
            </radialGradient>
            <filter id="nebBlur"><feGaussianBlur stdDeviation="20"/></filter>
          </defs>

          {/* Stars */}
          {stars.map((s) => (
            <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white">
              <animate attributeName="opacity"
                values={`${s.opacity*0.15};${s.opacity};${s.opacity*0.15}`}
                dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite"/>
            </circle>
          ))}

          {/* Shooting stars */}
          {[
            {x1:'8%',y1:'12%',x2:'28%',y2:'28%',delay:'3s',dur:'2.5s'},
            {x1:'72%',y1:'5%',x2:'90%',y2:'22%',delay:'9s',dur:'2s'},
            {x1:'45%',y1:'2%',x2:'62%',y2:'18%',delay:'16s',dur:'3s'},
            {x1:'82%',y1:'55%',x2:'95%',y2:'68%',delay:'22s',dur:'2.2s'},
          ].map((ss,i) => (
            <line key={i} x1={ss.x1} y1={ss.y1} x2={ss.x2} y2={ss.y2}
              stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0">
              <animate attributeName="opacity" values="0;0.75;0" dur={ss.dur} begin={ss.delay} repeatCount="indefinite"/>
            </line>
          ))}

          {/* Ringed planet top-right */}
          <g transform="translate(680, 80)">
            <circle cx="0" cy="0" r="42" fill="url(#pGrad1)"/>
            <ellipse cx="0" cy="0" rx="76" ry="14" fill="none" stroke="rgba(180,140,255,0.35)" strokeWidth="2.5"/>
            <ellipse cx="0" cy="0" rx="90" ry="17" fill="none" stroke="rgba(180,140,255,0.15)" strokeWidth="1.5"/>
            <ellipse cx="0" cy="0" rx="42" ry="12" fill="url(#pGrad1)"/>
          </g>

          {/* Blue planet left */}
          <g transform="translate(55, 320)">
            <circle cx="0" cy="0" r="30" fill="url(#pGrad2)">
              <animate attributeName="opacity" values="0.85;1;0.85" dur="6s" repeatCount="indefinite"/>
            </circle>
            <circle cx="0" cy="0" r="30" fill="none" stroke="rgba(0,180,255,0.22)" strokeWidth="1.5"/>
            <circle cx="0" cy="0" r="38" fill="none" stroke="rgba(0,180,255,0.07)" strokeWidth="8"/>
            <ellipse cx="0" cy="5" rx="30" ry="6" fill="none" stroke="rgba(0,120,200,0.18)" strokeWidth="1.5"/>
            {/* Moon orbiting blue planet */}
            <circle cx="52" cy="-18" r="9" fill="#141e30"/>
            <circle cx="49" cy="-20" r="2.5" fill="#0a1520" opacity="0.7"/>
            <circle cx="55" cy="-15" r="1.5" fill="#0a1520" opacity="0.5"/>
          </g>

          {/* Orange planet bottom right */}
          <g transform="translate(1380, 580)">
            <circle cx="0" cy="0" r="22" fill="url(#pGrad3)"/>
            <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(200,100,40,0.2)" strokeWidth="1"/>
          </g>

          {/* Green tiny planet top center */}
          <g transform="translate(760, 35)">
            <circle cx="0" cy="0" r="8" fill="url(#pGrad4)"/>
            <circle cx="0" cy="0" r="8" fill="none" stroke="rgba(0,200,100,0.2)" strokeWidth="0.8"/>
          </g>

          {/* Extra: small ice planet mid-left */}
          <g transform="translate(90, 180)">
            <circle cx="0" cy="0" r="12" fill="#0d1e38"/>
            <circle cx="0" cy="0" r="12" fill="none" stroke="rgba(150,200,255,0.2)" strokeWidth="1"/>
            <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(150,200,255,0.06)" strokeWidth="5"/>
          </g>

          {/* Asteroid cluster top left */}
          {[[13,7,2.5],[18,12,1.5],[11,15,2],[22,5,1.2],[9,10,1.8],[16,18,1.2]].map(([x,y,r],i) => (
            <circle key={`ast-${i}`} cx={`${x}%`} cy={`${y}%`} r={r} fill="#1a2535" opacity="0.7"/>
          ))}

          {/* Nebula patches */}
          <ellipse cx="30%" cy="20%" rx="18%" ry="8%" fill="rgba(80,0,160,0.05)" filter="url(#nebBlur)"/>
          <ellipse cx="70%" cy="70%" rx="15%" ry="10%" fill="rgba(0,100,180,0.06)" filter="url(#nebBlur)"/>
          <ellipse cx="50%" cy="50%" rx="25%" ry="15%" fill="rgba(0,60,120,0.03)" filter="url(#nebBlur)"/>
        </svg>

        {/* Pulsing glow overlays */}
        <motion.div className="absolute top-0 left-0 w-full h-64 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 100% at 50% -10%, rgba(0,120,255,0.08) 0%, transparent 70%)' }}
          animate={{ opacity: [0.5,1,0.5] }} transition={{ duration: 10, repeat: Infinity }}/>
        <motion.div className="absolute bottom-0 right-0 rounded-full pointer-events-none w-96 h-96"
          style={{ background: 'radial-gradient(circle, rgba(100,20,200,0.1) 0%, transparent 70%)', right:'-5rem', bottom:'-5rem' }}
          animate={{ scale: [1,1.2,1] }} transition={{ duration: 12, repeat: Infinity, delay: 3 }}/>
      </div>

      {/* CONTENT */}
      <div className="container relative z-10 max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div className="mb-16 text-center sm:mb-24"
          initial={{ opacity:0, y:50 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ duration:0.9 }}>
          <motion.p className="font-body text-xs sm:text-sm tracking-[0.35em] uppercase text-cyan-400 mb-3 opacity-80"
            initial={{ opacity:0, letterSpacing:'0.1em' }}
            animate={isInView ? {opacity:0.8, letterSpacing:'0.35em'} : {}}
            transition={{ duration:1.3, delay:0.2 }}>
            ✦ who i am ✦
          </motion.p>
          <h2 className="text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-heading">About Me</h2>
          <motion.div className="h-px mx-auto mt-5 w-28 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            initial={{ scaleX:0 }} animate={isInView ? {scaleX:1} : {}} transition={{ duration:1, delay:0.6 }}/>
        </motion.div>

        {/* Hero row */}
        <div className="grid items-center grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20 mb-28 sm:mb-36">
          <motion.div className="flex justify-center order-2 lg:order-1"
            initial={{ opacity:0, x:-70, scale:0.95 }}
            animate={isInView ? {opacity:1,x:0,scale:1} : {}}
            transition={{ duration:1.1, delay:0.3, ease:[0.25,0.46,0.45,0.94] }}>
            <DeveloperIllustration/>
          </motion.div>

          <motion.div className="order-1 lg:order-2"
            initial={{ opacity:0, x:70 }}
            animate={isInView ? {opacity:1,x:0} : {}}
            transition={{ duration:1.1, delay:0.5, ease:[0.25,0.46,0.45,0.94] }}>
            <motion.h3 className="mb-1 text-3xl leading-tight sm:text-4xl lg:text-5xl font-heading"
              style={{ background:'linear-gradient(130deg,#fff 0%,#00d4ff 55%,#7c3aed 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              MD. Enamul Haque
            </motion.h3>
            <p className="font-body text-xs sm:text-sm tracking-[0.25em] uppercase text-cyan-400/70 mb-7">
              Frontend Developer &amp; Web Designer
            </p>
            <p className="mb-5 text-base leading-relaxed font-body sm:text-lg text-white/70">
              I&apos;m a passionate Web Designer and Frontend Developer dedicated to crafting exceptional digital experiences. With a strong foundation in modern web technologies and a keen design eye, I transform ideas into beautiful, functional interfaces.
            </p>
            <p className="mb-10 text-sm leading-relaxed font-body sm:text-base text-white/45">
              My approach blends technical precision with creative problem-solving — every project is responsive, accessible, and optimized. I believe in clean code, smooth animations, and interfaces that tell a story.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { Icon: GraduationCap, label:'BSc CSE',         sub:'In Progress'        },
                { Icon: Briefcase,     label:'Creative IT Ltd.', sub:'Aug 2023 – Present' },
                { Icon: CheckCircle2,  label:'CGPA 3.27',        sub:'Diploma'            },
              ].map((stat,i) => (
                <motion.div key={stat.label}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md cursor-default"
                  initial={{ opacity:0, y:20 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ delay:0.9+i*0.15 }}
                  whileHover={{ borderColor:'rgba(0,212,255,0.45)', backgroundColor:'rgba(0,212,255,0.07)', y:-3, transition:{duration:0.2} }}>
                  <stat.Icon size={15} className="flex-shrink-0 text-cyan-400"/>
                  <div>
                    <p className="text-xs font-semibold leading-tight text-white font-body">{stat.label}</p>
                    <p className="font-body text-white/40 text-[10px] leading-tight">{stat.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Constellation Timeline */}
        <motion.div className="mb-28 sm:mb-36"
          initial={{ opacity:0 }} animate={isInView ? {opacity:1} : {}} transition={{ delay:0.7 }}>
          <motion.h3 className="text-2xl text-center text-white sm:text-3xl font-heading mb-14"
            initial={{ opacity:0, y:20 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ delay:0.8 }}>
            <span className="text-cyan-400">✦</span>&nbsp; Journey Through Space &nbsp;<span className="text-cyan-400">✦</span>
          </motion.h3>
          <div className="relative">
            <div className="absolute top-0 bottom-0 w-px -translate-x-1/2 left-1/2"
              style={{ background:'repeating-linear-gradient(to bottom,rgba(0,212,255,0.25) 0px,rgba(0,212,255,0.25) 5px,transparent 5px,transparent 13px)' }}/>
            {timeline.map((item,index) => {
              const isLeft = index%2===0
              const isCyan = item.type==='experience'
              const glowColor = isCyan ? 'rgba(0,212,255,' : 'rgba(139,92,246,'
              const Icon = item.type==='experience' ? Briefcase : GraduationCap
              return (
                <motion.div key={item.title}
                  className={`relative flex items-center mb-10 sm:mb-14 ${isLeft?'flex-row':'flex-row-reverse'}`}
                  initial={{ opacity:0, x:isLeft?-60:60 }}
                  animate={isInView ? {opacity:1,x:0} : {}}
                  transition={{ delay:index*0.22+0.9, duration:0.8, ease:'easeOut' }}>
                  <div className={`w-5/12 ${isLeft?'text-right pr-8 sm:pr-12':'text-left pl-8 sm:pl-12'}`}>
                    <span className="font-body text-[10px] sm:text-xs font-bold tracking-widest uppercase"
                      style={{ color:isCyan?'#00d4ff':'#8b5cf6' }}>{item.period}</span>
                    <h4 className="font-heading text-white text-sm sm:text-base lg:text-xl mt-1.5 mb-1 leading-snug">{item.title}</h4>
                    <p className="mb-2 text-xs font-body text-white/45 sm:text-sm">{item.organization}</p>
                    <p className="hidden text-xs leading-relaxed font-body text-white/30 sm:block">{item.description}</p>
                  </div>
                  <div className="z-10 flex justify-center w-2/12">
                    <motion.div className="relative flex items-center justify-center border-2 rounded-full w-9 h-9"
                      style={{ borderColor:isCyan?'#00d4ff':'#8b5cf6', backgroundColor:isCyan?'rgba(0,212,255,0.12)':'rgba(139,92,246,0.12)' }}
                      animate={{ boxShadow:[`0 0 6px ${glowColor}0.3)`,`0 0 20px ${glowColor}0.9), 0 0 36px ${glowColor}0.3)`,`0 0 6px ${glowColor}0.3)`] }}
                      transition={{ duration:2.8, repeat:Infinity, delay:index*0.6 }}>
                      <Icon size={14} style={{ color:isCyan?'#00d4ff':'#8b5cf6' }}/>
                    </motion.div>
                  </div>
                  <div className="w-5/12"/>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Skills / Languages / Certs */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 sm:gap-14">
          <motion.div initial={{ opacity:0, y:35 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ delay:1.05 }}>
            <h4 className="mb-6 text-xl text-white font-heading sm:text-2xl">Core Expertise</h4>
            <div className="flex flex-wrap gap-2">
              {expertise.map((skill,i) => {
                const Icon = EXPERTISE_ICONS[i]
                return (
                  <motion.span key={skill}
                    className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full font-body text-xs sm:text-sm text-white/70 border border-white/10 bg-white/[0.03] backdrop-blur-sm cursor-default"
                    initial={{ opacity:0, scale:0.8 }} animate={isInView ? {opacity:1,scale:1} : {}} transition={{ delay:1.1+i*0.08 }}
                    whileHover={{ backgroundColor:'rgba(0,212,255,0.1)', borderColor:'rgba(0,212,255,0.45)', color:'#00d4ff', y:-3, transition:{duration:0.18} }}>
                    <Icon size={11}/>{skill}
                  </motion.span>
                )
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0, y:35 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ delay:1.15 }}>
            <h4 className="mb-6 text-xl text-white font-heading sm:text-2xl">Languages</h4>
            <div className="space-y-6">
              {languages.map((lang,i) => (
                <div key={lang.name}>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-sm font-body text-white/75 sm:text-base">{lang.name}</span>
                    <span className="text-xs font-body text-cyan-400 opacity-70">{lang.proficiency}</span>
                  </div>
                  <div className="w-full h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full"
                      style={{ background:'linear-gradient(90deg,#00d4ff 0%,#3b82f6 100%)', boxShadow:'0 0 10px rgba(0,212,255,0.6)' }}
                      initial={{ width:0 }} animate={isInView ? {width:`${lang.level}%`} : {}}
                      transition={{ duration:1.3, delay:1.25+i*0.2, ease:'easeOut' }}/>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0, y:35 }} animate={isInView ? {opacity:1,y:0} : {}} transition={{ delay:1.25 }}>
            <h4 className="mb-6 text-xl text-white font-heading sm:text-2xl">Certifications</h4>
            <div className="space-y-5">
              {certifications.map((cert,i) => {
                const Icon = cert.status==='Completed' ? CheckCircle2 : Clock
                return (
                  <motion.div key={cert.text} className="flex items-start gap-3"
                    initial={{ opacity:0, x:25 }} animate={isInView ? {opacity:1,x:0} : {}} transition={{ delay:1.35+i*0.13 }}>
                    <motion.span className="flex-shrink-0 mt-0.5"
                      style={{ color:cert.status==='Completed'?'#00d4ff':'#8b5cf6' }}
                      animate={{ opacity:[0.5,1,0.5] }} transition={{ duration:2.2, repeat:Infinity, delay:i*0.8 }}>
                      <Icon size={16}/>
                    </motion.span>
                    <div>
                      <p className="text-sm leading-snug font-body text-white/75">{cert.text}</p>
                      <span className="font-body text-[11px] mt-0.5 inline-block"
                        style={{ color:cert.status==='Completed'?'rgba(0,212,255,0.6)':'rgba(139,92,246,0.7)' }}>
                        {cert.status}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function DeveloperIllustration() {
  return (
    <svg viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[340px] sm:max-w-[420px] lg:max-w-full"
      aria-label="Tired developer at PC setup drinking tea, code floating around">
      <defs>
        <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1c3050"/><stop offset="100%" stopColor="#091422"/>
        </linearGradient>
        <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#060d1e"/><stop offset="100%" stopColor="#0c1830"/>
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e40af"/><stop offset="100%" stopColor="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="pantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b"/><stop offset="100%" stopColor="#0f172a"/>
        </linearGradient>
        <linearGradient id="chairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a2a3a"/><stop offset="100%" stopColor="#0d1824"/>
        </linearGradient>
        <radialGradient id="screenGlowR" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.28"/>
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="faceGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#f5c08a"/><stop offset="100%" stopColor="#e8a060"/>
        </radialGradient>
        <filter id="glowF" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softBloom" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
      </defs>

      {/* Screen ambient bloom */}
      <ellipse cx="230" cy="205" rx="140" ry="95" fill="url(#screenGlowR)" opacity="0.55">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="3.5s" repeatCount="indefinite"/>
      </ellipse>

      {/* DESK */}
      <rect x="55" y="282" width="350" height="15" rx="7" fill="url(#deskGrad)"/>
      <rect x="55" y="282" width="350" height="15" rx="7" fill="none" stroke="rgba(0,212,255,0.22)" strokeWidth="1.2"/>
      <rect x="62"  y="282" width="336" height="2.5" rx="1" fill="rgba(0,212,255,0.32)"/>
      <rect x="68"  y="296" width="12" height="52" rx="5" fill="#091422" opacity="0.8"/>
      <rect x="380" y="296" width="12" height="52" rx="5" fill="#091422" opacity="0.8"/>
      <rect x="130" y="296" width="200" height="7" rx="3" fill="#061018" opacity="0.55"/>

      {/* MONITOR */}
      <rect x="208" y="276" width="44" height="8" rx="4" fill="#0a1828"/>
      <rect x="228" y="248" width="4" height="30" rx="2" fill="#0c1c30"/>
      {/* Bezel */}
      <rect x="122" y="146" width="196" height="136" rx="10" fill="#0d1c30"/>
      <rect x="122" y="146" width="196" height="136" rx="10" fill="none" stroke="rgba(0,212,255,0.3)" strokeWidth="1.8"/>
      {/* Screen */}
      <rect x="129" y="152" width="182" height="122" rx="6" fill="url(#screenGrad)"/>
      <rect x="129" y="152" width="182" height="122" rx="6" fill="url(#screenGlowR)">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="3.5s" repeatCount="indefinite"/>
      </rect>
      {/* Line numbers */}
      {[0,1,2,3,4,5,6,7].map((n) => (
        <text key={n} x="136" y={169+n*14} fill="rgba(100,130,160,0.45)" fontSize="7.5" fontFamily="monospace">{n+1}</text>
      ))}
      {/* Code lines */}
      <rect x="149" y="163" width="54" height="4" rx="2" fill="#569cd6" opacity="0.8"/>
      <rect x="206" y="163" width="30" height="4" rx="2" fill="#ce9178" opacity="0.7"/>
      <rect x="238" y="163" width="22" height="4" rx="2" fill="#569cd6" opacity="0.75"/>
      <rect x="156" y="177" width="38" height="4" rx="2" fill="#4ec9b0" opacity="0.75"/>
      <rect x="197" y="177" width="20" height="4" rx="2" fill="#dcdcaa" opacity="0.7"/>
      <rect x="220" y="177" width="46" height="4" rx="2" fill="#ce9178" opacity="0.6"/>
      <rect x="163" y="191" width="64" height="4" rx="2" fill="#c586c0" opacity="0.72"/>
      <rect x="230" y="191" width="32" height="4" rx="2" fill="#9cdcfe" opacity="0.65"/>
      <rect x="156" y="205" width="46" height="4" rx="2" fill="#569cd6" opacity="0.7"/>
      <rect x="205" y="205" width="22" height="4" rx="2" fill="#dcdcaa" opacity="0.65"/>
      <rect x="149" y="219" width="30" height="4" rx="2" fill="#4ec9b0" opacity="0.75"/>
      <rect x="182" y="219" width="60" height="4" rx="2" fill="#ce9178" opacity="0.6"/>
      <rect x="149" y="233" width="40" height="4" rx="2" fill="#569cd6" opacity="0.8"/>
      <rect x="192" y="233" width="26" height="4" rx="2" fill="#c586c0" opacity="0.68"/>
      <rect x="221" y="233" width="44" height="4" rx="2" fill="#9cdcfe" opacity="0.58"/>
      <rect x="149" y="247" width="50" height="4" rx="2" fill="#4ec9b0" opacity="0.75"/>
      <rect x="202" y="247" width="34" height="4" rx="2" fill="#dcdcaa" opacity="0.6"/>
      <rect x="149" y="261" width="36" height="4" rx="2" fill="#569cd6" opacity="0.8"/>
      {/* Blinking cursor */}
      <rect x="188" y="259" width="1.8" height="9" rx="0.9" fill="#00d4ff">
        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
      </rect>
      {/* Monitor border glow */}
      <rect x="129" y="152" width="182" height="122" rx="6" fill="none"
        stroke="rgba(0,212,255,0.4)" strokeWidth="1.2" filter="url(#glowF)"/>
      {/* Power LED */}
      <circle cx="218" cy="274" r="3" fill="#0a1828"/>
      <circle cx="218" cy="274" r="1.5" fill="rgba(0,212,255,0.45)">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>

      {/* KEYBOARD */}
      <rect x="148" y="288" width="140" height="26" rx="5" fill="#0e1e32"/>
      <rect x="148" y="288" width="140" height="26" rx="5" fill="none" stroke="rgba(0,212,255,0.13)" strokeWidth="1"/>
      {[0,1,2].map((row) =>
        Array.from({length:row===0?12:row===1?11:10},(_,col) => (
          <rect key={`${row}-${col}`}
            x={154+col*(row===0?10:row===1?11:12)+row*1.5}
            y={291+row*7} width={row===0?8:row===1?9:10} height={5} rx={1.5} fill="#162436" opacity="0.9"/>
        ))
      )}
      <rect x="186" y="310" width="68" height="4" rx="2" fill="#162436"/>

      {/* MOUSE */}
      <rect x="298" y="288" width="26" height="32" rx="13" fill="#0e1e32"/>
      <rect x="298" y="288" width="26" height="32" rx="13" fill="none" stroke="rgba(0,212,255,0.13)" strokeWidth="1"/>
      <line x1="311" y1="288" x2="311" y2="304" stroke="rgba(0,212,255,0.18)" strokeWidth="0.8"/>
      <rect x="309" y="293" width="4" height="7" rx="2" fill="#1a2e44"/>

      {/* TEA CUP */}
      <ellipse cx="366" cy="286" rx="22" ry="6" fill="#0a1828"/>
      <path d="M348 264 L345 283 L387 283 L384 264 Z" fill="#0d1e34"/>
      <path d="M348 264 L345 283 L387 283 L384 264 Z" fill="none" stroke="rgba(0,212,255,0.18)" strokeWidth="1"/>
      <ellipse cx="366" cy="264" rx="18" ry="5.5" fill="#142232"/>
      <ellipse cx="366" cy="264" rx="14" ry="3.8" fill="#7c4a18" opacity="0.9"/>
      <ellipse cx="361" cy="263" rx="5" ry="1.8" fill="rgba(255,200,120,0.2)"/>
      <path d="M384 268 Q400 268 400 277 Q400 285 384 285"
        fill="none" stroke="#0d1e34" strokeWidth="7" strokeLinecap="round"/>
      <path d="M384 268 Q400 268 400 277 Q400 285 384 285"
        fill="none" stroke="rgba(0,212,255,0.15)" strokeWidth="1"/>
      {/* Steam */}
      {[{x:356,delay:'-0.7s'},{x:366,delay:'-0.3s'},{x:376,delay:'0s'}].map((s,i) => (
        <path key={i} d={`M${s.x} 259 Q${s.x-5} 247 ${s.x} 235 Q${s.x+5} 222 ${s.x} 210`}
          fill="none" stroke="rgba(200,230,245,0.38)" strokeWidth="1.8" strokeLinecap="round">
          <animate attributeName="d"
            values={[
              `M${s.x} 259 Q${s.x-5} 247 ${s.x} 235 Q${s.x+5} 222 ${s.x} 210`,
              `M${s.x} 259 Q${s.x+5} 245 ${s.x} 233 Q${s.x-5} 220 ${s.x} 208`,
              `M${s.x} 259 Q${s.x-5} 247 ${s.x} 235 Q${s.x+5} 222 ${s.x} 210`,
            ].join(';')}
            dur={`${2.2+i*0.45}s`} begin={s.delay} repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.42;0.04;0.42"
            dur={`${2.2+i*0.45}s`} begin={s.delay} repeatCount="indefinite"/>
        </path>
      ))}

      {/* CHAIR */}
      <rect x="190" y="302" width="100" height="60" rx="12" fill="url(#chairGrad)"/>
      <rect x="190" y="302" width="100" height="60" rx="12" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <rect x="198" y="309" width="84" height="46" rx="8" fill="#16263c"/>
      <rect x="175" y="352" width="130" height="20" rx="8" fill="url(#chairGrad)"/>
      <rect x="168" y="330" width="24" height="8" rx="4" fill="#0e1e30"/>
      <rect x="288" y="330" width="24" height="8" rx="4" fill="#0e1e30"/>
      <rect x="232" y="372" width="16" height="22" rx="4" fill="#0a1624"/>
      {[-60,-20,20,60,100].map((ang,i) => {
        const r=(ang*Math.PI)/180
        return <line key={i} x1="240" y1="394" x2={240+Math.cos(r)*32} y2={394+Math.sin(r)*10}
          stroke="#0a1624" strokeWidth="7" strokeLinecap="round" opacity="0.8"/>
      })}
      {[-60,-20,20,60,100].map((ang,i) => {
        const r=(ang*Math.PI)/180
        return <circle key={i} cx={240+Math.cos(r)*32} cy={394+Math.sin(r)*10} r="4" fill="#08101a"/>
      })}

      {/* CHARACTER */}
      {/* Legs */}
      <path d="M212 352 Q207 372 202 388" stroke="url(#pantsGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
      <path d="M268 352 Q273 372 278 388" stroke="url(#pantsGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
      <ellipse cx="200" cy="391" rx="18" ry="7.5" fill="#0a0f18"/>
      <ellipse cx="280" cy="391" rx="18" ry="7.5" fill="#0a0f18"/>

      {/* Body / hoodie */}
      <path d="M195 240 Q188 272 190 350 L290 350 Q292 272 285 240 Q268 226 240 225 Q212 226 195 240Z"
        fill="url(#bodyGrad)"/>
      <line x1="240" y1="230" x2="240" y2="348" stroke="rgba(255,255,255,0.055)" strokeWidth="1.5"/>
      <rect x="220" y="292" width="40" height="28" rx="7" fill="rgba(10,22,46,0.5)"/>
      {/* Right hand in pocket */}
      <ellipse cx="254" cy="308" rx="11" ry="7" fill="#e8a060" transform="rotate(-15 254 308)"/>

      {/* Left arm — on keyboard */}
      <path d="M195 252 Q170 268 164 290" stroke="url(#bodyGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
      <ellipse cx="164" cy="292" rx="17" ry="8.5" fill="#e8a060"/>
      {[-7,-2,3,8].map((o,i) => (
        <rect key={i} x={160+o} y={286} width="5" height="8" rx="2.5" fill="#d49050"/>
      ))}

      {/* Right arm — reaching for tea, relaxed */}
      <path d="M285 252 Q320 262 348 278" stroke="url(#bodyGrad)" strokeWidth="20" strokeLinecap="round" fill="none"/>
      <ellipse cx="350" cy="280" rx="15" ry="8.5" fill="#e8a060" transform="rotate(15 350 280)"/>

      {/* Neck */}
      <rect x="233" y="208" width="14" height="20" rx="5" fill="#e8a060"/>

      {/* Head */}
      <ellipse cx="240" cy="186" rx="33" ry="34" fill="url(#faceGrad)" transform="rotate(4 240 186)"/>
      {/* Ears */}
      <ellipse cx="207" cy="188" rx="5" ry="8" fill="#dfa060"/>
      <ellipse cx="273" cy="188" rx="5" ry="8" fill="#dfa060"/>
      <ellipse cx="207" cy="188" rx="2.5" ry="4" fill="#c88a50" opacity="0.5"/>
      <ellipse cx="273" cy="188" rx="2.5" ry="4" fill="#c88a50" opacity="0.5"/>

      {/* Hair — messy */}
      <path d="M207 178 Q209 144 240 142 Q271 144 273 178 Q258 160 240 160 Q222 160 207 178Z" fill="#1a0c06"/>
      <path d="M228 142 Q234 132 240 135 Q246 126 252 131 Q257 122 260 128"
        fill="none" stroke="#1a0c06" strokeWidth="4.5" strokeLinecap="round"/>
      <path d="M207 178 Q203 165 207 152" fill="none" stroke="#1a0c06" strokeWidth="5" strokeLinecap="round"/>
      <path d="M273 178 Q277 165 273 152" fill="none" stroke="#1a0c06" strokeWidth="5" strokeLinecap="round"/>

      {/* Glasses */}
      <rect x="220" y="181" width="17" height="12" rx="5.5" fill="none" stroke="#2d3a4a" strokeWidth="1.8"/>
      <rect x="240" y="181" width="17" height="12" rx="5.5" fill="none" stroke="#2d3a4a" strokeWidth="1.8"/>
      <rect x="220" y="181" width="17" height="12" rx="5.5">
        <animate attributeName="fill" values="rgba(0,212,255,0.04);rgba(0,212,255,0.12);rgba(0,212,255,0.04)" dur="3.5s" repeatCount="indefinite"/>
      </rect>
      <rect x="240" y="181" width="17" height="12" rx="5.5">
        <animate attributeName="fill" values="rgba(0,212,255,0.04);rgba(0,212,255,0.12);rgba(0,212,255,0.04)" dur="3.5s" repeatCount="indefinite"/>
      </rect>
      <line x1="237" y1="187" x2="240" y2="187" stroke="#2d3a4a" strokeWidth="1.8"/>
      <line x1="220" y1="187" x2="215" y2="187" stroke="#2d3a4a" strokeWidth="1.8"/>
      <line x1="257" y1="187" x2="262" y2="187" stroke="#2d3a4a" strokeWidth="1.8"/>

      {/* Tired eyes — half-lidded */}
      <ellipse cx="229" cy="188" rx="6" ry="4" fill="white" opacity="0.8"/>
      <ellipse cx="249" cy="188" rx="6" ry="4" fill="white" opacity="0.8"/>
      <circle cx="229" cy="189" r="3.2" fill="#3a2010"/>
      <circle cx="249" cy="189" r="3.2" fill="#3a2010"/>
      <circle cx="229" cy="189" r="1.8" fill="#0a0604"/>
      <circle cx="249" cy="189" r="1.8" fill="#0a0604"/>
      <circle cx="230.2" cy="187.8" r="1" fill="rgba(255,255,255,0.9)"/>
      <circle cx="250.2" cy="187.8" r="1" fill="rgba(255,255,255,0.9)"/>
      {/* Heavy drooping upper lids */}
      <path d="M222 184 Q229 180 236 184 L236 188 Q229 183 222 188 Z" fill="#c8804a" opacity="0.9"/>
      <path d="M242 184 Q249 180 256 184 L256 188 Q249 183 242 188 Z" fill="#c8804a" opacity="0.9"/>
      {/* Tired under-eye bags */}
      <path d="M223 193 Q229 195 235 193" fill="none" stroke="rgba(180,120,60,0.38)" strokeWidth="1.2"/>
      <path d="M243 193 Q249 195 255 193" fill="none" stroke="rgba(180,120,60,0.38)" strokeWidth="1.2"/>

      {/* Relaxed tired smile */}
      <path d="M231 202 Q240 208 249 202" fill="none" stroke="#c07848" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Cheek blush */}
      <ellipse cx="218" cy="198" rx="7" ry="4" fill="rgba(220,100,80,0.14)"/>
      <ellipse cx="262" cy="198" rx="7" ry="4" fill="rgba(220,100,80,0.14)"/>

      {/* FLOATING CODE — 4 sides */}
      {/* Left column */}
      {[
        {x:18, y:120, text:'const', color:'#569cd6'},
        {x:14, y:140, text:'dev=()', color:'#9cdcfe'},
        {x:18, y:160, text:'=>{',   color:'#dcdcaa'},
        {x:14, y:180, text:'tea++', color:'#4ec9b0'},
        {x:18, y:200, text:'}',     color:'#ce9178'},
        {x:14, y:320, text:'npm i', color:'#22d3ee'},
        {x:18, y:340, text:'✓ done',color:'#4ec9b0'},
      ].map((c,i) => (
        <text key={`L${i}`} x={c.x} y={c.y} fill={c.color} fontSize="8.5" fontFamily="'Courier New',monospace" opacity="0">
          <animate attributeName="opacity" values="0;0.55;0" dur={`${4+i*0.3}s`} begin={`${i*0.45}s`} repeatCount="indefinite"/>
          <animate attributeName="y" values={`${c.y};${c.y-11};${c.y}`} dur={`${4+i*0.3}s`} begin={`${i*0.45}s`} repeatCount="indefinite"/>
          {c.text}
        </text>
      ))}
      {/* Right column */}
      {[
        {x:408, y:118, text:'<App/>',  color:'#4ec9b0'},
        {x:404, y:138, text:'useState',color:'#c586c0'},
        {x:408, y:158, text:'(false)', color:'#9cdcfe'},
        {x:404, y:178, text:'.map()',  color:'#dcdcaa'},
        {x:408, y:198, text:'await',   color:'#569cd6'},
        {x:404, y:315, text:'git push',color:'#c586c0'},
        {x:408, y:335, text:'main ✓',  color:'#22d3ee'},
      ].map((c,i) => (
        <text key={`R${i}`} x={c.x} y={c.y} fill={c.color} fontSize="8.5" fontFamily="'Courier New',monospace" opacity="0">
          <animate attributeName="opacity" values="0;0.55;0" dur={`${4.5+i*0.3}s`} begin={`${1+i*0.4}s`} repeatCount="indefinite"/>
          <animate attributeName="y" values={`${c.y};${c.y-11};${c.y}`} dur={`${4.5+i*0.3}s`} begin={`${1+i*0.4}s`} repeatCount="indefinite"/>
          {c.text}
        </text>
      ))}
      {/* Top row */}
      {[
        {x:80,  y:30, text:'</>',        color:'#569cd6'},
        {x:168, y:22, text:'return()',   color:'#dcdcaa'},
        {x:280, y:28, text:'interface',  color:'#4ec9b0'},
        {x:375, y:20, text:'export{}',   color:'#c586c0'},
      ].map((c,i) => (
        <text key={`T${i}`} x={c.x} y={c.y} fill={c.color} fontSize="8.5" fontFamily="'Courier New',monospace" opacity="0">
          <animate attributeName="opacity" values="0;0.5;0" dur={`${5+i*0.4}s`} begin={`${0.5+i*0.6}s`} repeatCount="indefinite"/>
          <animate attributeName="y" values={`${c.y};${c.y-10};${c.y}`} dur={`${5+i*0.4}s`} begin={`${0.5+i*0.6}s`} repeatCount="indefinite"/>
          {c.text}
        </text>
      ))}
      {/* Bottom row */}
      {[
        {x:75,  y:408, text:'console.log', color:'#dcdcaa'},
        {x:200, y:414, text:'styles.css',  color:'#ce9178'},
        {x:320, y:408, text:'prop:type',   color:'#9cdcfe'},
      ].map((c,i) => (
        <text key={`B${i}`} x={c.x} y={c.y} fill={c.color} fontSize="8.5" fontFamily="'Courier New',monospace" opacity="0">
          <animate attributeName="opacity" values="0;0.48;0" dur={`${5.5+i*0.35}s`} begin={`${0.8+i*0.55}s`} repeatCount="indefinite"/>
          <animate attributeName="y" values={`${c.y};${c.y-10};${c.y}`} dur={`${5.5+i*0.35}s`} begin={`${0.8+i*0.55}s`} repeatCount="indefinite"/>
          {c.text}
        </text>
      ))}

      {/* Screen light bloom spill */}
      <rect x="112" y="140" width="216" height="150" rx="14" fill="rgba(0,212,255,0.022)" filter="url(#softBloom)">
        <animate attributeName="opacity" values="0.7;0.2;0.7" dur="3.5s" repeatCount="indefinite"/>
      </rect>
    </svg>
  )
}