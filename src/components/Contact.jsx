// import { motion } from 'framer-motion'
// import { profile } from '../data/content.js'

// export default function Contact() {
//   return (
//     <section id="contact" className="relative py-28 md:py-40 hairline overflow-hidden">
//       <div className="absolute inset-0 pointer-events-none opacity-30">
//         <div className="absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
//       </div>

//       <div className="relative max-w-6xl mx-auto px-6 md:px-10">
//         <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
//           <span className="chapter-num">VI — Contact</span>

//           <div>
//             <motion.h2
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//               className="font-display text-4xl md:text-6xl text-ivory max-w-2xl leading-tight"
//             >
//               Let's build something <span className="italic text-gold">worth showing</span>.
//             </motion.h2>

//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.15 }}
//               className="mt-6 text-muted max-w-xl leading-relaxed"
//             >
//               Open to frontend / React internships and collaborative projects.
//               Reach out directly, or find the work on GitHub and LinkedIn.
//             </motion.p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//               className="mt-12 grid sm:grid-cols-3 gap-6"
//             >
//               <a
//                 href={`mailto:${profile.email}`}
//                 className="group border border-hairline hover:border-gold p-6 transition-colors"
//               >
//                 <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted mb-2">Email</p>
//                 <p className="text-ivory group-hover:text-gold transition-colors break-all">{profile.email}</p>
//               </a>
//               <a
//                 href={profile.github}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="group border border-hairline hover:border-gold p-6 transition-colors"
//               >
//                 <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted mb-2">GitHub</p>
//                 <p className="text-ivory group-hover:text-gold transition-colors">{profile.githubHandle}</p>
//               </a>
//               <a
//                 href={profile.linkedin}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="group border border-hairline hover:border-gold p-6 transition-colors"
//               >
//                 <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted mb-2">LinkedIn</p>
//                 <p className="text-ivory group-hover:text-gold transition-colors">{profile.linkedinHandle}</p>
//               </a>
//             </motion.div>

//             <motion.p
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               className="mt-10 font-mono text-xs text-muted"
//             >
//               {profile.phone} · {profile.location}
//             </motion.p>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

import { motion } from 'framer-motion'
import { SiGithub, SiGmail } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/content.js'

const cards = [
  { key: 'email', label: 'Email', value: (p) => p.email, href: (p) => `mailto:${p.email}`, Icon: SiGmail },
  { key: 'github', label: 'GitHub', value: (p) => p.githubHandle, href: (p) => p.github, Icon: SiGithub },
  { key: 'linkedin', label: 'LinkedIn', value: (p) => p.linkedinHandle, href: (p) => p.linkedin, Icon: FaLinkedin },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 hairline overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-grad-radial-indigo blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[120px_1fr] gap-10 md:gap-16">
          <span className="chapter-num">VI — Contact</span>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl md:text-6xl text-ivory max-w-2xl leading-tight"
            >
              Let's build something <span className="text-gradient">worth showing</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 text-muted max-w-xl leading-relaxed"
            >
              Open to frontend / React internships and collaborative projects.
              Reach out directly, or find the work on GitHub and LinkedIn.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 grid sm:grid-cols-3 gap-6"
            >
              {cards.map(({ key, label, value, href, Icon }) => (
                <motion.a
                  key={key}
                  href={href(profile)}
                  target={key === 'email' ? undefined : '_blank'}
                  rel={key === 'email' ? undefined : 'noreferrer'}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group relative rounded-2xl border border-hairline bg-panel p-6 overflow-hidden hover:border-indigoBright/60 hover:shadow-glow transition-[border-color,box-shadow] duration-300"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-indigo/0 via-indigo/0 to-lilac/0 group-hover:from-indigo/10 group-hover:to-lilac/10 transition-colors duration-300" />
                  <Icon className="relative text-xl text-lilac mb-3" />
                  <p className="relative font-mono text-[10px] uppercase tracking-widest2 text-muted mb-2">{label}</p>
                  <p className="relative text-ivory group-hover:text-lilac transition-colors break-all">{value(profile)}</p>
                </motion.a>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 font-mono text-xs text-muted"
            >
              {profile.phone} · {profile.location}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
