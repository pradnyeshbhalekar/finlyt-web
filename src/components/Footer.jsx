import Logo from './Logo'
import { CONTACT_EMAIL } from '../config'

const LINK = 'underline-offset-4 transition-colors hover:text-ink hover:underline'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span>© {new Date().getFullYear()} Finlyt</span>
          <a href="/privacy/" className={LINK}>
            Privacy
          </a>
          <a href="/terms/" className={LINK}>
            Terms
          </a>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Finlyt`} className={LINK}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  )
}
