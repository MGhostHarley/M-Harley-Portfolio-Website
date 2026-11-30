import Layout from '../components/Layout'
import CaseStudy from '../components/CaseStudy'
import CardRow from '../components/CardRow'
import { ContactButton } from '../components/ContactDialog'
import { caseStudies } from '../data/caseStudies'

const studyIds = caseStudies.map((study) => study.id)

function DeeperPrompt({ className = '' }: { className?: string }) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 text-muted ${className}`}
    >
      Want to go deeper on any of these?
      <ContactButton
        variant="text"
        label={
          <>
            Get in touch <span aria-hidden="true">→</span>
          </>
        }
      />
    </p>
  )
}

/** One study per screen: a short header, the dots, then the study. */
export default function CaseStudiesPage() {
  return (
    <Layout currentPage="/case-studies/">
      {/* Exactly one screen below the nav; the footer waits below it. */}
      <div className="page screen-fill [--fill-pad:clamp(1rem,3vh,3rem)]">
        <header className="mb-[clamp(0.75rem,2.5vh,1.5rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-1">
          <div>
            <h1 className="font-serif text-[length:clamp(1.75rem,min(3.6vw,5.5vh),2.75rem)] leading-[1.1] font-bold">
              How I build production systems
            </h1>
            <p className="mt-1 text-muted max-md:hidden">
              Three systems I built, how I approached them, and what changed as
              a result.
            </p>
          </div>
        </header>

        <CardRow
          label="Case studies"
          itemName="case study"
          perView="one"
          indicator="dots"
          controlsExtra={
            <DeeperPrompt className="justify-center text-sm max-md:hidden" />
          }
          itemLabels={caseStudies.map(({ title }) => title)}
          onChange={(index) =>
            // Keep the URL on the study in view, so it can be shared.
            window.history.replaceState(null, '', `#${studyIds[index]}`)
          }
        >
          {caseStudies.map((study) => (
            <CaseStudy key={study.id} {...study} />
          ))}
        </CardRow>
        <DeeperPrompt className="mt-3 text-sm md:hidden short:hidden" />
      </div>
    </Layout>
  )
}
