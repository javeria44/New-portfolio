import { motion } from 'framer-motion'
import { hackathons, certifications } from '../data/content.js'

export default function Hackathons() {
  return (
    <section id="hackathons" className="relative py-28 md:py-36 hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <span className="chapter-num">IV — Journey</span>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl md:text-5xl text-ivory max-w-2xl mb-14"
            >
              Hackathons &amp; <span className="text-gradient">recognition</span>.
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-lilacSoft mb-6">
                  Activities
                </p>
                <ol className="relative border-l border-hairline space-y-10 pl-8">
                  {hackathons.map((h, i) => (
                    <motion.li
                      key={h.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.12 }}
                      className="relative"
                    >
                      <span className="absolute -left-[38px] top-1 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-lilac to-indigo shadow-glow" />
                      <h3 className="font-display text-xl text-ivory">
                        {h.title} {h.year && <span className="text-muted text-base">— {h.year}</span>}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-widest2 text-lilac mt-1 mb-3">
                        {h.role}
                      </p>
                      {h.points.map((p) => (
                        <p key={p} className="text-sm text-muted leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </motion.li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-lilacSoft mb-6">
                  Certifications
                </p>
                <div className="space-y-4">
                  {certifications.map((c, i) => (
                    <motion.div
                      key={c.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.1 }}
                      whileHover={{ y: -3, borderColor: 'rgba(124,92,255,0.6)' }}
                      className="flex items-start gap-4 rounded-xl bg-panel border border-hairline p-6"
                    >
                      <span className="font-display italic text-2xl text-gradient">✦</span>
                      <div>
                        <h4 className="text-ivory font-medium">{c.title}</h4>
                        <p className="text-sm text-muted mt-1">
                          {c.org} — {c.year}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
