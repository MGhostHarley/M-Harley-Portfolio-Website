import { useEffect, useState } from 'react'
import { CloseIcon } from './icons'

// Per visit: sessionStorage clears when the tab closes, so every new visit
// gets the hint once, but moving between pages doesn't repeat it.
const STORAGE_KEY = 'sky-hint-seen'
const SHOW_AFTER_MS = 1200
const HIDE_AFTER_MS = 10_000

function seen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    // Storage blocked: show it, but only for this page view.
    return false
  }
}

function remember() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // Nothing to do; it simply shows again on the next page.
  }
}

interface SkyHintProps {
  /** The sky panel was opened, so the hint has done its job. */
  panelOpen: boolean
}

/**
 * A one-time bubble under the star button for first-time visitors. Not a
 * dialog: it never takes focus, and it goes away on ×, Escape, opening the
 * panel, or after a few seconds. It shows once per visit.
 */
export default function SkyHint({ panelOpen }: SkyHintProps) {
  const [visible, setVisible] = useState(false)
  const [done, setDone] = useState(seen)

  const dismiss = () => {
    setVisible(false)
    setDone(true)
  }

  useEffect(() => {
    if (done) return
    const show = setTimeout(() => setVisible(true), SHOW_AFTER_MS)
    return () => clearTimeout(show)
  }, [done])

  useEffect(() => {
    if (!visible) return
    const hide = setTimeout(dismiss, HIDE_AFTER_MS)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(hide)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [visible])

  // Opening the panel retires the hint (adjusting state while rendering, so
  // it never flashes back after the panel closes).
  if (panelOpen && !done) {
    setDone(true)
    setVisible(false)
  }
  useEffect(() => {
    if (done) remember()
  }, [done])

  if (done || !visible) return null
  return (
    <div
      role="status"
      className="absolute top-full right-0 z-30 mt-3 flex w-56 items-start gap-2 rounded-xl border border-accent/40 bg-night py-2.5 pr-1.5 pl-3.5 text-sm leading-snug text-snow shadow-lg motion-safe:animate-[hint-in_240ms_ease-out]"
    >
      {/* Arrow pointing up at the star button. */}
      <span
        aria-hidden="true"
        className="absolute -top-1.5 right-4 size-3 rotate-45 border-t border-l border-accent/40 bg-night"
      />
      <p className="pt-0.5">To turn off the background stars, click here.</p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss tip"
        className="-my-1 grid size-8 shrink-0 place-items-center rounded-full text-muted hover:text-snow"
      >
        <CloseIcon className="size-4" />
      </button>
    </div>
  )
}
