import { useState } from 'react'
import { FiCheck, FiCopy, FiMail } from 'react-icons/fi'
import { CONTACT_EMAIL } from '../config'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // No clipboard access (an old browser or an insecure page): the address is on screen to copy by hand.
    }
  }

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div data-reveal>
          <p className="text-sm font-medium text-brand">Contact</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Contact the developer</h2>
        </div>

        <div data-reveal style={{ '--d': '100ms' }}>
          <p className="max-w-md text-base leading-relaxed text-muted text-pretty">
            Found a bug, stuck installing, or have an idea for Finlyt? Send me an email. I read every one.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Finlyt`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-paper transition hover:bg-ink-2"
            >
              <FiMail /> Email me
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-4 font-medium transition hover:bg-paper-2"
              aria-label={`Copy ${CONTACT_EMAIL}`}
            >
              {copied ? <FiCheck className="text-brand" /> : <FiCopy className="text-muted" />}
              <span>{copied ? 'Copied' : CONTACT_EMAIL}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
