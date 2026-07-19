import { motion } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { profile } from '../data/content.js'
import profileImg from '../assets/images/portfolio.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col md:flex-row items-center overflow-hidden">
      {/* Profile Image - mobile: normal flow on top, desktop: absolute on right */}
      <div className="relative w-full flex items-center justify-center pt-28 pb-6 md:pt-0 md:pb-0 md:absolute md:right-0 md:top-0 md:w-[45%] md:h-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {/* Rotating gradient ring */}
          <div
            className="absolute -inset-3 rounded-full opacity-80 animate-[spin_9s_linear_infinite]"
            style={{ background: 'conic-gradient(from 0deg, #5B3DF5, #E8DEFF, #5B3DF5)' }}
          />
          <div className="absolute -inset-3 rounded-full bg-ink" style={{ margin: '3px' }} />

          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-grad-radial-indigo blur-3xl scale-150" />

          {/* Profile Image */}
          <img
            src={profileImg}
            alt="Javeria Sajid"
            className="relative w-40 h-40 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-panel shadow-glowLg"
          />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo to-indigoBright border border-indigoBright/60 px-4 py-1.5 rounded-full text-[10px] md:text-xs text-ivory font-mono whitespace-nowrap shadow-glow"
          >
            React Developer
          </motion.div>
        </motion.div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full pt-6 md:pt-32 pb-20">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="eyebrow mb-6"
        >
          {profile.title} — {profile.location}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display font-semibold text-[13vw] leading-[0.95] md:text-7xl lg:text-8xl text-ivory max-w-3xl"
        >
          Javeria
          <br />
          <span className="text-gradient">Sajid</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-8 max-w-lg"
        >
          <p className="text-lg md:text-xl text-ivory/90 font-body font-medium">
            {profile.title}
          </p>
          <p className="mt-4 text-sm md:text-base text-muted leading-relaxed">
            Passionate Frontend Developer and Software Engineering student focused on building responsive, modern, and user-friendly web applications. I love creating clean UI designs and transforming ideas into elegant digital experiences using React.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-3 rounded-full px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-ink bg-gradient-to-r from-lilac via-lilacSoft to-indigoBright bg-[length:200%_auto] hover:bg-right transition-[background-position] duration-500 shadow-glow"
          >
            View the work
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-indigoBright/50 px-6 py-3 font-mono text-xs uppercase tracking-widest2 text-lilac hover:border-lilac hover:text-white hover:shadow-glow transition-all duration-300"
          >
            <SiGithub className="text-base" />
            GitHub
          </a>

          <a
            href="#contact"
            className="font-mono text-xs uppercase tracking-widest2 text-muted hover:text-ivory transition-colors duration-300"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-muted">Scroll</span>
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-lilac to-transparent"
        />
      </motion.div>
    </section>
  )
}

