import { Download, Bell, Zap, MessageSquare } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'

export default function MobileAppPromo() {
  const features = [
    {
      icon: Bell,
      title: 'Push Notifications',
      description: 'Get instant alerts for games and matches nearby'
    },
    {
      icon: Zap,
      title: 'GPS Location',
      description: 'Find fields and games around you automatically'
    },
    {
      icon: MessageSquare,
      title: 'Real-time Chat',
      description: 'Communicate instantly with your team'
    }
  ]

  return (
    <Section tone="light">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Phone Mockup */}
          <div className="flex justify-center">
            <div className="relative w-64 h-96">
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-black rounded-3xl overflow-hidden border-8 border-gray-700 shadow-2xl">
                {/* Phone Screen */}
                <div className="w-full h-full bg-gradient-to-br from-brand-green/20 via-navy-800 to-purple-900/20 p-4 flex flex-col items-center justify-center">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-b from-navy-950 to-navy-800/80 flex flex-col items-center justify-center space-y-6 p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-brand-green flex items-center justify-center text-2xl">
                      ⚽
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">SoccerHub</h3>
                      <p className="text-text-secondary text-xs">Mobile App</p>
                    </div>
                    <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-brand-green/40 to-blue-500/40" />
                  </div>
                </div>
              </div>

              {/* Phone Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-black rounded-b-3xl" />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-section font-bold mb-4">Get the Mobile App</h2>
            <p className="text-text-secondary text-lg mb-8">
              Take SoccerHub with you everywhere. Download the app and never miss a game.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <GlassCard key={idx} className="p-4 flex gap-4">
                    <Icon className="w-6 h-6 text-brand-green flex-shrink-0" />
                    <div>
                      <p className="font-semibold">{feature.title}</p>
                      <p className="text-text-secondary text-sm">{feature.description}</p>
                    </div>
                  </GlassCard>
                )
              })}
            </div>

            {/* Buttons */}
            <div className="space-y-3 mb-8">
              <Button variant="primary" size="lg" className="w-full flex items-center justify-center gap-2">
                <Download size={20} />
                App Store
              </Button>
              <Button variant="secondary" size="lg" className="w-full flex items-center justify-center gap-2">
                <Download size={20} />
                Google Play
              </Button>
            </div>

            {/* QR Code */}
            <div className="p-6 glass-card rounded-xl">
              <p className="text-text-secondary text-sm text-center mb-3">Scan to download</p>
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-navy-800/50 to-navy-800/20 rounded-lg border border-white/20 flex items-center justify-center">
                <span className="text-text-secondary text-xs text-center px-4">QR Code</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
