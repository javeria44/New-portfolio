// // import { motion } from 'framer-motion'
// import { profile } from '../data/content.js'

// export default function About() {
//   return (
//     <section id="about" className="relative py-28 md:py-36 hairline">
//       <div className="max-w-6xl mx-auto px-6 md:px-10">
//         <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
//           <motion.span
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="chapter-num"
//           >
//             I — Profile
//           </motion.span>

//           <div>
//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//               className="font-display text-3xl md:text-5xl text-ivory max-w-2xl"
//             >
//               Building interfaces with the same care as a first impression.
//             </motion.h2>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
//               className="mt-8 text-muted leading-relaxed max-w-2xl text-base md:text-lg"
//             >
//               {profile.summary}
//             </motion.p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//               className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl"
//             >
//               {[
//                 { label: 'Semester', value: '6th' },
//                 { label: 'Practice', value: '1.5 yrs' },
//                 { label: 'Hackathons', value: '2' },
//                 { label: 'Languages', value: '3' },
//               ].map((stat) => (
//                 <motion.div key={stat.label} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
//                   <p className="font-display text-3xl text-gradient">{stat.value}</p>
//                   <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-muted">
//                     {stat.label}
//                   </p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

import { motion } from 'framer-motion'
import { profile } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 hairline">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="chapter-num"
          >
            I — Profile
          </motion.span>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl md:text-5xl text-ivory max-w-2xl"
            >
              Building interfaces with the same care as a first impression.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-muted leading-relaxed max-w-2xl text-base md:text-lg"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl"
            >
              {[
                { label: 'Semester', value: '6th' },
                { label: 'Practice', value: '1.5 yrs' },
                { label: 'Hackathons', value: '2' },
                { label: 'Languages', value: '3' },
              ].map((stat) => (
                <motion.div key={stat.label} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <p className="font-display text-3xl text-gradient">{stat.value}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-muted">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
