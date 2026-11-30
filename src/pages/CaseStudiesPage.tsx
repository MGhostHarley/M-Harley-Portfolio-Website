import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import CaseStudy from '../components/CaseStudy'
import { ContactButton } from '../components/ContactDialog'
import { caseStudies } from '../data/caseStudies'
import { profile } from '../data/profile'
import CardRow from '../components/CardRow'

const studyIds = caseStudies.map((study) => study.id)

export default function CaseStudiesPage() {
  return (
    <Layout currentPage="/case-studies/">
      <PageHeader title="How I build production systems">
        <strong className="font-medium text-snow">{profile.name}</strong>,{' '}
        {profile.title.toLowerCase()}. Three systems I built, how I approached
        them, and what changed as a result.
      </PageHeader>

      <div className="page pt-[clamp(1.5rem,5vh,3.5rem)] pb-14">
        {/* One study at a time, at every size; the dots show where you are. */}
        <CardRow
          label="Case studies"
          itemName="case study"
          perView="one"
          indicator="dots"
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
        <section
          aria-labelledby="case-studies-contact"
          className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-7"
        >
          <div>
            <h2
              id="case-studies-contact"
              className="text-2xl font-bold tracking-tight"
            >
              Want to go deeper on any of these?
            </h2>
            <p className="mt-1 text-muted">
              I'm happy to walk through the trade-offs in more detail.
            </p>
          </div>
          <ContactButton />
        </section>
      </div>
    </Layout>
  )
}
