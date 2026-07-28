import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import CountUp from '../components/ui/CountUp'
import { stats } from '../data/stats'

export default function StatsBand() {
  return (
    <Section tone="light" className="py-20 md:py-28">
      <Container>
        <h2 className="text-section font-bold text-center mb-16">Growing Every Day</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, idx) => (
            <CountUp
              key={idx}
              end={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              duration={2000}
            />
          ))}
        </div>
      </Container>
    </Section>
  )
}
