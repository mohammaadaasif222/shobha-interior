import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'

function Field({ label, type = 'text', name, textarea = false }) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')
  const active = focused || value.length > 0
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="relative">
      <label
        className={`pointer-events-none absolute left-0 origin-left transition-all duration-300 ease-smooth ${
          active ? 'top-0 text-xs text-clay' : 'top-6 text-base text-muted'
        }`}
      >
        {label}
      </label>
      <Tag
        type={type}
        name={name}
        rows={textarea ? 3 : undefined}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full resize-none border-b border-charcoal/20 bg-transparent pb-3 pt-6 text-charcoal outline-none transition-colors focus:border-clay"
      />
      <span
        className={`absolute bottom-0 left-0 h-px bg-clay transition-all duration-500 ease-smooth ${
          focused ? 'w-full' : 'w-0'
        }`}
      />
    </div>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="bg-charcoal py-24 text-cream md:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-2">
        {/* Left: pitch + details */}
        <div>
          <Reveal as="span" className="mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-widest2 text-clay">
            Let's Talk
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Start with a <span className="italic text-clay">free consultation.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-cream/65">
              Tell us about your home or office and what you have in mind. Our team will call you back
              within 24 hours. The first consultation is completely free.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-12 space-y-6">
              {[
                ['Office', '204, Linking Road, Bandra West, Mumbai 400050'],
                ['Email', 'hello@shobhainteriors.in'],
                ['Phone', '+91 98200 12345'],
                ['WhatsApp', '+91 98200 12345'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-6 border-t border-cream/10 pt-4">
                  <dt className="w-20 flex-shrink-0 text-xs uppercase tracking-widest2 text-cream/45">
                    {k}
                  </dt>
                  <dd className="text-cream/90">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="rounded-2xl bg-cream/[0.04] p-8 backdrop-blur-sm md:p-10"
          >
            <div className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Your name" name="name" />
                <Field label="Email address" name="email" type="email" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Home / office / shop?" name="type" />
                <Field label="Budget (₹)" name="budget" />
              </div>
              <Field label="Tell us about your project" name="message" textarea />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="btn mt-10 w-full bg-clay text-cream hover:bg-cream hover:text-charcoal"
            >
              {sent ? 'Thank you — we\'ll be in touch ✦' : 'Send enquiry'}
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
