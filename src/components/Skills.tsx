import { useId, useRef, useState, type KeyboardEvent } from 'react'
import TechChip from './TechChip'
import { skillGroups } from '../data/skills'
import { panelStyles } from './styles'

/**
 * The tools behind the roles, one area at a time so the whole Experience
 * screen fits. Every panel stays in the HTML (inactive ones are only hidden),
 * so search engines still see the full skill list.
 */
/** On short screens, chips past this wait behind "+N more". */
const SHORT_SCREEN_SKILLS = 5

export default function Skills() {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const tabId = (index: number) => `${baseId}-tab-${index}`
  const panelId = (index: number) => `${baseId}-panel-${index}`

  // Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent) => {
    const last = skillGroups.length - 1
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
    <section
      aria-labelledby={`${baseId}-heading`}
      className={`${panelStyles} mt-[clamp(1rem,3vh,2rem)] p-[clamp(0.9rem,2.5vh,1.5rem)]`}
    >
      <div className="mb-[clamp(0.6rem,2vh,1rem)] flex flex-wrap items-center gap-x-5 gap-y-2">
        <h3 id={`${baseId}-heading`} className="font-semibold text-snow">
          What I work with
        </h3>
        <div
          role="tablist"
          aria-label="Skill areas"
          // Phones: all four tabs spread across one row, no scrolling.
          className="flex gap-1 max-md:w-full max-md:justify-between md:flex-wrap"
        >
          {skillGroups.map(({ name, shortName }, index) => {
            const selected = index === active
            return (
              <button
                key={name}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                id={tabId(index)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId(index)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
                className="min-h-9 rounded-full border border-transparent px-2 text-sm whitespace-nowrap text-muted transition-colors hover:text-snow aria-selected:border-accent/40 aria-selected:bg-accent/10 aria-selected:text-accent max-md:text-[0.8125rem] md:px-3"
              >
                {shortName ? (
                  <>
                    <span className="md:hidden" aria-hidden="true">
                      {shortName}
                    </span>
                    <span className="max-md:sr-only">{name}</span>
                  </>
                ) : (
                  name
                )}
              </button>
            )
          })}
        </div>
      </div>
      {skillGroups.map(({ name, skills }, index) => {
        // Hiding a single chip behind a button costs more than showing it.
        const capped = skills.length > SHORT_SCREEN_SKILLS + 1 && !expanded
        return (
          <div
            key={name}
            id={panelId(index)}
            role="tabpanel"
            aria-labelledby={tabId(index)}
            hidden={index !== active}
          >
            <ul className="flex flex-wrap gap-1.5">
              {skills.map(({ name: skill, icon }, chip) => (
                <li
                  key={skill}
                  className={
                    capped && chip >= SHORT_SCREEN_SKILLS ? 'short:hidden' : ''
                  }
                >
                  <TechChip name={skill} icon={icon} tone="neutral" />
                </li>
              ))}
              {/* Short screens only: the rest wait behind this, still in the HTML. */}
              {capped && (
                <li className="hidden short:block">
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="inline-flex min-h-8 items-center rounded-full border border-line px-3 text-sm text-accent hover:border-accent"
                  >
                    +{skills.length - SHORT_SCREEN_SKILLS} more
                  </button>
                </li>
              )}
            </ul>
          </div>
        )
      })}
    </section>
  )
}
