import { useState, useMemo } from 'react'
import { MapPin, Star, Zap } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { soccerFields } from '../data/fields'

export default function FieldRentals() {
  const [selectedType, setSelectedType] = useState(null)
  const [priceRange, setPriceRange] = useState([0, 200])

  const filteredFields = useMemo(() => {
    return soccerFields.filter(field => {
      if (selectedType && field.type !== selectedType) return false
      if (field.price < priceRange[0] || field.price > priceRange[1]) return false
      return true
    })
  }, [selectedType, priceRange])

  const fieldTypes = ['Artificial', 'Natural', 'Sand']

  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow="Marketplace"
          title="Rent a Field"
          subtitle="Find and book quality soccer fields in your area"
        />

        {/* Filters */}
        <div className="mb-8 p-6 glass-card rounded-xl space-y-4">
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3">Surface Type</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedType(null)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedType === null
                    ? 'bg-brand-green text-navy-950 font-semibold'
                    : 'glass-card'
                }`}
              >
                All Types
              </button>
              {fieldTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedType === type
                      ? 'bg-brand-green text-navy-950 font-semibold'
                      : 'glass-card'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3">
              Price Range: ${priceRange[0]} - ${priceRange[1]}/hour
            </label>
            <input
              type="range"
              min="0"
              max="200"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-2 bg-navy-800/50 rounded-lg appearance-none cursor-pointer accent-brand-green"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFields.map((field) => (
            <GlassCard key={field.id} className="overflow-hidden flex flex-col">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={field.image}
                  alt={field.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950" />
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-navy-800/70 rounded-full text-xs font-semibold">
                  {field.type}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-1">{field.name}</h3>
                <p className="text-text-secondary text-sm flex items-center gap-1 mb-3">
                  <MapPin size={14} />
                  {field.location}
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{field.rating}</span>
                </div>

                <div className="mb-3 text-sm space-y-1">
                  {field.amenities.map((amenity) => (
                    <p key={amenity} className="text-text-secondary flex items-center gap-2">
                      <Zap size={14} className="text-brand-green" />
                      {amenity}
                    </p>
                  ))}
                </div>

                <div className="flex items-baseline gap-2 mb-4 mt-auto">
                  <span className="text-2xl font-bold text-brand-green">${field.price}</span>
                  <span className="text-text-secondary text-sm">/hour</span>
                </div>

                <Button variant="primary" size="sm" className="w-full">
                  Book Now
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </Section>
  )
}
