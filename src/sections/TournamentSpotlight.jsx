import { Trophy, Users, Calendar, DollarSign } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'

export default function TournamentSpotlight() {
  const tournament = {
    name: 'National Soccer Championship 2026',
    image: 'https://images.unsplash.com/photo-1552671405-8c89c7dc7a4d?w=1200&h=600&fit=crop',
    prizePool: '$50,000',
    teams: 64,
    participants: 1280,
    startDate: new Date(2026, 8, 15),
    registrationDeadline: new Date(2026, 8, 5),
    sponsors: ['Nike', 'Adidas', 'Gatorade'],
    description: 'The premier soccer championship bringing together the best teams from across the nation. Compete for the title and a $50,000 prize pool.'
  }

  const daysUntil = () => {
    const now = new Date()
    const diffMs = tournament.startDate - now
    return Math.floor(diffMs / (1000 * 60 * 60 * 24))
  }

  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow="Featured"
          title="Tournament Spotlight"
          subtitle="Major competitions happening this season"
        />

        <GlassCard className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-96 md:h-full overflow-hidden">
              <img
                src={tournament.image}
                alt={tournament.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950 to-transparent" />

              {/* Countdown Badge */}
              <div className="absolute top-6 left-6">
                <GlassCard className="p-4 text-center">
                  <p className="text-3xl font-bold text-brand-green">{daysUntil()}</p>
                  <p className="text-text-secondary text-sm">Days to start</p>
                </GlassCard>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-4">{tournament.name}</h2>
                <p className="text-text-secondary mb-8">{tournament.description}</p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div>
                    <div className="flex items-center gap-2 text-brand-green mb-2">
                      <Trophy size={20} />
                      <span className="font-semibold">Prize Pool</span>
                    </div>
                    <p className="text-2xl font-bold">{tournament.prizePool}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-brand-green mb-2">
                      <Users size={20} />
                      <span className="font-semibold">Teams</span>
                    </div>
                    <p className="text-2xl font-bold">{tournament.teams}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-brand-green mb-2">
                      <Users size={20} />
                      <span className="font-semibold">Participants</span>
                    </div>
                    <p className="text-2xl font-bold">{tournament.participants.toLocaleString()}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-brand-green mb-2">
                      <Calendar size={20} />
                      <span className="font-semibold">Starts</span>
                    </div>
                    <p className="text-2xl font-bold">{tournament.startDate.toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Sponsors */}
                <div className="mb-8">
                  <p className="text-text-secondary text-sm mb-3">Official Sponsors</p>
                  <div className="flex gap-3">
                    {tournament.sponsors.map((sponsor) => (
                      <div key={sponsor} className="px-4 py-2 bg-navy-800/50 rounded-lg text-sm font-semibold">
                        {sponsor}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <Button variant="primary" size="lg" className="w-full">
                  Register Your Team
                </Button>
                <p className="text-text-secondary text-sm text-center">
                  Registration closes {tournament.registrationDeadline.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </Container>
    </Section>
  )
}
