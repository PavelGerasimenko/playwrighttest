import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'

export default function Hero({ onSearch, onCategoryFilter }) {
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [skillLevel, setSkillLevel] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch?.({ location, date, time, skillLevel })
  }

  return (
    <Section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy-800/50 via-navy-950 to-navy-950 py-32">
      {/* Background blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-hero font-bold mb-6 leading-tight">
            Your Game.<br />
            Your Community.<br />
            Anywhere in the USA.
          </h1>
          <p className="text-text-secondary text-xl max-w-2xl mx-auto">
            Discover local games, tournaments, leagues, training sessions, and connect with nearby soccer players
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="shadow-glow-green">
            Find Games
          </Button>
          <Button variant="secondary" size="lg">
            Host Event
          </Button>
        </div>

        {/* Search Card */}
        <GlassCard className="max-w-5xl mx-auto p-6 md:p-8">
          <form onSubmit={handleSearch} className="space-y-4 md:space-y-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter city"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-text-secondary focus:outline-none focus:border-brand-green/50 transition-colors"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-text-secondary focus:outline-none focus:border-brand-green/50 transition-colors"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Time</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-green/50 transition-colors"
                >
                  <option value="">Any time</option>
                  <option value="morning">Morning (6-12)</option>
                  <option value="afternoon">Afternoon (12-18)</option>
                  <option value="evening">Evening (18-22)</option>
                </select>
              </div>

              {/* Skill Level */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Skill Level</label>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="w-full bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-green/50 transition-colors"
                >
                  <option value="">Any level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-brand-green text-navy-950 font-bold rounded-lg px-4 py-2.5 hover:bg-brand-green-dim transition-colors flex items-center justify-center gap-2 shadow-glow-green"
                >
                  <Search size={20} />
                  <span>Search</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button type="button" className="text-brand-green text-sm font-medium hover:text-brand-green-dim transition-colors">
                Advanced Search
              </button>
            </div>
          </form>
        </GlassCard>
      </Container>
    </Section>
  )
}
