'use client'
import { motion } from 'framer-motion'

const INTAKE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdr2StsH_ZL4E_9VBt2QYrftRrG_uINiETmIY1PwA5XH6dcvg/viewform?usp=header'

const SERVICES = [
  {
    name: 'Brand Audit',
    description:
      'Deep-dive assessment of your current content presence and brand alignment — revealing exactly where the gaps are.',
  },
  {
    name: 'Content Planning',
    description:
      'Realistic, scalable content calendars built around your actual capacity — not the ideal version of your schedule.',
  },
  {
    name: 'Idea Generation',
    description:
      'A repeatable system to never run out of content ideas again, rooted in your brand voice and audience intent.',
  },
  {
    name: 'Analytics & ROI Analysis',
    description:
      'Turning your data into decisions that grow your business — so every piece of content earns its place.',
  },
  {
    name: 'Ambassador & Brand Deal Pipelines',
    description:
      'Scalable processes to attract and land brand partnerships — from outreach templates to deal frameworks.',
  },
  {
    name: 'Brand Kit Development',
    description:
      "Visual and messaging guidelines that keep every piece of content on brand, whether it's made by you or your team.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-36 px-6 bg-[#0A0A0A] border-t border-[#FAFAF7]/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase block mb-8">
            Services
          </span>
          <h2
            className="font-display font-light text-[#FAFAF7] leading-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            What We Build
            <br />
            Together
          </h2>
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <div className="w-1 h-1 rotate-45 bg-[#C9A84C]" />
          </div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              viewport={{ once: true }}
              className="relative group border border-[#FAFAF7]/[0.08] p-8 hover:border-[#C9A84C]/30 transition-colors duration-500 cursor-default"
            >
              {/* Permanent gold top accent */}
              <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[2px] bg-[#C9A84C]" />

              <h3 className="font-display text-xl font-semibold text-[#FAFAF7] mb-4 leading-snug">
                {service.name}
              </h3>
              <p className="font-sans text-sm text-[#FAFAF7]/55 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Custom CTA */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="font-sans text-sm text-[#FAFAF7]/40 text-center"
        >
          And more —{' '}
          <a
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A84C] gold-underline hover:opacity-80 transition-opacity"
          >
            let's build something custom
          </a>
          .
        </motion.p>
      </div>
    </section>
  )
}
