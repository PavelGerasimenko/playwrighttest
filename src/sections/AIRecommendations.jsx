import { Sparkles } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import Tabs from '../components/ui/Tabs'
import GlassCard from '../components/ui/GlassCard'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { recommendedPlayers, suggestedTeams } from '../data/players'
import { events } from '../data/events'

export default function AIRecommendations() {
  const recommendedEvents = events.slice(0, 3)
  const forYouPlayers = recommendedPlayers.slice(0, 3)
  const nearbyTeams = suggestedTeams

  const forYouContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {forYouPlayers.map((player) => (
        <GlassCard key={player.id} className="flex flex-col items-center text-center p-6">
          <Avatar name={player.name} size="lg" />
          <h3 className="font-bold text-lg mt-4">{player.name}</h3>
          <p className="text-brand-green text-sm font-semibold">{player.skill}</p>
          <p className="text-text-secondary text-sm mt-1">{player.location}</p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-yellow-500">★</span>
            <span>{player.rating}</span>
            <span className="text-text-secondary">• {player.gamesPlayed} games</span>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">Connect</Button>
        </GlassCard>
      ))}
    </div>
  )

  const nearYouContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {recommendedEvents.map((event) => (
        <GlassCard key={event.id} className="overflow-hidden flex flex-col">
          <div className="h-40 overflow-hidden">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-bold mb-2">{event.title}</h3>
            <p className="text-text-secondary text-sm mb-3">{event.location}</p>
            <p className="text-brand-green font-semibold text-sm mb-4">${event.price}</p>
            <Button variant="primary" size="sm" className="w-full mt-auto">View Details</Button>
          </div>
        </GlassCard>
      ))}
    </div>
  )

  const teamsContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {nearbyTeams.map((team) => (
        <GlassCard key={team.id} className="p-6">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-brand-green/20 text-brand-green font-bold text-lg mx-auto mb-3">
            {team.name.charAt(0)}
          </div>
          <h3 className="font-bold text-center mb-1">{team.name}</h3>
          <p className="text-text-secondary text-sm text-center mb-4">{team.location}</p>
          <div className="grid grid-cols-2 gap-2 text-center text-sm mb-4">
            <div>
              <p className="text-brand-green font-bold">{team.members}</p>
              <p className="text-text-secondary">Members</p>
            </div>
            <div>
              <p className="text-brand-green font-bold">{team.wins}</p>
              <p className="text-text-secondary">Wins</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full">Join Team</Button>
        </GlassCard>
      ))}
    </div>
  )

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Personalized"
          title="Recommended For You"
          cta={<div className="flex items-center gap-2 text-brand-green"><Sparkles size={20} /><span>AI Powered</span></div>}
        />

        <Tabs tabs={[
          {
            label: 'For You',
            content: forYouContent
          },
          {
            label: 'Near You',
            content: nearYouContent
          },
          {
            label: 'Teams',
            content: teamsContent
          }
        ]} />
      </Container>
    </Section>
  )
}
