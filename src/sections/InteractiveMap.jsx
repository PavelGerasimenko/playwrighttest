import { useState } from 'react'
import { MapPin } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import SectionHeading from '../components/ui/SectionHeading'

const mapMarkers = [
  { id: 1, x: 35, y: 35, name: 'Downtown Complex', games: 12 },
  { id: 2, x: 65, y: 45, name: 'Central Park', games: 8 },
  { id: 3, x: 25, y: 65, name: 'Riverside Park', games: 5 },
  { id: 4, x: 75, y: 25, name: 'Elite Academy', games: 15 },
  { id: 5, x: 55, y: 75, name: 'Venice Beach', games: 10 }
]

export default function InteractiveMap() {
  const [hoveredPin, setHoveredPin] = useState(null)

  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow="Nearby"
          title="Find Fields & Games Around You"
          subtitle="Interactive map showing available venues and matches in your area"
        />

        <div className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/20 via-navy-800 to-purple-900/20 border border-white/10">
          {/* Topographic background effect */}
          <div className="absolute inset-0">
            <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <radialGradient id="mapGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#34c759" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#34c759" stopOpacity="0" />
                </radialGradient>
              </defs>
              {[0, 30, 60].map((offset) => (
                <circle key={offset} cx="50" cy="50" r={50 - offset} fill="none" stroke="#34c759" strokeWidth="0.5" opacity={0.2} />
              ))}
              <circle cx="50" cy="50" r="30" fill="url(#mapGradient)" />
            </svg>
          </div>

          {/* Markers */}
          {mapMarkers.map((marker) => (
            <div
              key={marker.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              onMouseEnter={() => setHoveredPin(marker.id)}
              onMouseLeave={() => setHoveredPin(null)}
            >
              {/* Pin */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                hoveredPin === marker.id
                  ? 'bg-brand-green shadow-glow-green scale-125'
                  : 'bg-brand-green/60 hover:bg-brand-green/80'
              }`}>
                <MapPin size={20} className="text-navy-950" />
              </div>

              {/* Tooltip */}
              {hoveredPin === marker.id && (
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap pointer-events-none">
                  <GlassCard className="px-4 py-3">
                    <p className="font-semibold">{marker.name}</p>
                    <p className="text-brand-green text-sm">{marker.games} games</p>
                  </GlassCard>
                </div>
              )}
            </div>
          ))}

          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full" />

          {/* Legend */}
          <div className="absolute bottom-4 left-4 glass-card p-3">
            <div className="text-xs space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-green" />
                <span>Soccer Fields</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span>Upcoming Games</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
