'use client'
import { motion } from 'framer-motion'

const PILLARS = [
  {
    number: '01',
    title: 'Build Once',
    description: "Systems designed to work on repeat — so your content engine runs whether you're present or not.",
  },
  {
    number: '02',
    title: 'Publish Forever',
    description: "Content that compounds over time, growing in reach and relevance long after it's published.",
  },
  {
    number: '03',
    title: 'Stay on Brand',
    description: 'Consistency as a competitive advantage — your audience knows exactly who you are, every time.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-36 px-6 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto">

        {/* Heading block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mb-24 max-w-3xl"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase block mb-8">
            About
          </span>
          <h2 className="font-display font-light text-[#FAFAF7] leading-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            The Method
          </h2>
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <div className="w-1 h-1 rotate-45 bg-[#C9A84C]" />
          </div>
          <p className="font-sans text-[#FAFAF7]/65 leading-[1.85] text-base md:text-lg max-w-2xl">
            Most brands and creators don't have a content problem — they have a systems problem.
            Jasmine builds content operations frameworks that are realistic, scalable, and built to last.
            The result: you publish with purpose, stay unmistakably on brand, and never start from scratch again.
            Because when your content engine works, your brand compounds.
          </p>
        </motion.div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
              viewport={{ once: true }}
              className="relative group border border-[#FAFAF7]/[0.08] p-10 hover:border-[#C9A84C]/35 transition-colors duration-500 cursor-default"
            >
              {/* Animated gold top border on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-[1px] w-0 bg-[#C9A84C] group-hover:w-full transition-all duration-700"
              />

              <span className="font-display text-5xl font-light text-[#C9A84C]/20 block mb-6 leading-none">
                {pillar.number}
              </span>
              <h3 className="font-display text-2xl font-medium text-[#FAFAF7] mb-4 leading-snug">
                {pillar.title}
              </h3>
              <p className="font-sans text-sm text-[#FAFAF7]/50 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
