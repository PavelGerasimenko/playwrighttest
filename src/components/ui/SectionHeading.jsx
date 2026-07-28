export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  cta
}) {
  return (
    <div className="mb-12">
      {eyebrow && <p className="text-brand-green text-sm font-semibold uppercase tracking-wider mb-3">{eyebrow}</p>}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-section font-bold mb-2">{title}</h2>
          {subtitle && <p className="text-text-secondary text-lg">{subtitle}</p>}
        </div>
        {cta && <div className="flex-shrink-0">{cta}</div>}
      </div>
    </div>
  )
}
