import Section from './Section'
import CardRow from './CardRow'
import Skills from './Skills'
// import AiInProduction from './AiInProduction'
import { experiences } from '../data/experience'
import { resumeUrl } from '../data/profile'
import { panelStyles, textLinkStyles } from './styles'

/** One screen: every role, newest first, then the tools behind them. */
export default function Experience() {
  return (
    <Section
      id="experience"
      title="Ten years in production"
      aside={
        // Phones keep the resume in the nav menu instead.
        <span className="max-md:hidden">
          Full details in my{' '}
          <a className={textLinkStyles} href={resumeUrl} download>
            resume
          </a>
          .
        </span>
      }
    >
      <CardRow label="Roles, newest first" itemName="role">
        {experiences.map(
          ({ id, company, logo, title, date, summary }, index) => (
            <article
              key={id}
              aria-labelledby={`${id}-role`}
              className={`${panelStyles} flex w-full flex-col p-[clamp(1.25rem,3vh,1.75rem)]`}
            >
              <p
                className={`font-mono text-sm ${index === 0 ? 'text-live' : 'text-muted'}`}
              >
                {date}
              </p>
              <div className="mt-[clamp(0.75rem,2.5vh,1.25rem)] flex items-start gap-3">
                {/* Decorative: the company name sits right beside it. */}
                <img
                  src={logo}
                  alt=""
                  width="96"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  className="mt-0.5 size-8 shrink-0 rounded-md border border-line"
                />
                <div>
                  <h3 id={`${id}-role`} className="text-lg font-semibold">
                    {company}
                  </h3>
                  <p className="text-muted">{title}</p>
                </div>
              </div>
              <p className="mt-[clamp(0.75rem,2.5vh,1.25rem)] border-t border-line pt-[clamp(0.75rem,2.5vh,1.25rem)] text-body max-md:hidden">
                {summary}
              </p>
            </article>
          ),
        )}
      </CardRow>
      {/* Hidden while the AI work is reworked. */}
      {/* <AiInProduction /> */}
      <Skills />
    </Section>
  )
}
