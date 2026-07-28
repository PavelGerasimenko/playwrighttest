import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import { sponsors } from '../data/sponsors'

export default function SponsorsMarquee() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <h3 className="text-center text-text-secondary text-sm font-semibold uppercase tracking-widest mb-8">
          Official Partners
        </h3>

        <div className="relative overflow-hidden">
          <div className="flex gap-8 animate-marquee">
            {[...sponsors, ...sponsors].map((sponsor, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-40 h-24 glass-card rounded-xl flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{sponsor.logo}</div>
                  <p className="font-semibold text-sm">{sponsor.name}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-navy-950 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-navy-950 to-transparent pointer-events-none" />
        </div>
      </Container>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 16px));
          }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </Section>
  )
}
