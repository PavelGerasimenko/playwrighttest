import { useState, useMemo } from 'react'
import { Heart, Users, MapPin, Calendar, Zap } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import StatusPill from '../components/ui/StatusPill'
import SectionHeading from '../components/ui/SectionHeading'
import { events } from '../data/events'

export default function FeaturedEvents({ searchFilters, categoryFilter }) {
  const [favorites, setFavorites] = useState(new Set())
  const [joined, setJoined] = useState(new Set())

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (categoryFilter && event.type !== categoryFilter) return false
      if (searchFilters?.skillLevel && event.skill.toLowerCase() !== searchFilters.skillLevel.toLowerCase()) return false
      return true
    })
  }, [searchFilters, categoryFilter])

  const toggleFavorite = (eventId) => {
    setFavorites(new Set(
      favorites.has(eventId) ? [...favorites].filter(id => id !== eventId) : [...favorites, eventId]
    ))
  }

  const toggleJoined = (eventId) => {
    setJoined(new Set(
      joined.has(eventId) ? [...joined].filter(id => id !== eventId) : [...joined, eventId]
    ))
  }

  const getStatusPill = (event) => {
    const statusMap = {
      confirmed: { status: 'confirmed', label: 'Open' },
      filling: { status: 'filling', label: 'Filling Fast' },
      full: { status: 'full', label: 'Full' },
      featured: { status: 'featured', label: 'Featured' }
    }
    return statusMap[event.status]
  }

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Featured Events"
          title="Find Your Next Match"
          subtitle="Discover games happening near you"
        />

        {filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-secondary text-lg">No events match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => {
              const statusPill = getStatusPill(event)
              const isFavorited = favorites.has(event.id)
              const hasJoined = joined.has(event.id)
              const spotStatus = event.spots <= 0 ? 'full' : event.spots <= 3 ? 'filling' : 'confirmed'

              return (
                <GlassCard key={event.id} className="overflow-hidden flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent" />

                    <button
                      onClick={() => toggleFavorite(event.id)}
                      className="absolute top-3 right-3 p-2 bg-navy-800/50 hover:bg-navy-800/80 rounded-lg transition-colors"
                    >
                      <Heart
                        size={20}
                        className={isFavorited ? 'fill-red-500 text-red-500' : 'text-white'}
                      />
                    </button>

                    <div className="absolute bottom-3 left-3">
                      <StatusPill {...statusPill} />
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div>
                      <h3 className="font-bold text-lg mb-1 line-clamp-2">{event.title}</h3>
                      <p className="text-text-secondary text-sm flex items-center gap-1">
                        <MapPin size={14} />
                        {event.city}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Calendar size={14} />
                        <span>{event.date.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Zap size={14} />
                        <span>{event.skill}</span>
                      </div>
                      <div className="flex items-center gap-2 text-text-secondary">
                        <Users size={14} />
                        <span>{event.spots}/{event.capacity} spots</span>
                      </div>
                      <div className="text-text-secondary">
                        ${event.price}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm">{event.rating}</span>
                      </div>
                      <span className="text-text-secondary text-xs">{event.distance}</span>
                    </div>

                    <Button
                      onClick={() => toggleJoined(event.id)}
                      variant={hasJoined ? 'secondary' : 'primary'}
                      size="sm"
                      className="w-full mt-auto"
                    >
                      {hasJoined ? 'Joined' : 'Join'}
                    </Button>
                  </div>
                </GlassCard>
              )
            })}
          </div>
        )}
      </Container>
    </Section>
  )
}
