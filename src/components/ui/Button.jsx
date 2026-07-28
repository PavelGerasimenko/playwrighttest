import clsx from 'clsx'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 font-body flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-brand-green text-navy-950 hover:bg-brand-green-dim shadow-glow-green',
    secondary: 'bg-navy-800/50 text-white border border-white/20 hover:border-brand-green/50 hover:bg-navy-800/80',
    ghost: 'text-white hover:text-brand-green hover:bg-navy-800/30',
    outline: 'border border-brand-green text-brand-green hover:bg-brand-green/10'
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  }

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
