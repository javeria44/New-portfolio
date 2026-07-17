import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/content.js'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setStyle({
      transform: `perspective(1000px) rotateX(${y * -6}deg) rotateY(${x * 8}deg)`,
    })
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
      className="tilt-card group relative bg-panel border border-hairline p-8 md:p-12"
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-gold mb-3">
            Featured build
          </p>
          <h3 className="font-display text-2xl md:text-3xl text-ivory mb-4">
            {project.title}
          </h3>
          <p className="text-muted leading-relaxed mb-6">{project.description}</p>

          <ul className="space-y-3 mb-8">
            {project.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-ivory/85">
                <span className="text-gold mt-1">—</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] uppercase tracking-wider text-muted border border-hairline px-2.5 py-1"
              >
                {s}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-gold border-b border-gold pb-1 hover:text-goldBright hover:border-goldBright transition-colors"
          >
            {project.linkLabel} <span>↗</span>
          </a>
        </div>

        <div className="hidden md:flex items-center justify-center w-40 h-40 shrink-0 border border-gold/40 rounded-full text-gold font-display italic text-lg">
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
              Selected work.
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
