import Section from './Section'
import CompanyBadge from './CompanyBadge'
import CardRow from './CardRow'
import { caseStudies } from '../data/caseStudies'
import { aiHighlights, scaleHighlights } from '../data/impact'
import { panelStyles, textLinkStyles } from './styles'

const aiCaseStudies = new Set(aiHighlights.map((item) => item.caseStudyId))

/** The headline results, each leading into the case study behind it. */
export default function SelectedWork() {
  return (
    <Section
      id="work"
      title="Problems I've solved"
      aside={
        <a
          className={`inline-flex min-h-11 items-center gap-1 ${textLinkStyles}`}
          href="/case-studies/"
        >
          Read all case studies <span aria-hidden="true">→</span>
        </a>
      }
    >
      {/* One snapping row: every card the same size, so the set fits one
          screen. The full story (key decision, stack) is on the case study. */}
      <CardRow label="Case studies" itemName="case study">
        {caseStudies.map(({ id, company, title, result, problem }) => (
          // Named by its result and title, not the whole card's text.
          <a
            key={id}
            href={`/case-studies/#${id}`}
            aria-labelledby={`${id}-card-result ${id}-card-title`}
            className={`${panelStyles} group flex w-full flex-col p-[clamp(1.25rem,3vh,1.75rem)] transition-colors hover:border-accent/50`}
          >
            <div className="flex items-center justify-between gap-3">
              <CompanyBadge company={company} />
              {aiCaseStudies.has(id) && (
                <span className="rounded-full border border-coral/40 px-2.5 py-0.5 text-xs font-semibold text-coral">
                  AI
                </span>
              )}
            </div>
            <p
              className="mt-[clamp(1rem,3vh,1.5rem)] text-[length:clamp(2rem,min(3.4vw,5.5vh),2.75rem)] leading-none font-semibold tracking-tight text-gold"
              id={`${id}-card-result`}
            >
              {result.value}
            </p>
            <p className="mt-2 text-sm text-muted">{result.label}</p>
            <h3
              className="mt-[clamp(1rem,3vh,1.5rem)] border-t border-line pt-[clamp(0.75rem,2.5vh,1.25rem)] text-[length:clamp(1.1rem,min(1.6vw,2.8vh),1.3rem)] leading-snug font-semibold"
              id={`${id}-card-title`}
            >
              {title}
            </h3>
            {/* Secondary: dropped on phones and short screens so the row fits one screen. */}
            <p className="mt-2 text-body max-md:hidden short:hidden">
              {problem}
            </p>
            <span className="mt-auto pt-[clamp(1rem,3vh,1.5rem)] text-sm text-accent group-hover:underline">
              Read the case study <span aria-hidden="true">→</span>
            </span>
          </a>
        ))}
      </CardRow>

      {/* Phones: two compact columns. Badges only where the row has room. */}
      <div className="mt-[clamp(1rem,3vh,1.5rem)] grid grid-cols-2 gap-x-4 gap-y-1 rounded-2xl border border-line px-5 py-[clamp(0.75rem,2vh,1.25rem)] md:flex md:flex-wrap md:items-center md:gap-x-10 md:gap-y-2 md:px-7 max-md:short:hidden">
        <span className="col-span-2 text-sm font-semibold text-muted">
          More results at scale
        </span>
        {scaleHighlights.map(({ value, label, company }) => (
          <p
            key={label}
            className="flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-x-3 md:gap-y-1"
          >
            <span className="text-xl font-semibold tracking-tight text-gold md:text-2xl">
              {value}
            </span>
            <span className="text-sm leading-snug text-muted md:text-base">
              {label}
            </span>
            <CompanyBadge company={company} className="max-lg:hidden" />
          </p>
        ))}
      </div>
    </Section>
  )
}
