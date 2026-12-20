import { useMemo } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { FiArrowUpRight } from 'react-icons/fi'
import { APP } from '../config'

// The iPhone version: Finlyt itself, run in Safari. Added to the Home Screen it opens full screen,
// like an app, with its own icon.
const STEPS = [
  'Open this page on your iPhone in Safari and tap Open Finlyt.',
  'Tap the Share button at the bottom of Safari, then Add to Home Screen, and Add.',
  'Open Finlyt from your Home Screen and sign in with Google.',
]

const DIFFERENT = [
  'No reminders or widgets yet: open it when you spend.',
  'Paid by UPI? Take a screenshot of the payment and add it in Finlyt. Scan & pay is Android only.',
  'Bills, voice notes, Ask, Plan and History work as on Android, with the same account.',
]

export default function IPhone() {
  const absolute = useMemo(() => new URL(APP.webAppUrl, window.location.href).href, [])

  return (
    <section id="iphone" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="text-sm font-medium text-brand">iPhone</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">On an iPhone? Use it in Safari.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            The same Finlyt runs in Safari. Add it to your Home Screen and it opens like an app, with
            nothing to install from the App Store.
          </p>

          <a
            href={APP.webAppUrl}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-paper transition hover:bg-ink-2 sm:w-auto"
          >
            Open Finlyt <FiArrowUpRight />
          </a>

          <p className="mt-5 text-sm text-muted">Free · Your Android account works here too</p>

          <div className="mt-10 hidden items-center gap-5 md:flex">
            {/* Dark modules on white in dark mode too: not every scanner reads an inverted code. */}
            <span className="shrink-0 rounded-lg dark:bg-white dark:p-2">
              <QRCodeSVG value={absolute} size={88} fgColor="#111412" bgColor="transparent" level="M" />
            </span>
            <p className="max-w-[14rem] text-sm leading-relaxed text-muted">
              On a laptop? Scan this with your iPhone’s camera to open it there.
            </p>
          </div>
        </div>

        <div data-reveal style={{ '--d': '100ms' }}>
          <p className="text-sm text-muted">Adding it to your Home Screen</p>
          <ol className="mt-5 border-t border-line">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-line py-4 text-[15px] leading-relaxed">
                <span className="w-4 shrink-0 tabular-nums text-muted">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm text-muted">What’s different from Android</p>
          <ul className="mt-5 border-t border-line">
            {DIFFERENT.map((s) => (
              <li key={s} className="border-b border-line py-4 text-[15px] leading-relaxed">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
