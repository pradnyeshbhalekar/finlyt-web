// The app's Home screen, working, laid out as the app has it since its 2026-12 makeover: what you
// can still spend today in a big card, the three ways to add, today's entries, this month in one
// line, and the box at the bottom. Type what you spent the way you'd say it, check what Finlyt
// made of it, and save; the card, the list and the month follow. In the page's theme (light or
// black, like the app's Light and Dark). The three add buttons only say what they do in the app.
import { useEffect, useRef, useState } from 'react'
import {
  LuArrowUp,
  LuCar,
  LuCheck,
  LuChevronRight,
  LuCircleAlert,
  LuClapperboard,
  LuEllipsis,
  LuHeartPulse,
  LuHistory,
  LuHouse,
  LuMessageCircleMore,
  LuMic,
  LuPencil,
  LuReceipt,
  LuRotateCcw,
  LuScanQrCode,
  LuShoppingBag,
  LuShoppingBasket,
  LuTag,
  LuTarget,
  LuUndo2,
  LuUserRound,
  LuUtensils,
  LuX,
} from 'react-icons/lu'
import PhoneFrame from './PhoneFrame'
import Logo, { Mark } from './Logo'
import { parseLog } from '../lib/parseExpense'
import { formatINR } from '../config'

const LIMIT = 650 // today's limit, from the plan
const BUDGET = 20000 // this month's budget
const MONTH_BEFORE = 8270 // spent this month before today
const NOW = '6:02 PM'

const START = [
  { id: 2, description: 'Metro', category: 'Transport', total: 30, cash: 0, upi: 30, via: 'UPI', owed: 0, person: null, time: '9:40 AM' },
  { id: 1, description: 'Chai', category: 'Food', total: 40, cash: 40, upi: 0, via: 'UPI', owed: 0, person: null, time: '9:10 AM' },
]

const EXAMPLES = [
  'lunch 450 with Rahul, he owes 200',
  'auto 120, paid 30 more in cash',
  'dmart 1.2k groceries',
  'petrol 500, rapido 74',
  'chai 40 cash',
]

// Home's "Add an expense" buttons. In the demo they say what they do in the app.
const ADD = [
  { Icon: LuScanQrCode, label: 'Scan & pay', hint: 'Opens GPay', note: 'In the app, Scan & pay opens GPay: scan the QR and pay there, then share the receipt to Finlyt. Here, type what you spent below.' },
  { Icon: LuReceipt, label: 'Scan a bill', hint: 'Read a receipt', note: 'In the app, Scan a bill reads a photo of your receipt. Here, type what you spent below.' },
  { Icon: LuEllipsis, label: 'More', hint: 'SMS or a form', note: 'In the app, More pastes a bank SMS or opens a form. Here, type what you spent below.' },
]

const ICONS = {
  Food: LuUtensils,
  Groceries: LuShoppingBasket,
  Transport: LuCar,
  Shopping: LuShoppingBag,
  Bills: LuReceipt,
  Health: LuHeartPulse,
  Fun: LuClapperboard,
}

const TABS = [
  { label: 'Home', Icon: LuHouse },
  { label: 'Ask', Icon: LuMessageCircleMore },
  { label: 'Plan', Icon: LuTarget },
  { label: 'History', Icon: LuHistory },
]

const MONTH = new Date().toLocaleDateString('en-IN', { month: 'long' })

function paidWith(e) {
  if (e.cash && e.upi) return `${e.via} + Cash`
  return e.cash ? 'Cash' : e.via
}

function Entry({ e, onCard = false, showCategory = false }) {
  const Icon = ICONS[e.category] ?? LuTag
  const share = e.total - e.owed
  const details = [showCategory ? e.category : e.time, paidWith(e), e.owed ? `${e.person} owes you` : null]
  return (
    <li className="animate-in flex items-center gap-2.5 py-1.5">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] text-muted ${onCard ? 'bg-paper' : 'bg-paper-2'}`}
      >
        <Icon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12px] font-medium">{e.description}</span>
        <span className="block truncate text-[10px] text-muted">{details.filter(Boolean).join(' · ')}</span>
      </span>
      <span className="shrink-0 text-right">
        <span className="block text-[12px] font-semibold tabular-nums">{formatINR(share)}</span>
        {e.owed > 0 && <span className="block text-[9.5px] tabular-nums text-muted">of {formatINR(e.total)}</span>}
      </span>
    </li>
  )
}

function Label({ children, className = '' }) {
  return <p className={`text-[8.5px] font-medium uppercase tracking-widest text-muted ${className}`}>{children}</p>
}

/** A line of the month card: a label on the left, the number (and a note) on the right, a chevron. */
function Line({ label, value, note }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2.5">
      <span className="flex-1 text-[11.5px]">{label}</span>
      <span className="text-right">
        <span key={value} className="animate-in block text-[11.5px] font-semibold tabular-nums">
          {value}
        </span>
        {note && <span className="block text-[8.5px] text-muted">{note}</span>}
      </span>
      <LuChevronRight className="text-[11px] text-muted opacity-60" />
    </div>
  )
}

export default function LiveDemo() {
  const [logged, setLogged] = useState(START)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [pending, setPending] = useState(null) // { entries, words } waiting for a check
  const [saved, setSaved] = useState(null) // { ids, message } for the toast and Undo
  const [notice, setNotice] = useState(null)
  const [example, setExample] = useState(0)
  const timer = useRef()
  const toastTimer = useRef()
  const nextId = useRef(3)
  const inputRef = useRef()

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(toastTimer.current)
    },
    [],
  )

  const today = logged.reduce((s, e) => s + e.total - e.owed, 0)
  const owed = logged.reduce((s, e) => s + e.owed, 0)
  const left = LIMIT - today
  const changed = logged !== START || text || pending || notice

  const focus = () => inputRef.current?.focus({ preventScroll: true })

  const submit = (e) => {
    e.preventDefault()
    const words = text.trim()
    if (!words) return focus()
    if (busy || pending) return
    setBusy(true)
    setNotice(null)
    setSaved(null)
    timer.current = setTimeout(() => {
      setBusy(false)
      const entries = parseLog(words)
      if (!entries) {
        setNotice('I couldn’t find any spending in that. Add an amount, like “chai 40”.')
        return
      }
      setPending({ entries, words })
      setText('')
    }, 700)
  }

  const save = () => {
    const entries = pending.entries.map((e) => ({ ...e, id: nextId.current++, time: NOW }))
    setLogged((l) => [...entries.reverse(), ...l])
    const n = entries.length
    setSaved({ ids: entries.map((e) => e.id), message: `Saved ${n} ${n === 1 ? 'entry' : 'entries'}` })
    setPending(null)
    setExample((i) => i + 1)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setSaved(null), 6000)
  }

  // The X and Edit both put the words back in the box to change.
  const edit = () => {
    setText(pending.words)
    setPending(null)
    focus()
  }

  const undo = () => {
    setLogged((l) => l.filter((e) => !saved.ids.includes(e.id)))
    setSaved(null)
  }

  const fillExample = () => {
    setText(EXAMPLES[example % EXAMPLES.length])
    setNotice(null)
    focus()
  }

  const reset = () => {
    clearTimeout(timer.current)
    clearTimeout(toastTimer.current)
    setLogged(START)
    setText('')
    setBusy(false)
    setPending(null)
    setSaved(null)
    setNotice(null)
    setExample(0)
  }

  return (
    <div id="demo">
      <PhoneFrame time="6:02" followTheme screenClass="bg-paper">
        {/* header: the logo, and your photo (Settings) */}
        <div className="flex shrink-0 items-center justify-between px-5 pt-1.5">
          <Logo size="h-5" />
          <span className="grid h-8 w-8 place-items-center rounded-full bg-paper-2 text-[15px] text-muted">
            <LuUserRound />
          </span>
        </div>

        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pb-2">
          {/* the top card: what you can still spend today, as the app's TodayHero */}
          <div className="mt-3 rounded-3xl bg-paper-2 p-3.5">
            <p className="flex items-center justify-between text-[10px] text-muted">
              {left >= 0 ? 'You can still spend today' : 'Over today’s limit by'}
              <LuChevronRight className="text-[11px] opacity-60" />
            </p>
            <p
              key={left}
              className={`animate-in mt-0.5 text-[33px] font-bold leading-tight tracking-tight tabular-nums ${left < 0 ? 'text-danger' : ''}`}
            >
              {formatINR(Math.abs(left))}
            </p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className={`h-1.5 rounded-full transition-[width] duration-500 ${left < 0 ? 'bg-danger' : 'bg-brand'}`}
                style={{ width: `${Math.max(Math.min(today / LIMIT, 1) * 100, today > 0 ? 2 : 0)}%` }}
              />
            </div>
            <p className="mt-1.5 text-[10px] text-muted">
              Spent {formatINR(today)} of {formatINR(LIMIT)}
            </p>
          </div>

          {busy && (
            <div className="animate-in mt-3 flex items-center gap-2.5 rounded-2xl bg-paper-2 p-3">
              <Mark className="h-6 animate-pulse" />
              <span className="text-[12px] text-muted">Reading that…</span>
            </div>
          )}

          {/* what Finlyt understood, for a quick check */}
          {pending && (
            <div className="animate-in mt-3 rounded-3xl bg-paper-2 p-3">
              <div className="flex items-center justify-between pl-1">
                <p className="text-[13px] font-semibold">
                  {pending.entries.length === 1 ? 'Look right?' : `${pending.entries.length} entries. Look right?`}
                </p>
                <button
                  type="button"
                  onClick={edit}
                  aria-label="Discard"
                  className="grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-paper"
                >
                  <LuX />
                </button>
              </div>
              <ul className="mt-1 px-1">
                {pending.entries.map((e, i) => (
                  <Entry key={i} e={e} onCard showCategory />
                ))}
              </ul>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={edit}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-paper text-[12px] font-semibold transition-opacity hover:opacity-80"
                >
                  <LuPencil /> Edit
                </button>
                <button
                  type="button"
                  onClick={save}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand text-[12px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <LuCheck /> Save
                </button>
              </div>
            </div>
          )}

          {/* the ways to add besides typing */}
          <Label className="mb-2 mt-5">Add an expense</Label>
          <div className="grid grid-cols-3 gap-2">
            {ADD.map(({ Icon, label, hint, note }) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setNotice(note)
                  focus()
                }}
                className="flex flex-col items-center rounded-3xl bg-paper-2 px-1 pb-2.5 pt-3 transition-opacity hover:opacity-80"
              >
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-brand/12 text-[16px] text-brand">
                  <Icon />
                </span>
                <span className="mt-1.5 text-[10px] font-semibold">{label}</span>
                <span className="mt-px w-full truncate text-[8.5px] text-muted">{hint}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <Label>Today</Label>
            <span className="flex items-center gap-0.5 text-[10px] font-medium text-brand">
              See all <LuChevronRight className="text-[11px]" />
            </span>
          </div>
          <ul className="mt-1">
            {logged.map((e) => (
              <Entry key={e.id} e={e} />
            ))}
          </ul>

          <Label className="mb-2 mt-5">This month</Label>
          <div className="overflow-hidden rounded-3xl bg-paper-2">
            <Line label={`Spent in ${MONTH}`} value={formatINR(MONTH_BEFORE + today)} note={`of ${formatINR(BUDGET)}`} />
            {owed > 0 && (
              <>
                <div className="mx-3 h-px bg-line" />
                <Line label="Friends owe you" value={formatINR(owed)} />
              </>
            )}
          </div>

          {changed && (
            <button
              type="button"
              onClick={reset}
              className="mt-3 inline-flex items-center gap-1.5 px-1 text-[11px] font-medium text-muted transition-colors hover:text-ink"
            >
              <LuRotateCcw /> Start over
            </button>
          )}
        </div>

        {/* the box at the bottom, and what it says */}
        <div className="shrink-0 px-3 pt-1">
          {saved && (
            <div role="status" className="animate-in mb-1.5 flex items-center gap-2 rounded-2xl bg-ink py-1.5 pl-3 pr-1.5 text-paper">
              <Mark lively className="h-5" />
              <span className="flex-1 text-[12px] font-medium">{saved.message}</span>
              <button
                type="button"
                onClick={undo}
                className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold transition-colors hover:bg-paper/10"
              >
                <LuUndo2 /> Undo
              </button>
            </div>
          )}
          {notice && (
            <p role="status" className="animate-in mb-1.5 flex gap-2 rounded-2xl bg-paper-2 px-3 py-2 text-[11px] text-muted">
              <LuCircleAlert className="mt-px shrink-0 text-[13px]" />
              {notice}
            </p>
          )}
          <form onSubmit={submit} className="flex items-center gap-1 rounded-[22px] bg-paper-2 p-1 pl-3">
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setNotice(null)
              }}
              disabled={busy}
              placeholder="Type it, like “chai 40”"
              aria-label="Type what you spent"
              enterKeyHint="send"
              autoComplete="off"
              maxLength={120}
              className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-[11.5px] placeholder:text-muted disabled:opacity-60 sm:text-[13px]"
            />
            <button
              type="button"
              onClick={fillExample}
              aria-label="Fill in an example"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px] text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <LuMic />
            </button>
            <button
              type="submit"
              disabled={!text.trim() || busy || !!pending}
              aria-label="Send"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white transition-opacity disabled:opacity-30"
            >
              {busy ? (
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <LuArrowUp className="text-sm" />
              )}
            </button>
          </form>
        </div>

        {/* the tab bar */}
        <nav aria-hidden="true" className="mt-1.5 flex shrink-0 border-t border-line pt-1.5">
          {TABS.map(({ label, Icon }, i) => (
            <span
              key={label}
              className={`flex flex-1 flex-col items-center gap-0.5 text-[9px] ${i === 0 ? 'font-semibold text-brand' : 'text-muted'}`}
            >
              <Icon className="text-[16px]" />
              {label}
            </span>
          ))}
        </nav>
      </PhoneFrame>

      <p className="mt-5 text-center text-sm text-muted">
        <span className="font-medium text-ink">Try it.</span> Type what you spent, the way you’d say it, or tap the mic for an
        example.
      </p>
    </div>
  )
}
