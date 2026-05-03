'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CreatorOS() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="creatoros"
      className="py-36 px-6 border-t border-[#3d1308]/60 bg-[#3d1308]/10 relative overflow-hidden"
    >
      {/* Subtle background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[700px] h-[700px] rounded-full bg-[#3d1308]/20 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          {/* Badge row */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
              CreatorOS
            </span>
            <span className="font-sans text-[9px] font-semibold tracking-[0.2em] border border-[#C9A84C] text-[#C9A84C] px-2 py-0.5 uppercase">
              Beta
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-display font-light text-[#FAFAF7] leading-tight mb-3"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            CreatorOS
          </h2>
          <p
            className="font-display italic text-[#C9A84C] mb-8"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            Coming Soon
          </p>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <div className="w-1 h-1 rotate-45 bg-[#C9A84C]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>

          {/* Subheading */}
          <p className="font-display italic text-[#C9A84C]/70 text-lg md:text-xl mb-6">
            The all-in-one content operations platform for creators.
          </p>

          {/* Body */}
          <p className="font-sans text-sm md:text-base text-[#FAFAF7]/55 max-w-xl mx-auto leading-[1.9] mb-14">
            CreatorOS is being built to give every creator access to the same systems used by top media teams.
            Be the first to get access when we launch.
          </p>

          {/* Form / success state */}
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-sans text-[#C9A84C] tracking-widest text-sm py-5"
              >
                You're on the list. We'll be in touch.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 min-w-0 bg-transparent border border-[#FAFAF7]/20 text-[#FAFAF7] placeholder-[#FAFAF7]/30 px-5 py-4 font-sans text-sm focus:outline-none focus:border-[#C9A84C] transition-colors duration-300"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-sans font-semibold text-xs tracking-[0.18em] uppercase hover:bg-[#FAFAF7] transition-colors duration-300 disabled:opacity-60 whitespace-nowrap"
                >
                  {status === 'loading' ? '...' : 'Join the Waitlist'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-sans text-xs text-red-400/80 mt-4 tracking-wide"
            >
              Something went wrong. Please try again.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
