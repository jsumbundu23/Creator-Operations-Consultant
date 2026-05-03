const INTAKE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdr2StsH_ZL4E_9VBt2QYrftRrG_uINiETmIY1PwA5XH6dcvg/viewform?usp=header'

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/30 py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left — branding */}
        <div className="text-center md:text-left">
          <p className="font-display text-2xl font-light text-[#FAFAF7] mb-1 tracking-wide">
            Jasmine Sumbundu
          </p>
          <p className="font-sans text-[11px] text-[#FAFAF7]/30 tracking-wider">
            © 2025. All rights reserved.
          </p>
        </div>

        {/* Center — tagline */}
        <p className="hidden md:block font-sans text-[11px] text-[#FAFAF7]/25 tracking-[0.25em] text-center uppercase">
          Build once.&nbsp; Publish forever.&nbsp; Stay on brand.
        </p>

        {/* Right — links */}
        <div className="flex gap-8">
          <a
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-underline font-sans text-xs text-[#FAFAF7]/45 hover:text-[#C9A84C] transition-colors duration-300"
          >
            Client Intake Form
          </a>
          <a
            href="#creatoros"
            className="gold-underline font-sans text-xs text-[#FAFAF7]/45 hover:text-[#C9A84C] transition-colors duration-300"
          >
            Join CreatorOS Waitlist
          </a>
        </div>
      </div>
    </footer>
  )
}
