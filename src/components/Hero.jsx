
// import { Suspense } from 'react'
import { motion } from 'framer-motion'
// import Hero3D from './Hero3D.jsx'
import { profile } from '../data/content.js'
import profileImg from "../assets/images/portfolio.jpg";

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
          {/* Golden Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-gold scale-110"></div>

          {/* Golden Glow */}
          <div className="absolute inset-0 rounded-full bg-yellow-500/10 blur-3xl scale-125"></div>

          {/* Profile Image - chota size mobile pe */}
          <img
            src={profileImg}
            alt="Javeria Sajid"
            className="relative w-40 h-40 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-gold shadow-[0_0_40px_rgba(201,162,75,0.35)]"
          />

          {/* Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#111] border border-gold px-4 py-1.5 rounded-full text-[10px] md:text-xs text-gold font-mono whitespace-nowrap">
            React Developer
          </div>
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
          className="font-display text-[13vw] leading-[0.95] md:text-7xl lg:text-8xl text-ivory max-w-3xl"
        >
          Javeria
          <br />
          <span className="italic text-gold">Sajid</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-8 max-w-lg"
        >
          <p className="text-lg md:text-xl text-ivory/90 font-body">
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
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 border border-gold px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-gold hover:bg-gold hover:text-ink transition-colors duration-400"
          >
            View the work
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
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
        <span className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  )
}