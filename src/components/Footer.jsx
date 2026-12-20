import Logo from './Logo'
import { CONTACT_EMAIL } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo />
        <p>
          © {new Date().getFullYear()} Finlyt · Android only ·{' '}
          <a href={`mailto:${CONTACT_EMAIL}?subject=Finlyt`} className="underline-offset-4 transition-colors hover:text-ink hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  )
}
