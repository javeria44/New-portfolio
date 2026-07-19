// export default function Footer() {
//   return (
//     <footer className="hairline py-8">
//       <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
//         <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
//           © {new Date().getFullYear()} Javeria Sajid — Crafted in React
//         </p>
//         <p className="font-display italic text-sm text-gold">Frontend / React Developer</p>
//       </div>
//     </footer>
//   )
// }

import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="hairline py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          © {new Date().getFullYear()} Javeria Sajid — Crafted in React
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-lilac transition-colors duration-300"
          >
            <SiGithub className="text-lg" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-lilac transition-colors duration-300"
          >
            <FaLinkedin className="text-lg" />
          </a>
          <p className="font-display italic text-sm text-gradient">Frontend / React Developer</p>
        </div>
      </div>
    </footer>
  )
}
