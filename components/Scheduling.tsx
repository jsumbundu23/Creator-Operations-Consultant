'use client'
import { motion } from 'framer-motion'

const INTAKE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdr2StsH_ZL4E_9VBt2QYrftRrG_uINiETmIY1PwA5XH6dcvg/viewform?usp=header'

export default function Scheduling() {
  return (
    <section
      id="schedule"
      className="py-36 px-6 bg-[#0A0A0A] border-t border-[#FAFAF7]/[0.05]"
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase block mb-8">
            Schedule
          </span>
          <h2
            className="font-display font-light text-[#FAFAF7] leading-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            Let's Talk
          </h2>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <div className="w-1 h-1 rotate-45 bg-[#C9A84C]" />
          </div>
          <p className="font-sans text-base text-[#FAFAF7]/55 max-w-xl leading-relaxed">
            Ready to build content operations that actually work for you?
          </p>
        </motion.div>

        {/* Calendly embed container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          viewport={{ once: true }}
          className="border border-[#FAFAF7]/[0.08] hover:border-[#C9A84C]/25 transition-colors duration-500 overflow-hidden"
        >
          {/* Calendly inline widget — colors matched to palette */}
          <iframe
            src="https://calendly.com/iamjustjasmine-business/15min?background_color=0a0a0a&text_color=fafaf7&primary_color=c9a84c&hide_landing_page_details=1&hide_gdpr_banner=1"
            width="100%"
            height="700"
            frameBorder="0"
            title="Book a call with Jasmine Sumbundu"
            className="w-full block"
          />
        </motion.div>

        {/* Secondary form link */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="font-sans text-sm text-[#FAFAF7]/35 text-center mt-8"
        >
          Prefer to start with a form?{' '}
          <a
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A84C] gold-underline"
          >
            →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
