import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiGithub,
} from 'react-icons/si'
import { FaCss3Alt, FaBrain, FaSitemap } from 'react-icons/fa6'
import { TbApi } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'
import { skills } from '../data/content.js'

const iconMap = {
  react: SiReact,
  js: SiJavascript,
  html: SiHtml5,
  css: FaCss3Alt,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  python: SiPython,
  dsa: FaSitemap,
  github: SiGithub,
  api: TbApi,
  vscode: VscVscode,
  // ml: FaBrain,
}

const levelColor = {
  Advanced: 'text-lilac',
  Intermediate: 'text-lilacSoft',
  Learning: 'text-muted',
}

function SkillOrb({ skill, index }) {
  const [flipped, setFlipped] = useState(false)
  const Icon = iconMap[skill.icon] ?? SiReact

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 7) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-3"
    >
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${skill.name} — ${flipped ? 'hide' : 'show'} details`}
        className="flip-scene w-28 h-28 sm:w-32 sm:h-32 rounded-full outline-none group"
      >
        <motion.div
          className={`flip-card w-full h-full rounded-full ${flipped ? 'is-flipped' : ''}`}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          {/* Front face */}
          <div className="flip-face flip-face-front flex flex-col items-center justify-center rounded-full bg-panel2 border border-hairline shadow-card group-hover:border-indigoBright/70 group-hover:shadow-glow transition-colors duration-300">
            <span className="absolute inset-0 rounded-full bg-grad-radial-indigo opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Icon className="relative text-3xl sm:text-4xl text-lilac group-hover:text-white transition-colors duration-300" />
            <span className="relative mt-2 font-mono text-[9px] uppercase tracking-widest2 text-muted">
              {skill.name.length > 12 ? skill.name.split(' ')[0] : skill.name}
            </span>
          </div>

          {/* Back face */}
          <div className="flip-face flip-face-back flex flex-col items-center justify-center text-center rounded-full bg-gradient-to-br from-indigo to-indigoDeep border border-indigoBright/60 px-4 shadow-glow">
            <p className={`font-mono text-[9px] uppercase tracking-widest2 ${levelColor[skill.level] ?? 'text-lilac'}`}>
              {skill.level}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-ivory/95">{skill.note}</p>
          </div>
        </motion.div>
      </button>
      <p className="font-display text-sm text-ivory/90 text-center max-w-[9rem]">{skill.name}</p>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <span className="chapter-num">II — Craft</span>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl md:text-5xl text-ivory max-w-2xl mb-4"
            >
              Tools of the <span className="text-gradient">trade</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-muted mb-14 max-w-lg text-sm md:text-base"
            >
              Tap a skill to flip the card and see the detail behind it.
            </motion.p>

            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-6 gap-y-10 place-items-center">
              {skills.map((skill, i) => (
                <SkillOrb skill={skill} index={i} key={skill.name} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
