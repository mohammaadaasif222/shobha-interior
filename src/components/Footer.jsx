import { useState } from 'react'
import { NAV_LINKS } from '../data'

const SOCIALS = ['Instagram', 'Pinterest', 'LinkedIn', 'Behance']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="bg-ink text-cream">
      <div className="container-x py-20">
        {/* Newsletter */}
        <div className="grid gap-12 border-b border-cream/10 pb-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Design notes, once a month.
            </h2>
            <p className="mt-3 max-w-md text-cream/55">
              Studio projects, material finds and quiet ideas for better spaces. No noise.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setDone(true)
            }}
            className="flex items-center gap-3 border-b border-cream/20 pb-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full bg-transparent py-2 text-lg text-cream outline-none placeholder:text-cream/35"
            />
            <button className="btn flex-shrink-0 bg-clay px-6 py-3 text-cream hover:bg-cream hover:text-ink">
              {done ? 'Subscribed ✦' : 'Subscribe'}
            </button>
          </form>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-clay font-serif text-lg text-cream">
                A
              </span>
              <span className="font-serif text-xl">
                Shobha<span className="text-clay"> Interiors</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/50">
              Trusted interior designers for homes, offices, kitchens and shops across India. Since 2005.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs uppercase tracking-widest2 text-cream/40">Explore</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-cream/75 hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs uppercase tracking-widest2 text-cream/40">Office</h3>
            <ul className="space-y-3 text-cream/75">
              <li>204, Linking Road</li>
              <li>Bandra West, Mumbai 400050</li>
              <li>
                <a href="mailto:hello@shobhainteriors.in" className="link-underline hover:text-cream">
                  hello@shobhainteriors.in
                </a>
              </li>
              <li>+91 98200 12345</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs uppercase tracking-widest2 text-cream/40">Follow</h3>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li key={s}>
                  <a href="#" className="link-underline text-cream/75 hover:text-cream">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-sm text-cream/40 sm:flex-row">
          <p>© 2005–2026 Shobha Interiors. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="link-underline hover:text-cream">Privacy</a>
            <a href="#" className="link-underline hover:text-cream">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
