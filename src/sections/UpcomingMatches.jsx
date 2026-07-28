import { Calendar, MapPin, Cloud, Trash2 } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { upcomingMatches } from '../data/matches'

export default function UpcomingMatches() {
  const timeUntil = (date) => {
    const now = new Date()
    const diffMs = date - now
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

    if (diffDays > 0) return `${diffDays}d ${diffHours}h`
    return `${diffHours}h`
  }

  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow="My Bookings"
          title="Upcoming Matches"
          subtitle="Your confirmed games"
        />

        <div className="space-y-4">
          {upcomingMatches.map((match, idx) => (
            <GlassCard key={match.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  {match.live && (
                    <div className="inline-flex items-center gap-2 mb-2 px-2.5 py-1 bg-red-500/20 border border-red-500/30 rounded-full">
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-red-300 text-xs font-semibold">LIVE</span>
                    </div>
                  )}

                  <h3 className="font-bold text-lg mb-3">{match.title}</h3>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Calendar size={16} />
                      <span>{match.date.toLocaleDateString()} at {match.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-secondary">
                      <MapPin size={16} />
                      <span>{match.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Cloud size={16} />
                      <span>{match.weather}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-brand-green font-semibold">{match.spotsLeft} spots left</span>
                    <span className="text-text-secondary text-sm">{match.surface}</span>
                    <span className="text-text-secondary text-sm">
                      {timeUntil(match.date)} away
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button variant="secondary" size="sm">Directions</Button>
                  <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-400">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </Section>
  )
}
