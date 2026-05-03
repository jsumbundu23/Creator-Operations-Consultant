'use client'
import { motion } from 'framer-motion'

const INTAKE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdr2StsH_ZL4E_9VBt2QYrftRrG_uINiETmIY1PwA5XH6dcvg/viewform?usp=header'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] px-6"
    >
      {/* Ambient corner accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 w-px h-32 bg-gradient-to-b from-[#C9A84C]/40 to-transparent" />
        <div className="absolute top-0 left-0 w-32 h-px bg-gradient-to-r from-[#C9A84C]/40 to-transparent" />
        <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-[#C9A84C]/40 to-transparent" />
        <div className="absolute top-0 right-0 w-32 h-px bg-gradient-to-l from-[#C9A84C]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-px h-32 bg-gradient-to-t from-[#C9A84C]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-32 h-px bg-gradient-to-r from-[#C9A84C]/20 to-transparent" />
        <div className="absolute bottom-0 right-0 w-px h-32 bg-gradient-to-t from-[#C9A84C]/20 to-transparent" />
        <div className="absolute bottom-0 right-0 w-32 h-px bg-gradient-to-l from-[#C9A84C]/20 to-transparent" />
        {/* Subtle center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] rounded-full bg-[#3d1308]/10 blur-[120px]" />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
        {/* Decorative rule */}
        <motion.div
          aria-hidden="true"
          className="flex items-center justify-center gap-5 mb-14"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="font-display font-light text-[#FAFAF7] leading-[0.9] tracking-tight mb-8"
          style={{ fontSize: 'clamp(4rem, 12vw, 10rem)' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          Jasmine
          <br />
          Sumbundu
        </motion.h1>

        {/* Gold subtitle */}
        <motion.p
          className="font-sans text-[#C9A84C] tracking-[0.35em] uppercase text-xs md:text-sm mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Content Operations Consultant
        </motion.p>

        {/* Tagline */}
        <motion.p
          className="font-sans text-[#FAFAF7]/45 tracking-widest text-xs md:text-sm mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Build once.&nbsp;&nbsp;Publish forever.&nbsp;&nbsp;Stay on brand.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="#schedule"
            className="inline-block px-12 py-4 bg-[#C9A84C] text-[#0A0A0A] font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#FAFAF7] transition-colors duration-300 min-w-[200px] text-center"
          >
            Work With Me
          </a>
          <a
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 border border-[#C9A84C]/60 text-[#C9A84C] font-sans font-medium text-xs tracking-[0.2em] uppercase hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300 min-w-[200px] text-center"
          >
            Client Intake Form
          </a>
        </motion.div>

        {/* Bottom decorative rule */}
        <motion.div
          aria-hidden="true"
          className="flex items-center justify-center gap-5 mt-16"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]/35" />
          <div className="w-1 h-1 rotate-45 bg-[#C9A84C]/35" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]/35" />
        </motion.div>
      </div>

      {/* Scroll nudge */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        aria-hidden="true"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] text-[#FAFAF7]/30 uppercase">
          Scroll
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/50 to-transparent"
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
