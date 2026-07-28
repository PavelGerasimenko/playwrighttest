import { TrendingUp, TrendingDown } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import Tabs from '../components/ui/Tabs'
import GlassCard from '../components/ui/GlassCard'
import SectionHeading from '../components/ui/SectionHeading'
import { topPlayers, topScorers, topHosts } from '../data/leaderboards'

const RankBadge = ({ rank, badge }) => {
  const badgeColor = {
    gold: 'bg-yellow-500/20 text-yellow-400',
    silver: 'bg-gray-400/20 text-gray-300',
    bronze: 'bg-orange-700/20 text-orange-300'
  }

  return (
    <div className={`flex items-center justify-center w-10 h-10 rounded-lg font-bold ${badgeColor[badge] || 'bg-navy-800/50 text-white'}`}>
      {badge ? (badge.charAt(0).toUpperCase()) : rank}
    </div>
  )
}

const PlayerRow = ({ rank, name, games, rating, trend, badge }) => (
  <div className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0">
    <RankBadge rank={rank} badge={badge} />
    <div className="flex-1 min-w-0">
      <p className="font-semibold truncate">{name}</p>
      <p className="text-text-secondary text-sm">{games} games • {rating} rating</p>
    </div>
    {trend && (
      <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-brand-green' : 'text-orange-500'}`}>
        {trend === 'up' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
      </div>
    )}
  </div>
)

const ScorerRow = ({ rank, name, goals, assists, badge }) => (
  <div className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0">
    <RankBadge rank={rank} badge={badge} />
    <div className="flex-1 min-w-0">
      <p className="font-semibold truncate">{name}</p>
      <p className="text-text-secondary text-sm">{goals} goals • {assists} assists</p>
    </div>
  </div>
)

const HostRow = ({ rank, name, events, rating, badge }) => (
  <div className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0">
    <RankBadge rank={rank} badge={badge} />
    <div className="flex-1 min-w-0">
      <p className="font-semibold truncate">{name}</p>
      <p className="text-text-secondary text-sm">{events} events hosted • {rating} rating</p>
    </div>
  </div>
)

export default function Leaderboards() {
  const playersContent = (
    <GlassCard className="p-0 overflow-hidden">
      {topPlayers.map((player) => (
        <PlayerRow key={player.rank} {...player} />
      ))}
    </GlassCard>
  )

  const scorersContent = (
    <GlassCard className="p-0 overflow-hidden">
      {topScorers.map((player) => (
        <ScorerRow key={player.rank} {...player} />
      ))}
    </GlassCard>
  )

  const hostsContent = (
    <GlassCard className="p-0 overflow-hidden">
      {topHosts.map((host) => (
        <HostRow key={host.rank} {...host} />
      ))}
    </GlassCard>
  )

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Leaderboards"
          title="Top Players & Hosts"
          subtitle="See who's leading the rankings"
        />

        <Tabs tabs={[
          {
            label: 'Players',
            content: playersContent
          },
          {
            label: 'Scorers',
            content: scorersContent
          },
          {
            label: 'Hosts',
            content: hostsContent
          }
        ]} />
      </Container>
    </Section>
  )
}
