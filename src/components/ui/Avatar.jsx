export default function Avatar({
  src,
  alt,
  name,
  size = 'md'
}) {
  const sizeClass = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  }[size]

  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase()
    : '?'

  return (
    <div className={`${sizeClass} rounded-full flex items-center justify-center font-bold bg-brand-green text-navy-950 overflow-hidden`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        initials
      )}
    </div>
  )
}
