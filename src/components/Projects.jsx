import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/content.js'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})
  const [glow, setGlow] = useState({ x: '50%', y: '50%' })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setStyle({
      transform: `perspective(1000px) rotateX(${y * -6}deg) rotateY(${x * 8}deg)`,
    })
    setGlow({ x: `${((e.clientX - rect.left) / rect.width) * 100}%`, y: `${((e.clientY - rect.top) / rect.height) * 100}%` })
  }
  const reset = () => setStyle({ transform: 'perspective(1000px) rotateX(0) rotateY(0)' })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className="tilt-card group relative overflow-hidden rounded-2xl bg-panel border border-hairline p-8 md:p-12 hover:border-indigoBright/50 transition-colors duration-300"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(500px circle at ${glow.x} ${glow.y}, rgba(91,61,245,0.15), transparent 60%)`,
        }}
      />

      <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-lilacSoft mb-3">
            Featured build
          </p>
          <h3 className="font-display text-2xl md:text-3xl text-ivory mb-4">
            {project.title}
          </h3>
          <p className="text-muted leading-relaxed mb-6">{project.description}</p>

          <ul className="space-y-3 mb-8">
            {project.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-ivory/85">
                <span className="text-lilac mt-1">—</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] uppercase tracking-wider text-muted border border-hairline rounded-full px-2.5 py-1"
              >
                {s}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-lilac border-b border-lilac pb-1 hover:text-white hover:border-white transition-colors"
          >
            {project.linkLabel} <span>↗</span>
          </a>
        </div>

        <div className="hidden md:flex items-center justify-center w-40 h-40 shrink-0 rounded-full border border-indigoBright/40 bg-grad-radial-indigo text-lilac font-display italic text-lg">
          01
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36 hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <span className="chapter-num">III — Work</span>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl md:text-5xl text-ivory max-w-2xl mb-14"
            >
              Selected <span className="text-gradient">work</span>.
            </motion.h2>

            <div className="space-y-8">
              {projects.map((project, i) => (
                <ProjectCard project={project} index={i} key={project.title} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
