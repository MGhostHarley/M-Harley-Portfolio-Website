import { useId, useRef, useState, type KeyboardEvent } from 'react'
import type { CaseStudy as CaseStudyData, DiagramNode } from '../data/types'
import TechChip from './TechChip'
import { companyLogos } from '../data/impact'
import { panelStyles } from './styles'
import { ArrowRightIcon } from './icons'

const nodeStyles: Record<NonNullable<DiagramNode['kind']> | 'default', string> =
  {
    default: 'border-accent/40 bg-accent/5',
    ai: 'border-coral/60 bg-coral/10',
    store: 'border-dashed border-accent/40 bg-accent/5',
  }

/** Read top to bottom: each step follows from the one before. */
const steps = [
  { key: 'problem', label: 'Problem' },
  { key: 'approach', label: 'Approach' },
  { key: 'outcome', label: 'Outcome' },
] as const

/**
 * Each row reads left to right. Wider screens show boxes with details;
 * phones show compact pills that wrap, so the diagram stays a few lines tall.
 */
function Diagram({ rows }: { rows: CaseStudyData['diagram'] }) {
  // Phones fold the diagram away behind a toggle; wider screens always show it.
  const [open, setOpen] = useState(false)
  const rowsId = useId()
  return (
    <figure
      // Grows to match the panel beside it; the rows stay centered in it.
      className={`${panelStyles} p-[clamp(0.75rem,2vh,1.25rem)] max-md:p-3.5 md:flex md:flex-1 md:flex-col`}
    >
      <figcaption className="flex items-center justify-between gap-3 text-sm font-semibold text-muted md:mb-[clamp(0.5rem,1.5vh,0.9rem)]">
        Architecture, simplified
        <button
          type="button"
          aria-expanded={open}
          aria-controls={rowsId}
          onClick={() => setOpen(!open)}
          className="-my-2 inline-flex min-h-9 items-center font-normal text-accent md:hidden"
        >
          {open ? 'Hide' : 'Show'}
        </button>
      </figcaption>
      <div
        id={rowsId}
        className={`grid gap-[clamp(0.5rem,1.5vh,0.9rem)] max-md:mt-2.5 md:flex-1 md:content-center ${open ? '' : 'max-md:hidden'}`}
      >
        {rows.map(({ label, nodes }) => (
          <div key={label ?? nodes[0].title}>
            {label && (
              <p className="mb-1.5 font-mono text-xs text-faint">{label}</p>
            )}
            <ol className="flex flex-wrap items-center gap-y-1.5 md:flex-nowrap">
              {nodes.map(({ title, detail, kind }, index) => (
                <li key={title} className="flex items-center md:flex-1">
                  {index > 0 && (
                    <ArrowRightIcon className="mx-1 size-3.5 shrink-0 text-faint" />
                  )}
                  <div
                    className={`rounded-lg border px-2.5 py-1 text-center max-md:text-xs md:w-full md:px-2 md:py-[clamp(0.35rem,1.2vh,0.6rem)] ${nodeStyles[kind ?? 'default']}`}
                  >
                    <b className="block text-[0.85rem] leading-tight font-semibold max-md:text-xs">
                      {title}
                    </b>
                    <span className="mt-0.5 block font-mono text-[0.7rem] text-muted max-md:hidden compact:hidden">
                      {detail}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </figure>
  )
}

/**
 * Problem, Approach and Outcome. Wider screens show all three stacked; phones
 * show one at a time behind tabs, so a study fits one screen.
 */
function Steps(study: CaseStudyData) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  const onKeyDown = (event: KeyboardEvent) => {
    const last = steps.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Case study steps"
        className="mb-3 flex gap-1 md:hidden"
      >
        {steps.map(({ key, label }, index) => (
          <button
            key={key}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={`${baseId}-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${baseId}-panel-${key}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
            className="min-h-9 rounded-full border border-transparent px-3 text-sm text-muted hover:text-snow aria-selected:border-accent/40 aria-selected:bg-accent/10 aria-selected:text-accent"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-[clamp(0.6rem,2vh,1.25rem)]">
        {steps.map(({ key, label }, index) => (
          <div
            key={key}
            id={`${baseId}-panel-${key}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${key}`}
            className={index === active ? '' : 'max-md:hidden'}
          >
            {/* Wider screens run the label into the paragraph to save a line. */}
            <h3 className="font-semibold text-snow max-md:sr-only md:mr-1.5 md:inline">
              {label}
            </h3>
            <p className="max-w-[40em] text-[length:clamp(0.95rem,min(1.2vw,2.1vh),1.05rem)] leading-relaxed text-body md:inline compact:leading-normal">
              {study[key]}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CaseStudy(study: CaseStudyData) {
  const {
    id,
    sector,
    title,
    company,
    detail,
    period,
    result,
    diagram,
    keyDecision,
    stack,
  } = study
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="w-full min-w-0 scroll-mt-30"
    >
      {/* Full width: what it was, for whom, and what changed. */}
      <header className="mb-[clamp(0.9rem,3vh,1.75rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="min-w-0">
          <h2
            id={`${id}-title`}
            className="text-[length:clamp(1.4rem,min(2.6vw,4.2vh),2.2rem)] leading-tight font-bold tracking-tight"
          >
            {title}
          </h2>
          <p className="mt-2 flex items-center gap-2.5 text-sm text-muted">
            <img
              src={companyLogos[company]}
              alt=""
              width="96"
              height="96"
              className="size-6 rounded-md"
            />
            <span>
              <span className="font-semibold text-snow">{company}</span>
              {/* Phones: the company alone. */}
              <span className="max-md:hidden">
                {' · '}
                {[sector, detail, period].filter(Boolean).join(' · ')}
              </span>
            </span>
          </p>
        </div>
        {/* Phones: value and label on one line. */}
        <p className="max-md:flex max-md:flex-wrap max-md:items-baseline max-md:gap-x-2 md:text-right">
          <span className="block text-[length:clamp(1.5rem,min(2.4vw,4vh),2rem)] leading-tight font-bold tracking-tight text-gold">
            {result.value}
          </span>
          <span className="text-sm text-muted">{result.label}</span>
        </p>
      </header>

      {/* The story and stack on the left; how it was built on the right. Phones
          drop the stack (and, when short, the key decision) to fit one screen. */}
      <div className="grid gap-x-10 gap-y-[clamp(0.9rem,2.5vh,1.5rem)] md:grid-cols-2">
        {/* Wider screens: a panel matching the diagram's, chips on its floor. */}
        <div className="flex flex-col gap-[clamp(0.75rem,2.2vh,1.25rem)] md:rounded-2xl md:border md:border-line md:bg-surface md:p-[clamp(0.75rem,2vh,1.25rem)]">
          <Steps {...study} />
          <ul
            className="mt-auto flex flex-wrap gap-1.5 max-md:hidden"
            aria-label="Technologies"
          >
            {stack.map((technology) => (
              <li key={technology}>
                <TechChip name={technology} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-[clamp(0.6rem,2vh,1rem)]">
          <Diagram rows={diagram} />
          <div className="rounded-2xl border border-gold/40 bg-gold/5 px-4 py-[clamp(0.6rem,1.8vh,1rem)] max-md:short:hidden">
            <h3 className="text-[0.95rem] font-semibold text-pretty text-snow">
              <span className="text-gold">Key decision:</span>{' '}
              {keyDecision.title}
            </h3>
            {/* The reasoning needs room: phones and laptop-height screens keep
                just the headline rather than a clipped paragraph. */}
            <p className="mt-1 text-sm text-body max-md:hidden compact:hidden">
              {keyDecision.detail}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
