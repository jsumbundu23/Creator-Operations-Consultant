'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'The Method', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'CreatorOS', href: '#creatoros' },
]

export default function Nav() {
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#FAFAF7]/[0.06]"
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <a
              href="#hero"
              className="font-display text-2xl font-semibold text-[#C9A84C] tracking-widest hover:opacity-80 transition-opacity"
            >
              JS
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="gold-underline font-sans text-[11px] tracking-[0.18em] text-[#FAFAF7]/55 hover:text-[#C9A84C] transition-colors duration-300 uppercase"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#schedule"
              className="hidden md:inline-block px-6 py-2.5 border border-[#C9A84C] text-[#C9A84C] font-sans text-[11px] tracking-[0.15em] uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300"
            >
              Work With Me
            </a>

            {/* Mobile hamburger */}
            <button
              aria-label="Toggle menu"
              className="md:hidden flex flex-col gap-[5px] p-1"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span
                className={`block w-6 h-[1px] bg-[#FAFAF7]/60 transition-all duration-300 origin-center ${
                  menuOpen ? 'rotate-45 translate-y-[6px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-[1px] bg-[#FAFAF7]/60 transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-[1px] bg-[#FAFAF7]/60 transition-all duration-300 origin-center ${
                  menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
                }`}
              />
            </button>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="md:hidden overflow-hidden border-t border-[#FAFAF7]/[0.06]"
              >
                <div className="px-6 py-6 flex flex-col gap-5 bg-[#0A0A0A]">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-sans text-sm tracking-[0.15em] text-[#FAFAF7]/60 hover:text-[#C9A84C] transition-colors uppercase"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#schedule"
                    onClick={() => setMenuOpen(false)}
                    className="mt-2 inline-block text-center px-6 py-3.5 bg-[#C9A84C] text-[#0A0A0A] font-sans text-[11px] tracking-[0.15em] uppercase font-medium"
                  >
                    Work With Me
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
