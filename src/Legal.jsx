// The Privacy Policy and Terms pages (/privacy/ and /terms/): the logo home, the text, the footer.
import { FiArrowLeft } from 'react-icons/fi'
import Footer from './components/Footer'
import Logo from './components/Logo'
import { PRIVACY, TERMS, UPDATED } from './legal/content'

const PAGES = { privacy: PRIVACY, terms: TERMS }

export default function Legal({ page }) {
  const doc = PAGES[page] ?? PRIVACY

  return (
    <div className="min-h-dvh overflow-x-clip">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <a href="/" aria-label="Finlyt home">
            <Logo />
          </a>
          <a href="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
            <FiArrowLeft /> Back to Finlyt
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-sm font-medium text-brand">Last updated {UPDATED}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{doc.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted text-pretty">{doc.intro}</p>

        <div className="mt-12 space-y-10">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-semibold tracking-tight">{s.h}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2 [&_b]:font-semibold [&_b]:text-ink [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
