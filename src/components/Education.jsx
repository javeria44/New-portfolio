import { motion } from 'framer-motion'
import { education, languages } from '../data/content.js'

export default function Education() {
  return (
    <section id="education" className="relative py-28 md:py-36 hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <span className="chapter-num">V — Foundations</span>

          <div className="grid md:grid-cols-2 gap-14">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-display text-3xl md:text-4xl text-ivory mb-8"
              >
                Education
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="border-l-2 border-indigoBright pl-6"
              >
                <h3 className="font-display text-xl text-ivory">{education.degree}</h3>
                <p className="text-muted italic mt-1">{education.school}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest2 text-lilac mt-3">
                  {education.expected}
                </p>
              </motion.div>
            </div>

            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-display text-3xl md:text-4xl text-ivory mb-8"
              >
                Languages
              </motion.h2>
              <div className="space-y-5">
                {languages.map((lang, i) => (
                  <motion.div
                    key={lang.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.1 }}
                    className="flex items-center justify-between border-b border-hairline pb-3"
                  >
                    <span className="text-ivory">{lang.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
                      {lang.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
