import clsx from 'clsx'

const statusStyles = {
  confirmed: 'bg-emerald-900/30 text-emerald-300 border-emerald-500/30',
  filling: 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30',
  full: 'bg-red-900/30 text-red-300 border-red-500/30',
  featured: 'bg-blue-900/30 text-blue-300 border-blue-500/30'
}

const dotColors = {
  confirmed: 'bg-emerald-500',
  filling: 'bg-yellow-500',
  full: 'bg-red-500',
  featured: 'bg-blue-500'
}

export default function StatusPill({ status = 'confirmed', label }) {
  return (
    <div className={clsx(
      'inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium',
      statusStyles[status]
    )}>
      <span className={clsx('status-dot', dotColors[status])} />
      <span>{label}</span>
    </div>
  )
}
