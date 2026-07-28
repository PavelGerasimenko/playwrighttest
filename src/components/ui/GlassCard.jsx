import clsx from 'clsx'

export default function GlassCard({
  children,
  className,
  interactive = true,
  ...props
}) {
  return (
    <div
      className={clsx(
        'glass-card rounded-2xl p-4',
        interactive && 'hover:shadow-xl hover:shadow-brand-green/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
