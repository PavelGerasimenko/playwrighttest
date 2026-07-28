import { useEffect, useState } from 'react'
import useInView from '../../hooks/useInView'

export default function CountUp({ end, duration = 2000, label, suffix = '' }) {
  const { ref, isInView } = useInView()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(end * progress))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-brand-green mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="text-text-secondary">{label}</p>
    </div>
  )
}
