import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/content.js'

function TiltCard({ children }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setStyle({
      transform: `perspective(700px) rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-4px)`,
      boxShadow: `0 20px 40px -20px rgba(201,162,75,0.25)`,
    })
  }

  const reset = () =>
    setStyle({
      transform: 'perspective(700px) rotateX(0) rotateY(0) translateY(0)',
      boxShadow: 'none',
    })

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className="tilt-card h-full bg-panel border border-hairline p-7 md:p-8"
    >
      {children}
    </div>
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
              className="font-display text-3xl md:text-5xl text-ivory max-w-2xl mb-14"
            >
              Tools of the trade.
            </motion.h2>

            <div className="grid sm:grid-cols-2 gap-5">
              {skillGroups.map((group, i) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                >
                  <TiltCard>
                    <p className="font-mono text-[10px] uppercase tracking-widest2 text-gold mb-4">
                      {group.label}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-ivory/90 border border-hairline px-3 py-1.5"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
