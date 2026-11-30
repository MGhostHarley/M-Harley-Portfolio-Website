import Section from './Section'
import { profile } from '../data/profile'
import { featuredFaqs } from '../data/faqs'
import { PlusIcon } from './icons'
import { panelStyles, textLinkStyles } from './styles'

// The first sentence, then everything after it.
const leadEnd = profile.summary.indexOf('. ') + 1
const summaryLead = profile.summary.slice(0, leadEnd)
const summaryRest = profile.summary.slice(leadEnd + 1)

/** Who I am, with the questions people ask most and a way into the rest. */
export default function About() {
  return (
    <Section id="about" title={`Hi, I'm ${profile.preferredName}.`}>
      <div className="grid items-start gap-x-14 gap-y-[clamp(1.25rem,3.5vh,2.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="max-w-[36em] text-[length:clamp(1rem,min(1.4vw,2.4vh),1.2rem)] text-body">
          <p>
            {summaryLead}
            {/* Short phones keep only the first sentence. */}
            <span className="max-md:short:hidden"> {summaryRest}</span>
          </p>
          {/* Secondary on phones, where the screen can't hold it too. */}
          <p className="mt-[clamp(0.75rem,2.5vh,1.5rem)] max-md:hidden short:hidden">
            {profile.approach}
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted">
            Questions I get asked
          </h3>
          <div
            className={`${panelStyles} divide-y divide-line overflow-hidden`}
          >
            {featuredFaqs.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-[clamp(0.6rem,1.8vh,1rem)] font-medium transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform group-open:rotate-45"
                  >
                    <PlusIcon />
                  </span>
                </summary>
                <p className="px-5 pb-4 text-body">{answer}</p>
              </details>
            ))}
          </div>
          <a
            className={`mt-2 inline-flex min-h-11 items-center gap-1 ${textLinkStyles}`}
            href="/faq/"
          >
            See all questions <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </Section>
  )
}
