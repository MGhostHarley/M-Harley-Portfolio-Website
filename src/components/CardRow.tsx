import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ArrowRightIcon } from './icons'

/** Cards per view by breakpoint. */
const perViewStyles = {
  one: '[--per:1]',
  three: '[--per:1] md:[--per:2] lg:[--per:3]',
  four: '[--per:1] md:[--per:2] lg:[--per:4]',
}

interface CardRowProps {
  /** Names the list, e.g. "Case studies". */
  label: string
  /** One item, for the arrow labels, e.g. "case study". */
  itemName: string
  perView?: keyof typeof perViewStyles
  /**
   * "counter" shows "1–3 / 7" under the row. "dots" shows one dot per item,
   * lit for the one in view, with the arrows, above the row.
   */
  indicator?: 'counter' | 'dots'
  /** Per-item names for the dots, e.g. each case study's title. */
  itemLabels?: string[]
  /** With dots: shown between the dots and the arrows (e.g. a short prompt). */
  controlsExtra?: ReactNode
  /** Called with the first item in view whenever it changes. */
  onChange?: (index: number) => void
  className?: string
  children: ReactNode
}

const arrowStyles =
  'grid size-11 shrink-0 place-items-center rounded-full border border-line text-snow transition-colors hover:border-accent hover:text-accent disabled:border-line disabled:text-faint'

/**
 * Cards in one snapping row, so a long set fits one screen. Arrows and a
 * counter (or dots) appear only when some cards are out of view.
 */
export default function CardRow({
  label,
  itemName,
  perView = 'three',
  indicator = 'counter',
  itemLabels,
  onChange,
  controlsExtra,
  className = '',
  children,
}: CardRowProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const total = Children.count(children)
  const [view, setView] = useState({ first: 0, shown: total })
  const onChangeRef = useRef(onChange)
  useEffect(() => {
    onChangeRef.current = onChange
  })

  /** Width of one card plus the gap after it. */
  const step = useCallback(() => {
    const list = listRef.current
    const card = list?.firstElementChild as HTMLElement | null | undefined
    if (!list || !card) return 0
    return card.offsetWidth + parseFloat(getComputedStyle(list).columnGap)
  }, [])

  const measure = useCallback(() => {
    const list = listRef.current
    const width = step()
    if (!list || !width) return
    const shown = Math.max(
      1,
      parseInt(getComputedStyle(list).getPropertyValue('--per')) || 1,
    )
    const first = Math.max(
      0,
      Math.min(total - shown, Math.round(list.scrollLeft / width)),
    )
    setView((current) =>
      current.first === first && current.shown === shown
        ? current
        : { first, shown },
    )
  }, [step, total])

  // Report changes after the first render, not the starting position.
  const reported = useRef(view.first)
  useEffect(() => {
    if (view.first === reported.current) return
    reported.current = view.first
    onChangeRef.current?.(view.first)
  }, [view.first])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    measure()
    list.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      list.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  // With dots (one tall slide at a time), the row takes the height of the
  // slide in view, so a short study isn't padded out to the tallest one.
  const [rowHeight, setRowHeight] = useState<number>()
  useEffect(() => {
    if (indicator !== 'dots' || typeof ResizeObserver === 'undefined') return
    const item = listRef.current?.children[view.first] as
      HTMLElement | undefined
    if (!item) return
    const observer = new ResizeObserver(() => setRowHeight(item.offsetHeight))
    observer.observe(item)
    return () => observer.disconnect()
  }, [indicator, view.first])

  // Scroll behavior comes from CSS, so reduced motion jumps instead of gliding.
  const go = (index: number) => {
    listRef.current?.scrollTo({ left: index * step() })
    // From the controls under a tall slide, bring the next one's top into view.
    const root = rootRef.current
    if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView()
  }

  const { first, shown } = view
  const overflowing = total > shown
  const last = Math.min(total, first + shown)
  const positions = total - shown + 1

  const arrows = (
    <>
      <button
        type="button"
        className={arrowStyles}
        aria-label={`Previous ${itemName}`}
        disabled={first === 0}
        onClick={() => go(first - 1)}
      >
        <ArrowRightIcon className="size-5 rotate-180" />
      </button>
      <button
        type="button"
        className={arrowStyles}
        aria-label={`Next ${itemName}`}
        disabled={last >= total}
        onClick={() => go(first + 1)}
      >
        <ArrowRightIcon className="size-5" />
      </button>
    </>
  )

  const dots = (
    <div className="flex items-center justify-between gap-3">
      {arrows}
      {controlsExtra && (
        <div className="-order-1 mr-auto min-w-0">{controlsExtra}</div>
      )}
      <ol
        className={`-order-2 flex ${controlsExtra ? '' : 'mr-auto'}`}
        aria-label={`${label}: pick one`}
      >
        {Array.from({ length: positions }, (_, index) => {
          const active = index === first
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => go(index)}
                aria-label={
                  itemLabels?.[index] ?? `${itemName} ${index + 1} of ${total}`
                }
                aria-current={active ? 'true' : undefined}
                className="grid size-11 place-items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${active ? 'w-7 bg-accent' : 'w-2 bg-faint hover:bg-muted'}`}
                />
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )

  return (
    <div ref={rootRef} className={`scroll-mt-4 ${className}`}>
      {overflowing && indicator === 'dots' && (
        <div className="mb-[clamp(1rem,3vh,1.75rem)]">{dots}</div>
      )}
      <ul
        ref={listRef}
        aria-label={label}
        // A scrollable region must be focusable so keyboard users can scroll
        // it (WCAG 2.1.1); not every row has a link or button inside.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={overflowing ? 0 : undefined}
        className={`card-row [--gap:1rem] motion-safe:scroll-smooth md:[--gap:1.25rem] ${perViewStyles[perView]} ${indicator === 'dots' ? 'items-start' : ''}`}
        style={
          rowHeight === undefined
            ? undefined
            : // The row's own padding is 0.5rem top and bottom.
              { height: `calc(${rowHeight}px + 1rem)`, overflowY: 'hidden' }
        }
      >
        {Children.map(children, (child) => (
          <li className="flex">{child}</li>
        ))}
      </ul>
      {overflowing && indicator === 'counter' && (
        <div className="mt-[clamp(0.75rem,2vh,1.25rem)] flex items-center justify-end gap-3">
          <p
            className="mr-auto font-mono text-sm text-muted"
            aria-live="polite"
          >
            <span className="sr-only">{label}: showing </span>
            {shown === 1 ? first + 1 : `${first + 1}–${last}`}
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {total}
          </p>
          {arrows}
        </div>
      )}
    </div>
  )
}
