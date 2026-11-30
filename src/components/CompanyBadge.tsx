import { companyLogos } from '../data/impact'

/** A company's logo tile and name. */
export default function CompanyBadge({
  company,
  className = '',
}: {
  company: string
  className?: string
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={companyLogos[company]}
        alt=""
        width="96"
        height="96"
        className="size-6 rounded-md"
      />
      <span className="font-semibold text-snow">{company}</span>
    </span>
  )
}
