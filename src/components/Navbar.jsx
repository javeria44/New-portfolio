import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { profile } from '../data/content.js'

const links = [
  { href: '#about', label: 'Profile' },
  { href: '#skills', label: 'Craft' },
  { href: '#projects', label: 'Work' },
  { href: '#hackathons', label: 'Journey' },
  { href: '#education', label: 'Foundations' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#top" className="font-display text-xl tracking-wide text-ivory">
          J<span className="text-gradient">.</span>Sajid
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative font-mono text-[11px] uppercase tracking-widest2 text-muted hover:text-lilac transition-colors duration-300 group"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-gradient-to-r from-indigo to-lilac group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-indigoBright/50 px-4 py-2 font-mono text-[11px] uppercase tracking-widest2 text-lilac hover:text-ink hover:bg-gradient-to-r hover:from-indigo hover:to-lilac hover:shadow-glow transition-all duration-300"
          >
            <SiGithub className="text-sm" />
            GitHub
          </a>
        </div>

        <button
          className="md:hidden text-ivory"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(!open)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-px bg-lilac transition-transform duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`h-px bg-lilac transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px bg-lilac transition-transform duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden flex flex-col gap-1 px-6 pb-6 glass overflow-hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-xs uppercase tracking-widest2 text-muted hover:text-lilac"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-indigoBright/50 px-4 py-2 font-mono text-[11px] uppercase tracking-widest2 text-lilac"
              >
                <SiGithub className="text-sm" />
                GitHub
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
