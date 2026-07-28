import clsx from 'clsx'

export default function Section({
  children,
  tone = 'dark',
  className
}) {
  return (
    <section className={clsx(
      'py-20 md:py-32',
      tone === 'light' && 'bg-navy-800/40',
      className
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}
